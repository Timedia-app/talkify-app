// 17/12/2026 : règles (profpays pour admin + responsable), paiements d'Amine déplacés, début des cours du groupe 19h
import admin from "firebase-admin"; import fs from "fs";
const sa = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
const app = admin.initializeApp({ credential: admin.credential.cert(sa) });
const db = admin.firestore(); const out = [];
// 1) règles Firestore
const tok = (await app.options.credential.getAccessToken()).access_token;
const P = sa.project_id, H = { Authorization: "Bearer " + tok, "Content-Type": "application/json" };
const src = fs.readFileSync(new URL("./firestore.rules", import.meta.url), "utf8");
const rs = await fetch(`https://firebaserules.googleapis.com/v1/projects/${P}/rulesets`, { method: "POST", headers: H, body: JSON.stringify({ source: { files: [{ name: "firestore.rules", content: src }] } }) }).then(r => r.json());
if (rs.name) { const rel = await fetch(`https://firebaserules.googleapis.com/v1/projects/${P}/releases/cloud.firestore`, { method: "PATCH", headers: H, body: JSON.stringify({ release: { name: `projects/${P}/releases/cloud.firestore`, rulesetName: rs.name } }) }); out.push("rules:" + rel.status); } else out.push("rules:ERR " + JSON.stringify(rs).slice(0, 80));
// 2) paiements prof : expenses (catégorie Prof) -> profpays
for (const e of (await db.collection("expenses").where("category", "==", "Prof").get()).docs) {
  const d = e.data(); await db.collection("profpays").add({ prof: d.prof, amount: d.amount, date: d.date, note: d.note || "", createdAt: d.createdAt || new Date().toISOString(), updatedBy: "Administrateur" }); await e.ref.delete(); out.push("moved:" + d.date);
}
// 3) début des cours le 10/12 pour les élèves du groupe 19h sans date
for (const s of (await db.collection("students").where("groupId", "==", "g-soir").get()).docs) {
  const d = s.data(); if (d.status !== "actif" || d.startDate) continue;
  await s.ref.update({ startDate: "2026-12-10", nextDue: "2027-01-10", updatedAt: new Date().toISOString(), updatedBy: "Administrateur" }); out.push("start:" + d.name);
}
console.log(out.join(" "));
