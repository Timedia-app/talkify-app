import admin from "firebase-admin";
admin.initializeApp({ credential: admin.credential.cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT)) });
const db = admin.firestore();
const ref = db.collection("payments").doc("mx6qfusvr30kd");
const s = await ref.get();
if (s.exists && s.data().studentId === "s03" && s.data().amount === 950) { await ref.delete(); console.log("faiza-dup-deleted"); }
else console.log("faiza-dup-absent");
process.exit(0);
