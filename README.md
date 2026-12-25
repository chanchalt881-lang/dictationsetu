# DictationSetu — Phase A

Static site hai, koi build step nahi. Browser me `index.html` kholo, ya GitHub Pages preview refresh karo.

## Main pages
- `index.html` — dashboard-style homepage: dictation search, Tests & Exam cards, exam-wise practice, original dictation sets, English/Hindi sections, free vs premium
- `dashboard.html` — localStorage history se progress summary, aaj ki practice, kamzor category, recent attempts
- `library.html` — dictation sets/search/filter; set view `library.html?set=court` jaise URL se khulta hai
- `practice.html` — 40 dictations (30 practice + 10 exam-pattern 800/1000/500/400 shabd), Mahila/Purush awaaz, 60/80/100/120 WPM, transcription checker
- `custom.html` — apna English/Hindi text browser speechSynthesis se suno aur checker se result dekho
- `typing.html` — English/Hindi typing test
- `weekly-test.html` — weekly test/rank ka honest “jald aa raha hai” page (login ke baad)
- `history.html` — dictation, typing aur custom attempts ki history
- Exam pages, guide articles aur About/Contact/Privacy/Terms pages bhi hain.

## Code
- `assets/sets.js` — original dictation set definitions (language/category/lambai ke aadhar par)
- `assets/shell.js` — sidebar drawer + active navigation
- `assets/home.js` — homepage search + set cards
- `assets/custom.js` — custom dictation speech + result
- `assets/dashboard.js` — dashboard summary
- `assets/data.js` — 40 original dictations ka data/audio/WPM
- `assets/checker.js` — omission/addition/spelling/accuracy checker
- `assets/config.js` — brand aur backend feature flag; backend abhi OFF hai
- `backend/` — login/premium/Razorpay ka taiyaar code, deploy nahi hua hai

## Notes
- Login se pehle sets, exam practice, custom dictation, typing aur dashboard browse/use ho sakte hain.
- Dashboard/history abhi isi browser ke localStorage se banti hai; login launch par account sync hoga.
- Custom dictation ki awaaz browser/device ki hoti hai; quality aur exact speed device par nirbhar hai. Paste kiya text save/bheja nahi jata.
- Saara dictation matter original hai; kisi book/series ka naam ya matter copy nahi hai.
