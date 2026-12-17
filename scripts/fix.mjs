// Paiements déjà faits au prof Amine en décembre 2026 (virements CIH)
import admin from "firebase-admin";
admin.initializeApp({ credential: admin.credential.cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT)) });
const db = admin.firestore(), col = db.collection("expenses"); const out = [];
for (const [amount, date] of [[1100, "2026-12-06"], [750, "2026-12-11"]]) {
  const ex = await col.where("prof", "==", "Amine").where("date", "==", date).get();
  if (!ex.empty) { out.push(date + ":deja"); continue; }
  await col.add({ category: "Prof", prof: "Amine", amount, date, note: "Virement CIH", createdAt: new Date().toISOString(), updatedBy: "Administrateur" }); out.push(date + ":" + amount);
}
console.log(out.join(" "));
