# DictationSetu Backend — Deployment Guide

Ye folder site ka backend hai: Google login, history sync, premium (Razorpay) aur free-limit.
Code taiyaar hai, lekin **abhi deploy nahi hua hai**. Site abhi GitHub Pages par static chal rahi hai
aur backend ka feature flag (`assets/config.js` me `backend.enabled: false`) band hai,
isliye preview par kuch nahi badla.

Deploy tab hoga jab:
1. Domain kharid liya jaye (dictationsetu.com — chanchal apne account se kharidega)
2. Razorpay account + KYC ho jaye (chanchal khud karega, password/keys chat me kabhi nahi)
3. Google OAuth Client ID ban jaye (neeche steps hain)

---

## Architecture ek nazar me

```
Browser (dictationsetu.com — Cloudflare Pages)
   │  Google sign-in (ID token)
   ▼
Worker API (api.dictationsetu.com — backend/src/index.js)
   ├── D1 database (users, attempts, subscriptions, payments)
   ├── Google JWKS se ID token verify
   └── Razorpay (order + signature verify + webhook)
```

Endpoints: `/api/health`, `/api/auth/google`, `/api/me`, `/api/attempts` (GET/POST),
`/api/subscription`, `/api/entitlement`, `/api/payments/razorpay/order`,
`/api/payments/razorpay/verify`, `/api/payments/razorpay/webhook`.

Free rule: roz 2 dictation (IST din), premium unlimited. Typing test free-limit me nahi gina jata.

---

## Step 0 — Taiyaari (ek baar)

Laptop/VM par Node.js 18+ aur Wrangler chahiye:

```bash
npm install -g wrangler
wrangler login        # browser khulega, apne Cloudflare account se login karo
```

## Step 1 — Domain Cloudflare par lao

1. Domain kharido (chanchal ke apne account se, ~₹800–1,000/saal).
2. Cloudflare dashboard → **Add a site** → domain daalo → nameservers registrar par badlo.
3. DNS active hone ka intezaar karo (kabhi-kabhi kuch ghante lagte hain).

## Step 2 — D1 database banao

```bash
cd backend
wrangler d1 create dictationsetu-db
```

Output me `database_id` milega — use `wrangler.toml` me `PLACEHOLDER_DATABASE_ID` ki jagah daalo.
Phir schema chalao:

```bash
wrangler d1 execute dictationsetu-db --remote --file=./schema.sql
```

## Step 3 — Google OAuth Client ID banao (chanchal karega)

1. https://console.cloud.google.com → naya project "DictationSetu".
2. **APIs & Services → OAuth consent screen** → External → app name "DictationSetu",
   support email apna, save karo. (Publish karna hoga taaki sab students login kar sakein.)
3. **Credentials → Create credentials → OAuth client ID → Web application**.
4. **Authorized JavaScript origins** me daalo:
   - `https://dictationsetu.com`
   - `https://www.dictationsetu.com` (agar www use ho)
5. Client ID milega (`xxxx.apps.googleusercontent.com`) — ye do jagah daalna hai:
   - `backend/wrangler.toml` → `GOOGLE_CLIENT_ID`
   - `assets/config.js` → `backend.googleClientId`
   Client ID secret nahi hota, code me reh sakta hai.

## Step 4 — Razorpay setup (chanchal karega)

1. https://razorpay.com par account banao, KYC poora karo (PAN, bank account).
2. **Pehle Test Mode** me try karo: Dashboard → Settings → API Keys → test keys banao.
   - Key ID (`rzp_test_...`) → `wrangler.toml` me `RAZORPAY_KEY_ID`
   - Key Secret → secret ke roop me (Step 5), code me kabhi nahi.
3. **Webhook**: Dashboard → Settings → Webhooks → Add new webhook:
   - URL: `https://api.dictationsetu.com/api/payments/razorpay/webhook`
   - Events: `payment.captured` aur `order.paid`
   - Webhook secret wahan set karo, wahi Step 5 me daalna hai.
