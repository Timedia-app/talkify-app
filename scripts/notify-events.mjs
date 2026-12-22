// Toutes les 5 minutes (GitHub Actions) : envoie à l'administrateur une notification
// 1) pour chaque nouvelle action de la responsable (inscription, paiement, groupe, modification…)
// 2) pour l'activité des élèves sur la plateforme de révision (entrée, leçon ouverte, quiz répondu)
import admin from "firebase-admin";
import crypto from "crypto";
if (!process.env.FIREBASE_SERVICE_ACCOUNT) { console.log("Secret FIREBASE_SERVICE_ACCOUNT pas encore ajouté — rien à faire"); process.exit(0); }
const SA = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
admin.initializeApp({ credential: admin.credential.cert(SA) });
const db = admin.firestore();
const REVISION_URL = "https://talkify-cours.maddahmohamed66.workers.dev";

const metaRef = db.collection("settings").doc("notify");
const meta = (await metaRef.get()).data() || {};
const newMeta = {};

// 1) Actions de la responsable
const since = meta.lastAt || new Date(Date.now() - 10 * 60 * 1000).toISOString();
const evs = (await db.collection("events").where("at", ">", since).orderBy("at").limit(50).get()).docs.map(d => d.data());
if (evs.length) newMeta.lastAt = evs[evs.length - 1].at;

// 2) Activité des élèves (plateforme de révision)
let feed = [];
try {
  const key = crypto.createHash("sha256").update(SA.private_key_id + ":talkify-feed").digest("hex");
  const sinceTs = meta.lastFeedTs || Date.now() - 10 * 60 * 1000;
  const r = await fetch(`${REVISION_URL}/api/feed?since=${sinceTs}`, { headers: { "x-feed": key } });
  const j = await r.json();
  if (j.ok) { feed = j.rows || []; if (feed.length) newMeta.lastFeedTs = feed[feed.length - 1].ts; else if (!meta.lastFeedTs) newMeta.lastFeedTs = sinceTs; }
  else console.log("Fil révision refusé", r.status);
} catch (e) { console.log("Fil révision indisponible :", e.message); }

if (!evs.length && !feed.length) { if (Object.keys(newMeta).length) await metaRef.set(newMeta, { merge: true }); console.log("Rien de nouveau"); process.exit(0); }

const admins = await db.collection("users").where("role", "==", "admin").get();
const tokens = admins.docs.flatMap(d => d.data().tokens || []);
const group = (list, one, many, tag) => list.length > 3
  ? [{ title: many(list.length), body: list.slice(-4).map(x => x.text).join("\n"), tag }]
  : list.map(x => ({ title: one(x), body: x.text, tag }));
const msgs = [
  ...group(evs, e => `Talkify · ${e.by || "Responsable"}`, n => `Talkify · ${n} nouvelles actions`, "event"),
  ...group(feed, () => "Talkify · Révision des élèves", n => `Talkify · Révision : ${n} nouvelles activités`, "revision"),
];
let sent = 0;
if (tokens.length) {
  for (const m of msgs) {
    const res = await admin.messaging().sendEachForMulticast({ tokens, notification: { title: m.title, body: m.body }, data: { url: "./", tag: m.tag }, android: { priority: "high" } });
    sent += res.successCount;
    const dead = res.responses.map((r, i) => (!r.success ? tokens[i] : null)).filter(Boolean);
    for (const d of admins.docs) {
      const bad = (d.data().tokens || []).filter(t => dead.includes(t));
      if (bad.length) await d.ref.update({ tokens: admin.firestore.FieldValue.arrayRemove(...bad) });
    }
  }
}
await metaRef.set(newMeta, { merge: true });
console.log(`${evs.length} action(s), ${feed.length} activité(s) élèves, ${sent} notification(s) envoyée(s)`);
