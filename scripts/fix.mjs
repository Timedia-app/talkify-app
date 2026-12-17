import admin from "firebase-admin";
admin.initializeApp({ credential: admin.credential.cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT)) });
await admin.firestore().collection("settings").doc("charges").set({ adsUsdPerDay: 4 }, { merge: true });
console.log("ads4"); process.exit(0);
