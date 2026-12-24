# DictationSetu (placeholder naam) — Week 1 Prototype

Static site hai, koi build step nahi. Browser me `index.html` kholo, bas.

## Files
- `index.html` — homepage (hero, exam sections, how-it-works, free vs premium)
- `practice.html` — dictation practice: dictation chuno, 60/80/100/120 WPM speed, transcription type karo, result me galtiyaan highlight
- `about.html`, `contact.html`, `privacy.html`, `terms.html` — zaroori pages
- `assets/config.js` — **brand naam yahin se badlo** (`SITE.name`), poori site par badal jayega
- `assets/data.js` — dictations ka data (title, audio, asli WPM, text)
- `assets/checker.js` — mistake-checking engine (omission/addition/spelling/accuracy)
- `assets/practice.js` — practice page ki logic
- `assets/style.css` — design
- `audio/` — 3 sample dictation MP3 (original matter, AI voice, asli speed 90 WPM)

## Notes
- Speed selector audio ki playback speed badalta hai (pitch wahi rehti hai). Audio ki asli recorded speed 90 WPM hai aur page par saaf likha hai.
- Nayi dictation jodne ke liye: audio `audio/` me rakho aur `assets/data.js` me ek entry add karo.
- Launch se pehle: asli email `assets/config.js` me daalna, domain/hosting plan ke hisab se.
