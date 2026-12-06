(function () {
    'use strict';

    var STORAGE_LEGACY = 'techQuiz_progress';
    var STORAGE_PREFIX = 'techQuiz_progress.';

    // Read every topic's progress into one object: { html: {...}, css: {...} }
    function getAllProgress() {
        // One-time migration from old shared format
        var legacy = localStorage.getItem(STORAGE_LEGACY);
        if (legacy) {
            try {
                var parsed = JSON.parse(legacy);
                Object.keys(parsed).forEach(function (tid) {
                    if (!localStorage.getItem(STORAGE_PREFIX + tid)) {
                        localStorage.setItem(STORAGE_PREFIX + tid, JSON.stringify(parsed[tid]));
                    }
                });
                localStorage.removeItem(STORAGE_LEGACY);
            } catch (e) {}
        }

        var result = {};
        for (var i = 0; i < localStorage.length; i++) {
            var k = localStorage.key(i);
            if (k && k.indexOf(STORAGE_PREFIX) === 0) {
                try {
                    result[k.slice(STORAGE_PREFIX.length)] = JSON.parse(localStorage.getItem(k));
                } catch (e) {}
            }
        }
        return result;
    }

    function clearAllProgress() {
        var kill = [];
        for (var i = 0; i < localStorage.length; i++) {
            var k = localStorage.key(i);
            if (k === STORAGE_LEGACY || (k && k.indexOf(STORAGE_PREFIX) === 0)) kill.push(k);
        }
        kill.forEach(function (k) { localStorage.removeItem(k); });
    }

    document.addEventListener('DOMContentLoaded', function () {
        var grid = document.getElementById('topics-grid');
        if (!grid || typeof QUIZ_TOPICS === 'undefined') return;

        var allProgress = getAllProgress();

        QUIZ_TOPICS.forEach(function (topic) {
            grid.appendChild(createTopicCard(topic, allProgress[topic.id]));
        });

        updateGlobalStats(allProgress);

        // Search filter
        var search = document.getElementById('topic-search');
        var emptyState = document.getElementById('empty-state');
        if (search) {
            search.addEventListener('input', function (e) {
                var q = e.target.value.trim().toLowerCase();
                var visible = 0;
                grid.querySelectorAll('.topic-card').forEach(function (card) {
                    var hay = (card.dataset.name || '') + ' ' + (card.dataset.desc || '');
                    var match = !q || hay.indexOf(q) !== -1;
                    card.style.display = match ? '' : 'none';
                    if (match) visible++;
                });
                if (emptyState) emptyState.hidden = visible > 0;
            });
        }

        // Reset all
        var resetAll = document.getElementById('reset-all-btn');
        if (resetAll) {
            resetAll.addEventListener('click', function () {
                if (!confirm('Clear progress for ALL topics? This cannot be undone.')) return;
                clearAllProgress();
                location.reload();
            });
        }
    });

    function createTopicCard(topic, progress) {
        var isLink = !topic.comingSoon;
        var el = document.createElement(isLink ? 'a' : 'div');
        el.className = 'topic-card';
        if (isLink) el.href = topic.path;
        if (topic.comingSoon) el.classList.add('coming-soon');
        el.dataset.name = topic.name.toLowerCase();
        el.dataset.desc = topic.desc.toLowerCase();

        var answers = (progress && progress.answers) ? progress.answers : {};
        var answeredCount = Object.keys(answers).length;
        var correctCount = (progress && progress.correctCount) || 0;
        var total = (progress && progress.total) || topic.total || 0;
        var pctAnswered = total > 0 ? Math.round((answeredCount / total) * 100) : 0;
        var pctCorrect = total > 0 ? Math.round((correctCount / total) * 100) : 0;

        var badgeClass, badgeText;
        if (topic.comingSoon) {
            badgeClass = 'topic-badge soon'; badgeText = 'Coming soon';
        } else if (answeredCount === 0) {
            badgeClass = 'topic-badge'; badgeText = 'Not started';
        } else if (answeredCount >= total && total > 0) {
            badgeClass = 'topic-badge completed'; badgeText = 'Completed';
        } else {
            badgeClass = 'topic-badge in-progress'; badgeText = pctAnswered + '% done';
        }

        el.innerHTML =
            '<div class="topic-header">' +
                '<span class="topic-icon">' + topic.icon + '</span>' +
                '<span class="' + badgeClass + '">' + badgeText + '</span>' +
            '</div>' +
            '<h2 class="topic-name">' + escapeHtml(topic.name) + '</h2>' +
            '<p class="topic-desc">' + escapeHtml(topic.desc) + '</p>' +
            '<div class="topic-progress">' +
                '<div class="progress-bar">' +
                    '<div class="progress-fill' + (pctCorrect >= 100 ? ' complete' : '') +
                         '" style="width:' + pctCorrect + '%"></div>' +
                '</div>' +
                '<div class="progress-meta">' +
                    '<span>' + correctCount + ' / ' + (total || '?') + ' correct</span>' +
                    '<span class="progress-percent">' + pctCorrect + '%</span>' +
                '</div>' +
            '</div>';

        return el;
    }

    function updateGlobalStats(allProgress) {
        var totalAnswered = 0, totalCorrect = 0, totalQuestions = 0, totalTimeMs = 0;
        QUIZ_TOPICS.forEach(function (topic) {
            if (topic.comingSoon) return;
            var p = allProgress[topic.id];
            totalQuestions += topic.total || 0;
            if (p) {
                totalAnswered += Object.keys(p.answers || {}).length;
                totalCorrect += p.correctCount || 0;
                if (p.times) {
                    Object.keys(p.times).forEach(function (k) { totalTimeMs += p.times[k] || 0; });
                }
            }
        });
        var accuracy = totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;
        var countTopics = QUIZ_TOPICS.filter(function (t) { return !t.comingSoon; }).length;

        setText('stat-topics', countTopics);
        setText('stat-answered', totalAnswered);
        setText('stat-correct', totalCorrect);
        setText('stat-percent', accuracy + '%');
        setText('stat-time', formatShortTime(totalTimeMs));
    }

    function formatShortTime(ms) {
        if (!ms || ms < 0) return '0.0s';
        var s = ms / 1000;
        if (s < 10) return s.toFixed(1) + 's';
        if (s < 60) return Math.round(s) + 's';
        var m = Math.floor(s / 60);
        if (m < 60) return m + 'm ' + Math.floor(s % 60) + 's';
        var h = Math.floor(m / 60);
        return h + 'h ' + (m % 60) + 'm';
    }

    function setText(id, val) {
        var el = document.getElementById(id);
        if (el) el.textContent = val;
    }

    function escapeHtml(s) {
        return String(s)
            .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    }
})();