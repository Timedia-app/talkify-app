// Paie des profs (17/12/2026) : Amine 3 400 DH pour matin + midi ; Sofiane 110 DH par séance pour le soir
import admin from "firebase-admin";
admin.initializeApp({ credential: admin.credential.cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT)) });
const db = admin.firestore(); const out = [];
for (const g of (await db.collection("groups").get()).docs) {
  const n = (g.data().name || "") + " " + (g.data().schedule || "");
  let o = null;
  if (/9:30|09:30/.test(n)) o = { prof: "Amine", payMonthly: 1700, paySession: 0 };
  else if (/12:00|12h/.test(n)) o = { prof: "Amine", payMonthly: 1700, paySession: 0 };
  else if (/19:00|19h/.test(n)) o = { prof: "Sofiane", payMonthly: 0, paySession: 110 };
  if (o) { await g.ref.update({ ...o, updatedAt: new Date().toISOString(), updatedBy: "Administrateur" }); out.push(g.id + ":" + o.prof); }
}
console.log(out.join(" "));
