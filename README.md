# Physics Exam Study Guide

A self-contained website built from your transcribed General Physics lecture notes
(Wrocław University of Science and Technology). Open **`index.html`** in any browser —
everything works offline (no internet needed); KaTeX is bundled locally.

## What's inside

- **9 study pages** covering syllabus topics 1–12: the topics in your notes, now including the particle in a box & finite potential well:
  Foundations · Dynamics · Work & Energy · Momentum · Rotation · Oscillations ·
  Waves · Quantum: Light & Atoms · Quantum Mechanics.
- **Formula cheat sheet** (`formulas.html`) — searchable, filterable, printable.
- **Self-test quiz** (`quiz.html`) — 108 questions with instant feedback and explanations.
- **Video playlist** (`videos.html`) — 92 Organic Chemistry Tutor videos matched to topics.
- **35 custom diagrams** drawn for this guide (`assets/diagrams/`).

## Features

- **Dark mode** (toggle in the top-right; remembers your choice).
- **Intuition first** — every concept opens in plain language; full derivations are
  tucked into "Show the derivation" panels.
- **Glossary tooltips** — hover/tap the dotted teal terms.
- **Progress tracking** — tick topics in the sidebar; progress shows on the home cards.
- **Exam-focus callouts** flag what's most likely to be tested.

## Editing the quiz

All questions live in **`js/questions.json`** (easy to edit). Each entry:

```json
{ "id": "...", "cat": "waves", "topic": "...", "diff": "easy|medium|hard",
  "t": "question text", "o": ["opt A","opt B","opt C","opt D"],
  "a": 0, "e": "explanation" }
```

`a` is the 0-based index of the correct option. Options may number **2, 3 or 4** (the professor's real exam uses mostly 2). The optional `"src"` field tags the source: `"exam"` shows a **★ Past exam** badge, `"style"` shows a **Prof's style** badge, and `"guide"` (or omitted) is unmarked. After editing `questions.json`,
regenerate the browser file with:

```
python3 - <<'PY'
import json
d=json.load(open('js/questions.json',encoding='utf-8'))
open('js/questions.js','w',encoding='utf-8').write(
  "window.QUIZ_QUESTIONS = "+json.dumps(d,ensure_ascii=False,indent=1)+";\n")
PY
```

(The quiz reads `js/questions.js` so it works from `file://` without a server.)

## Notes pending (not yet in your notes)

Placeholders are ready for the remaining gaps: the laser & real atoms, band structure, semiconductors, the p–n junction and devices (**syllabus 13–15**), plus the photoelectric effect and entanglement. Send those notes and they drop straight in.

## Accuracy

Content follows your transcribed notes and was cross-checked against the course
textbooks (Halliday/Resnick/Walker; Young & Freedman; OpenStax *University Physics*)
and key constants verified (Wien b = 2.898×10⁻³ m·K, Rydberg ≈ 1.097×10⁷ m⁻¹,
Bohr radius 0.0529 nm). Two small slips in the original notes (damped-oscillator
solution, p.48; resonance kinetic energy, p.54) are corrected and flagged in place.
