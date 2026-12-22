// Seals the Firebase key for the talkify-leads Worker (only it can open it). Prints nothing but the status.
const pub = { kty: "RSA", alg: "RSA-OAEP-256", ext: true, e: "AQAB", n: "yftso-o86ZaKLyZKz46i6idClXs3xSnCW0raV4KYCHSnRxfdO-Eyv9TGa3q2_errEtzQzpTh2nrAMj4zWHpB95AaXmozy5d62jqx5Bx27AK_foFZPmE2oILBHGWu2flkdUQ6fZSHx4aXBoUyWrtLi6JUWx2hppE4PeSU8MuaNhXuZ4S5eoNvagHWBKN_ArsP2eyZFTHTKfv2JGNPHd6CGpn2Df9JHuLnBgBaPFs_2xrt7cprnBUEkuT4uMqpXBJ2zXnBkAfp9ycngyXWJsSpaFusogHOFkjdgxXkA5XWt2oSkA9j3x9C-mpCwj9sSqnH59cuofAn3C00Kt-tRCRk__Xqno4H_7vk9j0RtnQ9vIXZgpDmgwfUcU0jNqoJruZsVKkc5PhSjMfeNh7bIBvGe2K9p0Vxu4v3Ct-fi1gNf6UrtnQc_LpbQwwHxI4JSr6McRcBBgTNqwLIdeyTHOOzgPfumiVGP-q1R3wWLuLQ3AUugsrYANUN0fDewlaWOhsr" };
const s = crypto.subtle, b = x => Buffer.from(x).toString("base64");
const raw = crypto.getRandomValues(new Uint8Array(32)), iv = crypto.getRandomValues(new Uint8Array(12));
const c = await s.encrypt({ name: "AES-GCM", iv }, await s.importKey("raw", raw, "AES-GCM", false, ["encrypt"]), new TextEncoder().encode(process.env.FIREBASE_SERVICE_ACCOUNT));
const k = await s.encrypt({ name: "RSA-OAEP" }, await s.importKey("jwk", pub, { name: "RSA-OAEP", hash: "SHA-256" }, false, ["encrypt"]), raw);
const r = await fetch("https://talkify-leads.maddahmohamed66.workers.dev/key", { method: "POST", body: JSON.stringify({ k: b(k), iv: b(iv), c: b(c) }) });
console.log("status", r.status); process.exit(r.ok ? 0 : 1);
