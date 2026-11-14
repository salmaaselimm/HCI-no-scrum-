# NAGAHNY – AI-assisted assessment companion by AKWA Team (CSEN 909, Milestone 3)

**▶ Live demo: https://salmaaselimm.github.io/HCI-no-scrum-/**

NAGAHNY (Egyptian for "make me succeed") is an AI-assisted assessment system for Grades 1–5: scanned exams are read by OCR, graded by AI, and every result is checked by the teacher before students or parents see it. The AI suggests; the teacher decides.

Coded front-end of the hi-fi prototype by **AKWA TEAM**
(Amr Haitham 56-29266 · Rodina Ashraf 58-21936 · Salma Khaled 58-6569 · Ali Saied 58-22605 · Amr Khalefa 58-14579).

Every screen copies the Figma hi-fi frame with the same code (S0, T3, P2 …):
https://www.figma.com/design/7yXet8fn77iOu9unk1NOVI

## Run it
No build step, no dependencies.

1. Download or clone the repo.
2. Open `index.html` in Chrome, Edge or Firefox.
   (Or serve the folder: `npx serve .` then open http://localhost:3000.)

### Deploy on GitHub Pages
Repo → Settings → Pages → Source: *Deploy from a branch* → `main` / root → Save.
Live at https://salmaaselimm.github.io/HCI-no-scrum-/

## How to use
The app opens on the **NAGAHNY** start screen (O0): pick student, teacher or parent. The top bar starts each persona's flow, and the **Screen** menu jumps to any of the 26 screens.

| Flow | Persona | Screens |
|---|---|---|
| Start | everyone | O0 → S0 / T1 / P1 |
| Adam · Grade 2 (Junior mode) | student | S0 → S0e → S1a → S1n → S3a → S5a → S4 → S4b → S4c |
| Lina · Grade 4 (Explorer mode) | student | S1b → S2 → S2b → S3b → S5 |
| Mr. Ramy | teacher | T1 → T2 → T3 → T3de (German exam) → T4 → T4o (override) → T4m → T5 |
| Mrs. Nour | parent (bonus) | P1 → P2 → P3 |

What works:
- All buttons and cards from the Figma prototype link to the same screens.
- Speaker buttons read the text aloud (Web Speech API; EN or DE voice from the language toggle).
- Picture login: tap the star to log in; a wrong picture shows the error state S0e.
- Toggles switch, "Highlight words" highlights the key word, steps in "Find the mistake" can be chosen.
- Teacher: "It's a 1" fills the Handwriting Fingerprint and unlocks "Mark verified"; "View evidence" unlocks Confirm; Confirm/Dismiss red flag; "Release to Adam" returns to the dashboard with an Undo toast.
- Keyboard: Tab to any control, Enter/Space to activate.

### For the demo video
- **Clean view** (red button) hides the top bar; press Esc to bring it back.
- The app opens on the NAGAHNY onboarding screen; click the NAGAHNY logo in the top bar to return to it.
- Open the page in **Microsoft Edge**: it has the most natural English voices. Other browsers use their own English voices.
- Real recordings: put MP3s in `audio/` (see `audio/README.md`); they replace the computer voice automatically.
- Every click shows a ring, and success moments play a short chime.

All data (students, marks, AI suggestions) is mock data; the OCR and grading AI are simulated.

## Files
```
index.html      shell: top bar, flow buttons, screen picker
css/style.css   design tokens (colours, type) and building blocks
js/app.js       the 26 screens, routing (#/S0 …), read-aloud, interactions
```
