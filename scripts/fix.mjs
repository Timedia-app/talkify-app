// Changement du code admin demandé par Maddah : lit settings/pwchange, met à jour le mot de passe, puis supprime la demande
import admin from "firebase-admin";
admin.initializeApp({ credential: admin.credential.cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT)) });
const ref = admin.firestore().collection("settings").doc("pwchange"); const d = (await ref.get()).data();
if (!d || !/^\d{4}$/.test(d.code || "") || d.email !== "admin@talkify.app") { console.log("rien"); process.exit(0); }
const u = await admin.auth().getUserByEmail(d.email);
await admin.auth().updateUser(u.uid, { password: "talkify-" + d.code });
await ref.delete();
console.log("code-admin-change");
