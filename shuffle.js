// shuffle.js — run once: node shuffle.js
const fs = require('fs');
const path = 'js/data/csharp-data.js';

const raw = fs.readFileSync(path, 'utf8');
const match = raw.match(/var quizData\s*=\s*(\[[\s\S]*?\]);\s*$/m);
if (!match) { console.error('Could not find quizData array'); process.exit(1); }

const quizData = eval(match[1]);

for (const q of quizData) {
    const correctText = q.options[q.correctIndex];
    // Fisher–Yates shuffle
    for (let i = q.options.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [q.options[i], q.options[j]] = [q.options[j], q.options[i]];
    }
    q.correctIndex = q.options.indexOf(correctText);
}

fs.writeFileSync(path, 'var quizData = ' + JSON.stringify(quizData, null, 4) + ';\n');
console.log('✅ Shuffled', quizData.length, 'questions');