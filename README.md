# DictationSetu — Week 2

Static site hai, koi build step nahi. Browser me `index.html` kholo, bas.

## Files
- `index.html` — homepage (hero, exam sections, how-it-works, free vs premium)
- `practice.html` — dictation practice: dictation chuno (ya library se `?d=<id>`), Mahila/Purush awaaz, 60/80/100/120 WPM speed, transcription type karo, result me galtiyaan highlight; har attempt history me save hota hai
- `library.html` — saari 30 dictations, bhasha (English/Hindi) aur category (Court/Office/General) filter ke saath
- `history.html` — pichhle attempts + summary (browser localStorage; login ke saath sync Week 3+)
- `about.html`, `contact.html`, `privacy.html`, `terms.html` — zaroori pages
- `assets/config.js` — **brand naam yahin se badlo** (`SITE.name`), poori site par badal jayega
- `assets/data.js` — dictations ka data (title, audio, asli WPM, text)
- `assets/checker.js` — mistake-checking engine (omission/addition/spelling/accuracy)
- `assets/practice.js` — practice page ki logic
- `assets/style.css` — design
- `audio/` — 30 dictations × 2 awaazein = 60 MP3 (original matter, AI voice, asli speed ~86–95 WPM, har file ki measured speed data.js me)

## Notes
- Speed selector audio ki playback speed badalta hai (pitch wahi rehti hai). Audio seedha ~90 WPM par record hai (koi slow-down processing nahi); har file ki asli measured speed page par dikhti hai.
- Nayi dictation jodne ke liye: audio `audio/` me rakho aur `assets/data.js` me ek entry add karo.
- Launch se pehle: asli email `assets/config.js` me daalna, domain/hosting plan ke hisab se.
