(function () {
    'use strict';

    var STORAGE_PREFIX = 'techQuiz_progress.';
    var STORAGE_MODE   = 'techQuiz_mode';
    var QUESTION_TIME_LIMIT_MS = 60 * 1000;
    var WARNING_THRESHOLD_MS   = 20 * 1000;
    var DANGER_THRESHOLD_MS    = 5  * 1000;
    var AUTO_ADVANCE_DELAY_MS  = 1500;

    function readTopic(id) {
        try { return JSON.parse(localStorage.getItem(STORAGE_PREFIX + id) || 'null'); }
        catch (e) { return null; }
    }
    function writeTopic(id, data) {
        try { localStorage.setItem(STORAGE_PREFIX + id, JSON.stringify(data)); } catch (e) {}
    }
    function inferTopicId() {
        var body = document.body.dataset.topic;
        var m = window.location.pathname.match(/\/topics\/([a-z0-9_-]+)\.html/i);
        var fromPath = m ? m[1].toLowerCase() : null;
        if (body && fromPath && body !== fromPath) return fromPath;
        return body || fromPath || 'unknown';
    }
    function formatDuration(ms) {
        if (!ms || ms < 0) return '0s';
        var totalSeconds = Math.round(ms / 1000);
        if (totalSeconds < 60) return totalSeconds + 's';
        var m = Math.floor(totalSeconds / 60);
        var sec = totalSeconds % 60;
        return m + ':' + (sec < 10 ? '0' : '') + sec;
    }

    document.addEventListener('DOMContentLoaded', function () {
        var container = document.getElementById('quiz-container');
        if (!container) return;

        var topicId = inferTopicId();
        if (typeof quizData === 'undefined' || !Array.isArray(quizData)) {
            container.innerHTML = '<p>Error: No quiz data found.</p>';
            return;
        }

        // ---- Progress ----
        var progress = readTopic(topicId) || { answers: {}, times: {}, correctCount: 0, total: quizData.length, updated: 0 };
        progress.answers = progress.answers || {};
        progress.times = progress.times || {};
        progress.total = quizData.length;

        function persist() {
            progress.updated = Date.now();
            writeTopic(topicId, progress);
            updateResults();
        }

        // ---- Per-question state ----
        // spentMs === null means "answered but no timer was running" (list mode)
        var states = {};
        quizData.forEach(function (q, i) {
            if (progress.answers.hasOwnProperty(i)) {
                states[i] = {
                    answered: true,
                    spentMs: progress.times.hasOwnProperty(i) ? (progress.times[i] || 0) : null
                };
            } else {
                states[i] = { answered: false, remainingMs: QUESTION_TIME_LIMIT_MS, spentMs: null };
            }
        });

        var mode = localStorage.getItem(STORAGE_MODE) || 'wizard';

        // ---- Timers & visibility ----
        var activeTimers = {};
        var isVisible = !document.hidden;
        document.addEventListener('visibilitychange', function () {
            isVisible = !document.hidden;
        });

        var wizardState = { currentIndex: -1 };

        function findFirstUnanswered() {
            for (var i = 0; i < quizData.length; i++) {
                if (!states[i].answered) return i;
            }
            return quizData.length - 1;
        }

        // ============================================================
        // Shell
        // ============================================================
        var shell = document.createElement('div');
        shell.className = 'quiz-shell';
        shell.innerHTML =
            '<div class="quiz-mode-switch" role="tablist" aria-label="Quiz mode">' +
                '<button type="button" class="mode-btn" data-mode="wizard" role="tab">📝 One at a time</button>' +
                '<button type="button" class="mode-btn" data-mode="list" role="tab">📋 See all</button>' +
            '</div>' +
            '<div id="cards-mount"></div>';
        container.appendChild(shell);

        var modeSwitch = shell.querySelector('.quiz-mode-switch');
        modeSwitch.querySelectorAll('[data-mode]').forEach(function (btn) {
            btn.addEventListener('click', function () { setMode(btn.dataset.mode); });
        });

        var summaryEl = document.getElementById('results-summary');
        if (summaryEl) buildResultsSummary(summaryEl);

        // ============================================================
        // Timer control
        // ============================================================
        function stopAllTimersSaveState() {
            Object.keys(activeTimers).forEach(function (idx) {
                if (!activeTimers[idx]) return;
                if (!states[idx].answered) {
                    states[idx].remainingMs = activeTimers[idx].getRemaining();
                }
                activeTimers[idx].stop();
            });
            activeTimers = {};
        }

        function setMode(newMode) {
            if (mode === newMode) return;
            stopAllTimersSaveState();
            mode = newMode;
            localStorage.setItem(STORAGE_MODE, mode);
            render();
            shell.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }

        // ============================================================
        // Render dispatcher
        // ============================================================
        function render() {
            stopAllTimersSaveState();

            if (mode === 'wizard' && wizardState.currentIndex === -1) {
                wizardState.currentIndex = findFirstUnanswered();
            }

            modeSwitch.querySelectorAll('[data-mode]').forEach(function (btn) {
                btn.classList.toggle('active', btn.dataset.mode === mode);
            });

            if (mode === 'wizard') renderWizard();
            else renderList();

            updateQuizTimer();
        }

        // ============================================================
        // WIZARD — one at a time, timers run
        // ============================================================
        function renderWizard() {
            var mount = shell.querySelector('#cards-mount');
            mount.innerHTML = '';

            var idx = wizardState.currentIndex;
            if (idx < 0) idx = 0;
            if (idx >= quizData.length) idx = quizData.length - 1;
            wizardState.currentIndex = idx;

            var topbar = document.createElement('div');
            topbar.className = 'wizard-topbar';
            topbar.innerHTML =
                '<div class="wizard-progress-text">' +
                    '<span>Question <strong>' + (idx + 1) + '</strong> of ' + quizData.length + '</span>' +
                    '<span class="wizard-hint">← → · 1-9 answer</span>' +
                '</div>' +
                '<div class="wizard-progress-track"><div class="wizard-progress-fill" style="width:' +
                    (((idx + 1) / quizData.length) * 100) + '%"></div></div>';
            mount.appendChild(topbar);

            var card = buildCard(quizData[idx], idx);
            mount.appendChild(card);
            if (!states[idx].answered) {
                activeTimers[idx] = startCountdown(idx, card);
            }

            var nav = document.createElement('div');
            nav.className = 'wizard-nav';
            var nextLabel = (idx === quizData.length - 1 && states[idx].answered) ? 'View Results →' : 'Next →';
            nav.innerHTML =
                '<button type="button" class="wizard-btn wizard-btn-prev"' + (idx === 0 ? ' disabled' : '') + '>← Previous</button>' +
                '<button type="button" class="wizard-btn wizard-btn-skip"' + (states[idx].answered ? ' style="display:none"' : '') + '>Skip</button>' +
                '<button type="button" class="wizard-btn wizard-btn-next"' + (states[idx].answered ? '' : ' disabled') + '>' + nextLabel + '</button>';
            mount.appendChild(nav);

            nav.querySelector('.wizard-btn-prev').addEventListener('click', function () {
                if (wizardState.currentIndex > 0) goToWizard(wizardState.currentIndex - 1);
            });
            nav.querySelector('.wizard-btn-next').addEventListener('click', function () {
                if (!states[wizardState.currentIndex].answered) return;
                if (wizardState.currentIndex < quizData.length - 1) {
                    goToWizard(wizardState.currentIndex + 1);
                } else if (summaryEl) {
                    summaryEl.scrollIntoView({ behavior: 'smooth' });
                }
            });
            nav.querySelector('.wizard-btn-skip').addEventListener('click', function () {
                if (states[wizardState.currentIndex].answered) return;
                if (!confirm("Skip this question? It will be marked as Time's up and the answer revealed.")) return;
                markTimeout(wizardState.currentIndex, false);
            });
        }

        function goToWizard(newIndex) {
            if (activeTimers[wizardState.currentIndex] && !states[wizardState.currentIndex].answered) {
                states[wizardState.currentIndex].remainingMs = activeTimers[wizardState.currentIndex].getRemaining();
            }
            stopAllTimersSaveState();
            wizardState.currentIndex = Math.max(0, Math.min(quizData.length - 1, newIndex));
            render();
            shell.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }

        // ============================================================
        // LIST — no timers running at all
        // ============================================================
        function renderList() {
            var mount = shell.querySelector('#cards-mount');
            mount.innerHTML = '';

            var hint = document.createElement('div');
            hint.className = 'list-mode-hint';
            hint.innerHTML = '⏱ <strong>Dev Mode Activated</strong>. Counts stop.';
            mount.appendChild(hint);

            quizData.forEach(function (q, i) {
                var card = buildCard(q, i);
                mount.appendChild(card);
                // NO timer is started for any question in list mode
            });
        }

        // ============================================================
        // Countdown (wizard mode only)
        // ============================================================
        function startCountdown(index, cardEl) {
            var timerEl = cardEl.querySelector('[data-timer]');
            if (!timerEl) return null;

            var remainingMs = states[index].remainingMs || QUESTION_TIME_LIMIT_MS;
            var lastTick = performance.now();
            var stopped = false;
            var interval = null;

            function updateDisplay() {
                var secsLeft = Math.max(0, Math.ceil(remainingMs / 1000));
                timerEl.textContent = secsLeft + 's';
                timerEl.classList.remove('warning', 'danger');
                if (remainingMs <= DANGER_THRESHOLD_MS) timerEl.classList.add('danger');
                else if (remainingMs <= WARNING_THRESHOLD_MS) timerEl.classList.add('warning');
            }

            function tick() {
                if (stopped) return;
                var now = performance.now();
                if (isVisible) remainingMs -= (now - lastTick);
                lastTick = now;

                if (remainingMs <= 0) {
                    remainingMs = 0;
                    stopped = true;
                    clearInterval(interval);
                    updateDisplay();
                    markTimeout(index, true);
                    return;
                }
                updateDisplay();
            }

            updateDisplay();
            interval = setInterval(tick, 100);

            return {
                getRemaining: function () { return Math.max(0, remainingMs); },
                stop: function () { stopped = true; clearInterval(interval); }
            };
        }

        // ============================================================
        // Timeout (only fires in wizard mode)
        // ============================================================
        function markTimeout(index, autoAdvance) {
            if (states[index].answered) return;
            states[index].answered = true;
            states[index].spentMs = QUESTION_TIME_LIMIT_MS;
            progress.answers[index] = -1;
            progress.times[index] = QUESTION_TIME_LIMIT_MS;
            recomputeCorrect();
            persist();

            render();

            if (autoAdvance && mode === 'wizard' && index < quizData.length - 1) {
                setTimeout(function () {
                    if (wizardState.currentIndex === index) goToWizard(index + 1);
                }, AUTO_ADVANCE_DELAY_MS);
            }
            updateQuizTimer();
        }

        // ============================================================
        // Answer handling
        // ============================================================
        function handleAnswer(index, selectedIndex) {
            if (states[index].answered) return;

            var hasTimer = !!activeTimers[index];
            var spent = 0;
            if (hasTimer) {
                spent = QUESTION_TIME_LIMIT_MS - activeTimers[index].getRemaining();
                activeTimers[index].stop();
                delete activeTimers[index];
            }

            states[index].answered = true;
            states[index].spentMs = hasTimer ? spent : null;   // null = no timer was running
            progress.answers[index] = selectedIndex;

            if (hasTimer) {
                progress.times[index] = Math.round(spent);
            } else {
                delete progress.times[index];                  // list mode — no time recorded
            }

            recomputeCorrect();
            persist();

            if (mode === 'wizard') render();
            else replaceCard(index);
            updateQuizTimer();
        }

        function replaceCard(index) {
            var oldCard = shell.querySelector('.question-card[data-question-index="' + index + '"]');
            if (!oldCard) return;
            var newCard = buildCard(quizData[index], index);
            oldCard.parentNode.replaceChild(newCard, oldCard);
        }

        function recomputeCorrect() {
            var correct = 0;
            Object.keys(progress.answers).forEach(function (k) {
                var a = progress.answers[k];
                if (a >= 0 && a === quizData[parseInt(k, 10)].correctIndex) correct++;
            });
            progress.correctCount = correct;
        }

        // ============================================================
        // Card builder
        // ============================================================
        function buildCard(q, index) {
            var st = states[index];
            var answer = progress.answers[index];

            // Timer display logic
            var timerDisplay, timerClass;
            if (st.answered) {
                timerDisplay = (st.spentMs != null) ? formatDuration(st.spentMs) : '—';
                timerClass = ' taken';
            } else if (mode === 'wizard') {
                timerDisplay = Math.ceil(QUESTION_TIME_LIMIT_MS / 1000) + 's';
                timerClass = '';
            } else {
                timerDisplay = '—';
                timerClass = ' taken no-timer';
            }

            var card = document.createElement('div');
            card.className = 'question-card';
            card.dataset.questionIndex = index;
            if (st.answered) card.dataset.answered = 'true';

            var header = document.createElement('div');
            header.className = 'question-header';
            header.innerHTML =
                '<span class="question-number">Q' + (index + 1) + '</span>' +
                '<div class="question-header-right">' +
                    '<span class="question-result" data-result></span>' +
                    '<span class="question-timer' + timerClass + '" data-timer>' + timerDisplay + '</span>' +
                '</div>';
            card.appendChild(header);

            var resultEl = header.querySelector('[data-result]');
            if (st.answered) {
                if (answer === -1) resultEl.innerHTML = '<span class="badge badge-danger">⏱ Time\'s up</span>';
                else if (answer === q.correctIndex) resultEl.innerHTML = '<span class="badge badge-success">✓ Correct</span>';
                else resultEl.innerHTML = '<span class="badge badge-danger">✗ Wrong</span>';
            }

            var qText = document.createElement('div');
            qText.className = 'question-text';
            qText.textContent = q.question;
            card.appendChild(qText);

            var list = document.createElement('ul');
            list.className = 'options-list';
            q.options.forEach(function (opt, optIndex) {
                var li = document.createElement('li');
                var btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'option-btn';
                btn.textContent = opt;
                btn.dataset.optionIndex = optIndex;

                if (st.answered) {
                    btn.classList.add('disabled');
                    btn.disabled = true;
                    if (answer === -1) {
                        if (optIndex === q.correctIndex) btn.classList.add('correct-selected');
                    } else if (optIndex === answer) {
                        btn.classList.add(answer === q.correctIndex ? 'correct-selected' : 'wrong-selected');
                    } else if (optIndex === q.correctIndex) {
                        btn.classList.add('correct-selected');
                    }
                } else {
                    btn.addEventListener('click', function () {
                        handleAnswer(index, optIndex);
                    });
                }
                li.appendChild(btn);
                list.appendChild(li);
            });
            card.appendChild(list);

                        if (st.answered) {
                var fb = document.createElement('div');
                fb.className = 'feedback-section active';
                if (answer !== -1 && answer === q.correctIndex) {
                    fb.classList.add('feedback-correct');
                }

                var titleText;
                if (answer === -1) titleText = '⏱ Time\'s up — here\'s the answer';
                else if (answer === q.correctIndex) titleText = '✓ Correct — here\'s why';
                else titleText = '❌ Incorrect — here\'s why';

                fb.innerHTML =
                    '<div class="feedback-title">' + titleText + '</div>' +
                    '<div class="justification"></div>' +
                    '<pre class="demo-code-block"><code></code></pre>' +
                    '<button type="button" class="run-demo-btn" style="display:none;">▶ Run Demo</button>';
                fb.querySelector('.justification').textContent = q.justification || '';
                fb.querySelector('.demo-code-block code').textContent = q.demoCode || '';

                var runBtn = fb.querySelector('.run-demo-btn');
                if (q.demoCode && q.demoCode.indexOf('<') !== -1) {
                    runBtn.style.display = 'inline-block';
                    runBtn.onclick = function () {
                        var w = window.open('', '_blank');
                        if (w) { w.document.write(q.demoCode); w.document.close(); }
                    };
                }
                card.appendChild(fb);
            }
            return card;
        }

        // ============================================================
        // Header pill
        // ============================================================
        function updateQuizTimer() {
            var pill = document.getElementById('quiz-timer');
            if (!pill) return;
            var valueEl = pill.querySelector('.quiz-timer-value');
            if (!valueEl) return;

            var frozen = 0;
            Object.keys(progress.times || {}).forEach(function (k) { frozen += progress.times[k] || 0; });
            var live = 0;
            Object.keys(activeTimers).forEach(function (idx) {
                if (activeTimers[idx]) live += (QUESTION_TIME_LIMIT_MS - activeTimers[idx].getRemaining());
            });
            valueEl.textContent = formatDuration(frozen + live);
        }
        setInterval(updateQuizTimer, 500);

        // ============================================================
        // Keyboard (wizard only)
        // ============================================================
        document.addEventListener('keydown', function (e) {
            if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
            if (mode !== 'wizard') return;

            if (e.key === 'ArrowLeft') {
                if (wizardState.currentIndex > 0) goToWizard(wizardState.currentIndex - 1);
            } else if (e.key === 'ArrowRight' || e.key === 'Enter') {
                var nav = shell.querySelector('.wizard-btn-next');
                if (nav && !nav.disabled) nav.click();
            } else if (e.key >= '1' && e.key <= '9') {
                var idx = parseInt(e.key, 10) - 1;
                var btn = shell.querySelector('.option-btn[data-option-index="' + idx + '"]');
                if (btn && !btn.disabled) btn.click();
            }
        });

        // ============================================================
        // Results
        // ============================================================
        function buildResultsSummary(parent) {
            parent.innerHTML =
                '<div class="results-card">' +
                    '<h2>📊 Your Results</h2>' +
                    '<div class="results-grid">' +
                        '<div class="result-stat"><span class="result-value" data-stat-answered>0</span><span class="result-label">Answered</span></div>' +
                        '<div class="result-stat correct"><span class="result-value" data-stat-correct>0</span><span class="result-label">Correct</span></div>' +
                        '<div class="result-stat wrong"><span class="result-value" data-stat-wrong>0</span><span class="result-label">Wrong</span></div>' +
                        '<div class="result-stat"><span class="result-value" data-stat-timedout>0</span><span class="result-label">Timed Out</span></div>' +
                    '</div>' +
                    '<div class="results-grid results-time-grid">' +
                        '<div class="result-stat"><span class="result-value" data-stat-total-time>0.0s</span><span class="result-label">Total Time</span></div>' +
                        '<div class="result-stat"><span class="result-value" data-stat-avg-time>—</span><span class="result-label">Avg / Q</span></div>' +
                        '<div class="result-stat"><span class="result-value" data-stat-fastest>—</span><span class="result-label">Fastest</span></div>' +
                        '<div class="result-stat"><span class="result-value" data-stat-total>' + quizData.length + '</span><span class="result-label">Total Qs</span></div>' +
                    '</div>' +
                    '<div class="results-message" data-results-message></div>' +
                    '<button type="button" class="reset-btn" id="reset-topic-btn">Reset this topic</button>' +
                '</div>';

            parent.querySelector('#reset-topic-btn').addEventListener('click', function () {
                if (!confirm('Reset all answers and times for THIS topic only?')) return;
                progress.answers = {};
                progress.times = {};
                progress.correctCount = 0;
                persist();
                location.reload();
            });
        }

        function updateResults() {
            var answers = progress.answers || {};
            var idxs = Object.keys(answers);
            var answered = idxs.length;
            var correct = progress.correctCount || 0;
            var timedOut = 0;
            idxs.forEach(function (k) { if (answers[k] === -1) timedOut++; });
            var wrong = answered - correct - timedOut;

            var total = quizData.length;
            var pct = answered > 0 ? Math.round((correct / answered) * 100) : 0;

            setAll('[data-stat-answered]', answered);
            setAll('[data-stat-correct]', correct);
            setAll('[data-stat-wrong]', wrong);
            setAll('[data-stat-timedout]', timedOut);
            setAll('[data-stat-total]', total);

            var times = progress.times || {};
            var values = Object.keys(times).map(function (k) { return times[k] || 0; });
            var totalMs = values.reduce(function (a, b) { return a + b; }, 0);
            var nonTimeout = values.filter(function (v) { return v < QUESTION_TIME_LIMIT_MS; });
            var avgMs = values.length ? totalMs / values.length : 0;
            var fastest = nonTimeout.length ? Math.min.apply(null, nonTimeout) : 0;

            setAll('[data-stat-total-time]', formatDuration(totalMs));
            setAll('[data-stat-avg-time]', values.length ? formatDuration(avgMs) : '—');
            setAll('[data-stat-fastest]', nonTimeout.length ? formatDuration(fastest) : '—');

            var msgEl = document.querySelector('[data-results-message]');
            if (msgEl) {
                if (answered === 0) msgEl.textContent = 'Answer questions above — progress will appear here.';
                else if (answered === total) {
                    msgEl.innerHTML = '🎉 Quiz complete! <strong>' + correct + ' / ' + total +
                        '</strong> correct (' + pct + '%)' +
                        (values.length ? ' in ' + formatDuration(totalMs) : '') +
                        (timedOut > 0 ? ' — ' + timedOut + ' timed out.' : '.');
                } else {
                    msgEl.innerHTML = '<strong>' + correct + ' / ' + answered + '</strong> correct (' +
                        pct + '%) — ' + (total - answered) + ' left.' +
                        (values.length ? ' Time: ' + formatDuration(totalMs) : '') +
                        (timedOut > 0 ? ' · ' + timedOut + ' timed out.' : '.');
                }
            }
        }

        function setAll(sel, v) {
            document.querySelectorAll(sel).forEach(function (el) { el.textContent = v; });
        }

        render();
        updateResults();
        updateQuizTimer();
    });
})();