4. Test payment se poora flow check karo (Razorpay ke test card/UPI se).
5. Sab sahi ho to **Live Mode** keys banao aur wahi process live keys ke saath dohrao
   (webhook bhi live mode me alag se banana padta hai).

## Step 5 — Secrets set karo (kabhi code/git me nahi)

```bash
cd backend
wrangler secret put JWT_SECRET
#   ^ lamba random secret daalo. Banane ke liye: openssl rand -hex 32
wrangler secret put RAZORPAY_KEY_SECRET
wrangler secret put RAZORPAY_WEBHOOK_SECRET
```

`wrangler.toml` me ye bhi theek karo:
- `SITE_ORIGIN = "https://dictationsetu.com"` (asli domain — CORS sirf isko allow karega)
- `GOOGLE_CLIENT_ID`, `RAZORPAY_KEY_ID`, `database_id` placeholders bharo
- Custom domain route wala hissa uncomment karo (`api.dictationsetu.com`)

## Step 6 — Worker deploy karo

```bash
cd backend
npm test            # pehle tests pass hone chahiye
wrangler deploy
curl https://api.dictationsetu.com/api/health
# jawab: {"ok":true,"service":"dictationsetu-api"}
```

## Step 7 — Site Cloudflare Pages par lao + flag ON karo

1. Cloudflare dashboard → **Workers & Pages → Create → Pages → Connect to Git**
   → `dictationsetu` repo chuno. Build command khaali, output directory `/` (root).
   Custom domain `dictationsetu.com` jodo.
2. `assets/config.js` me badlo:
   ```js
   backend: {
     enabled: true,
     apiBase: "https://api.dictationsetu.com",
     googleClientId: "asli-client-id.apps.googleusercontent.com"
   }
   ```
3. Commit + push karo. Pages apne aap naya version utha lega.
4. Khud test karo: Google login → dictation practice → history dusre browser me dikhe →
   2 free ke baad premium banner → test payment → premium activate.

## Step 8 — Launch checklist

- [ ] Domain + DNS active, site HTTPS par khul rahi hai
- [ ] `hello@example.com` ki jagah asli email (`assets/config.js`)
- [ ] Privacy/Terms me payment + refund ki baat saaf likhi hai
- [ ] Razorpay live keys + live webhook, ek asli ₹99 payment khud karke dekha
- [ ] Google OAuth consent screen published hai
- [ ] AdSense ke liye apply (traffic aane ke baad)

---

## Local development (bina deploy kiye)

```bash
cd backend
npm test                                   # unit tests (JWT, signature, entitlement)
wrangler d1 execute dictationsetu-db --local --file=./schema.sql
wrangler dev                               # local API http://localhost:8787 par
```

Local secrets ke liye `backend/.dev.vars` file banao (ye git me nahi jayegi):

```
JWT_SECRET=local-test-secret
RAZORPAY_KEY_SECRET=...
RAZORPAY_WEBHOOK_SECRET=...
```

## Env vars ki poori list

| Naam | Kahan | Kya hai |
|---|---|---|
| `DB` | wrangler.toml binding | D1 database |
| `SITE_ORIGIN` | wrangler.toml vars | Site ka origin (CORS) |
| `GOOGLE_CLIENT_ID` | wrangler.toml vars | Google OAuth Client ID |
| `RAZORPAY_KEY_ID` | wrangler.toml vars | Razorpay Key ID (public) |
| `JWT_SECRET` | wrangler secret | Session token sign karne ka secret |
| `RAZORPAY_KEY_SECRET` | wrangler secret | Razorpay Key Secret |
| `RAZORPAY_WEBHOOK_SECRET` | wrangler secret | Webhook verify ka secret |

**Savdhani:** Secret wali teen cheezein kabhi chat, git ya screenshot me mat bhejna.
Keys sirf apne haath se `wrangler secret put` me daalna.
