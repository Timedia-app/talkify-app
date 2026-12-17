import admin from "firebase-admin";
admin.initializeApp({ credential: admin.credential.cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT)) });
const db = admin.firestore();
await db.collection("groups").doc("g-soir").update({ payFrom: "2026-12-10" });
await db.collection("settings").doc("charges").set({ adsUsdPerDay: 0, wifi: 400 }, { merge: true });
console.log("soir-payFrom ads0");
process.exit(0);
