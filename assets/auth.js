/* ============================================================
   DictationSetu Auth + Premium integration.
   FEATURE FLAG: window.SITE.backend.enabled
   - true (25 Dec 2026 se TEST live): topbar me Google sign-in,
     session, attempt sync, roz-2-free entitlement gate.
     Bina login practice preview ki tarah chalti rahegi;
     login ke baad free-limit backend se lagu hoga.
   - false: ye file kuch nahi karti, koi network call nahi.
   Config assets/config.js me hai (apiBase, googleClientId).
   ============================================================ */
(function (global) {
  "use strict";

  var cfg = (global.SITE && global.SITE.backend) || {};
  var TOKEN_KEY = "dictationsetu_session_v1";
  var USER_KEY = "dictationsetu_user_v1";

  var state = {
    enabled: cfg.enabled === true,
    user: null,
    subscription: null,
    entitlement: null
  };

  function apiBase() {
    return (cfg.apiBase || "").replace(/\/+$/, "");
  }

  function getToken() {
    try { return global.localStorage.getItem(TOKEN_KEY); } catch (e) { return null; }
  }

  function setSession(token, user, subscription) {
    try {
      if (token) global.localStorage.setItem(TOKEN_KEY, token);
      if (user) global.localStorage.setItem(USER_KEY, JSON.stringify(user));
    } catch (e) { /* ignore */ }
    state.user = user || null;
    state.subscription = subscription || null;
    renderAuthSlot();
  }

  function clearSession() {
    try {
      global.localStorage.removeItem(TOKEN_KEY);
      global.localStorage.removeItem(USER_KEY);
    } catch (e) { /* ignore */ }
    state.user = null;
    state.subscription = null;
    state.entitlement = null;
    renderAuthSlot();
    renderPremiumGate();
  }

  function api(path, options) {
    options = options || {};
    var headers = { "Content-Type": "application/json" };
    var token = getToken();
    if (token) headers["Authorization"] = "Bearer " + token;
    return fetch(apiBase() + path, {
      method: options.method || "GET",
      headers: headers,
      body: options.body ? JSON.stringify(options.body) : undefined
    }).then(function (res) {
      return res.json().catch(function () { return {}; }).then(function (data) {
        if (!res.ok) {
          var err = new Error(data.error || ("API error " + res.status));
          err.status = res.status;
          throw err;
        }
        return data;
      });
    });
  }

  /* ---------- Google sign-in ---------- */

  function onGoogleCredential(response) {
    if (!response || !response.credential) return;
    api("/api/auth/google", {
      method: "POST",
      body: { idToken: response.credential }
    }).then(function (data) {
      setSession(data.token, data.user, data.subscription);
      refreshEntitlement();
    }).catch(function () {
      alert("Login nahi ho paya. Internet check karke dobara try karo — bina login bhi practice chal sakti hai.");
      renderAuthSlot();
    });
  }

  function loadGoogleScript() {
    if (!cfg.googleClientId || cfg.googleClientId.indexOf("PLACEHOLDER") !== -1) return;
    var s = document.createElement("script");
    s.src = "https://accounts.google.com/gsi/client";
    s.async = true;
    s.defer = true;
    s.onload = function () {
      if (!global.google || !global.google.accounts) return;
      global.google.accounts.id.initialize({
        client_id: cfg.googleClientId,
        callback: onGoogleCredential
      });
      renderAuthSlot();
    };
    document.head.appendChild(s);
  }

  /* Topbar #authSlot me login button / user photo+naam+logout dikhao */
  function renderAuthSlot() {
    if (!state.enabled) return;
    var slot = document.getElementById("authSlot");
    if (!slot) return;
    if (state.user) {
      var premium = state.subscription && state.subscription.premium;
      slot.innerHTML = "";
      slot.className = "auth-slot";
      if (state.user.picture) {
        var img = document.createElement("img");
        img.className = "auth-avatar";
        img.src = state.user.picture;
        img.alt = "";
        img.referrerPolicy = "no-referrer";
        slot.appendChild(img);
      }
      var label = document.createElement("span");
      label.className = "auth-user";
      label.textContent = (state.user.name || state.user.email) +
        (premium ? " ★ Premium" : "");
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "auth-btn";
      btn.textContent = "Logout";
      btn.addEventListener("click", clearSession);
      slot.appendChild(label);
      slot.appendChild(btn);
    } else if (global.google && global.google.accounts) {
      slot.innerHTML = "";
      slot.className = "auth-slot";
      global.google.accounts.id.renderButton(slot, {
        theme: "outline", size: "medium", text: "signin_with"
      });
    } else {
      /* GIS script load hone tak khaali jagah ki jagah Login button */
      slot.innerHTML = "";
      slot.className = "auth-slot";
      var loginBtn = document.createElement("button");
      loginBtn.type = "button";
      loginBtn.className = "auth-btn";
      loginBtn.textContent = "Login";
      loginBtn.addEventListener("click", function () {
        if (global.google && global.google.accounts) {
          global.google.accounts.id.prompt();
        } else {
          loadGoogleScript();
        }
      });
      slot.appendChild(loginBtn);
    }
  }

  /* ---------- Entitlement / premium gate ---------- */

  function refreshEntitlement() {
    if (!state.enabled || !getToken()) return Promise.resolve(null);
    return api("/api/entitlement").then(function (data) {
      state.entitlement = data;
      renderPremiumGate();
      return data;
    }).catch(function () { return null; });
  }

  /*
   * Practice page par free-limit khatm ho to upgrade banner dikhao.
   * Sirf tab jab backend enabled ho AUR user login ho AUR premium na ho
   * AUR aaj ki 2 free dictation ho chuki hon. Warna kuch nahi dikhta.
   */
  function setPracticeBlocked(blocked) {
    ["player", "transcription", "submitBtn"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.disabled = !!blocked;
    });
  }

  function renderPremiumGate() {
    if (!state.enabled) return;
    var existing = document.getElementById("premiumGate");
    var e = state.entitlement;
    var blocked = !!(e && !e.premium && e.canPractice === false);
    setPracticeBlocked(blocked);
    if (!blocked) {
      if (existing) existing.remove();
      return;
    }
    if (existing) return;
    var main = document.querySelector("main");
    if (!main) return;
    var div = document.createElement("section");
    div.id = "premiumGate";
    div.className = "panel premium-gate";
    div.innerHTML =
      "<h2>Aaj ki free practice ho gayi</h2>" +
      "<p>Free plan me roz " + e.freeLimitPerDay + " dictation milti hain. " +
      "Premium lo aur unlimited practice karo — ₹" +
      (global.SITE.premiumMonthly || 99) + "/mahina ya ₹" +
      (global.SITE.premiumYearly || 499) + "/saal.</p>";
    var monthly = document.createElement("button");
    monthly.type = "button";
    monthly.className = "btn";
    monthly.textContent = "Premium Monthly — ₹" + (global.SITE.premiumMonthly || 99);
    monthly.addEventListener("click", function () { startCheckout("monthly"); });
    var yearly = document.createElement("button");
    yearly.type = "button";
    yearly.className = "btn secondary";
    yearly.textContent = "Premium Yearly — ₹" + (global.SITE.premiumYearly || 499);
    yearly.addEventListener("click", function () { startCheckout("yearly"); });
    div.appendChild(monthly);
    div.appendChild(yearly);
    main.insertBefore(div, main.firstChild);
  }

  /* ---------- Razorpay checkout ---------- */

  function loadRazorpayScript() {
    return new Promise(function (resolve, reject) {
      if (global.Razorpay) return resolve();
      var s = document.createElement("script");
      s.src = "https://checkout.razorpay.com/v1/checkout.js";
      s.onload = resolve;
      s.onerror = reject;
      document.head.appendChild(s);
    });
  }

  function startCheckout(plan) {
    if (!state.enabled) return;
    if (!getToken()) {
      alert("Pehle Google se login karo, phir Premium lo.");
      return;
    }
    api("/api/payments/razorpay/order", { method: "POST", body: { plan: plan } })
      .then(function (order) {
        return loadRazorpayScript().then(function () { return order; });
      })
      .then(function (order) {
        var rzp = new global.Razorpay({
          key: order.keyId,
          amount: order.amount,
          currency: order.currency,
          name: (global.SITE && global.SITE.name) || "DictationSetu",
          description: plan === "yearly" ? "Premium Yearly" : "Premium Monthly",
          order_id: order.orderId,
          prefill: state.user
            ? { name: state.user.name || "", email: state.user.email || "" }
            : {},
          handler: function (response) {
            api("/api/payments/razorpay/verify", {
              method: "POST",
              body: {
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature
              }
            }).then(function (data) {
              state.subscription = data.subscription;
              renderAuthSlot();
              refreshEntitlement();
              alert("Premium activate ho gaya. Unlimited practice shuru karo!");
            }).catch(function () {
              alert("Payment ho gaya lekin verify me dikkat aayi. " +
                "Thodi der me page refresh karo — webhook se bhi activate ho jata hai.");
            });
          }
        });
        rzp.open();
      })
      .catch(function () {
        alert("Order nahi ban paya. Internet check karke dobara try karo.");
      });
  }

  /* ---------- Attempt sync ----------
     StenoHistory.save ko wrap karo: pehle localStorage (hamesha),
     phir login ho to API par bhi bhejo. Flag off ho to wrap hi nahi hota. */
  function hookHistorySync() {
    if (!global.StenoHistory || global.StenoHistory.__authHooked) return;
    var originalSave = global.StenoHistory.save;
    global.StenoHistory.save = function (attempt) {
      var result = originalSave(attempt);
      if (getToken()) {
        api("/api/attempts", { method: "POST", body: attempt })
          .then(function () { refreshEntitlement(); })
          .catch(function () { /* offline hai to local copy kaafi hai */ });
      }
      return result;
    };
    global.StenoHistory.__authHooked = true;
  }

  /* ---------- Init ---------- */

  function init() {
    if (!state.enabled) return; // flag off: bilkul kuch mat karo
    hookHistorySync();
    loadGoogleScript();
    var token = getToken();
    if (token) {
      /* Cached user turant dikhao, /api/me se phir confirm hoga */
      try {
        var cached = global.localStorage.getItem(USER_KEY);
        if (cached) state.user = JSON.parse(cached);
      } catch (e) { /* ignore */ }
      renderAuthSlot();
      api("/api/me").then(function (data) {
        setSession(null, data.user, data.subscription);
        refreshEntitlement();
      }).catch(function (err) {
        if (err && err.status === 401) clearSession();
        renderAuthSlot();
      });
    } else {
      renderAuthSlot();
    }
  }

  global.StenoAuth = {
    get enabled() { return state.enabled; },
    get user() { return state.user; },
    get subscription() { return state.subscription; },
    get entitlement() { return state.entitlement; },
    logout: clearSession,
    refreshEntitlement: refreshEntitlement,
    startCheckout: startCheckout
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})(typeof window !== "undefined" ? window : globalThis);
