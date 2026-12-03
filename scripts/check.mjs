import crypto from "crypto";
const SA = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
const key = crypto.createHash("sha256").update(SA.private_key_id + ":talkify-feed").digest("hex");
const U = "https://talkify.maddahmohamed66.workers.dev";
const a = await fetch(U + "/"); const b = await fetch(U + "/api/feed?since=" + (Date.now() - 3600e3), { headers: { "x-feed": key } }); const j = await b.json().catch(() => ({}));
const c = await fetch(U + "/api/feed?since=0");
console.log(`site=${a.status} feed=${b.status} rows=${(j.rows || []).length} nokey=${c.status}`);
