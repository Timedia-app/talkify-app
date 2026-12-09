// Correction ponctuelle demandée par Maddah (09/12/2026) : retirer les 70 DH du livre (pas encore distribué)
import admin from "firebase-admin";
admin.initializeApp({ credential: admin.credential.cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT)) });
const db = admin.firestore();
const studs = (await db.collection("students").get()).docs;
const byName = n => studs.find(d => (d.data().name || "").trim().toLowerCase() === n.toLowerCase());
const log = [];
const payFix = [["Ilyes", 1020, 950], ["Marouan", 1020, 950], ["Mouad", 1020, 950], ["Reda", 1020, 950], ["Wadie", 1120, 1050], ["Mohammed", 920, 850]];
for (const [n, from, to] of payFix) {
  const s = byName(n); if (!s) { log.push(n + ":?"); continue; }
  const ps = await db.collection("payments").where("studentId", "==", s.id).get();
  for (const p of ps.docs) if (Number(p.data().amount) === from && p.data().type === "inscription") { await p.ref.update({ amount: to, updatedAt: new Date().toISOString(), updatedBy: "Correction livre" }); log.push(`${n}:${from}>${to}`); }
}
for (const [n, bal] of [["Kawtar sghayr", 0], ["Saad saoudi", 0], ["Ayoub", 150]]) { const s = byName(n); if (s) { await s.ref.update({ balance: bal }); log.push(`${n}:bal=${bal}`); } }
for (const s of studs) if (s.data().bookPaid) await s.ref.update({ bookPaid: false });
console.log(log.join(" "));
