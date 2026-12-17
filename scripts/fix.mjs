// chiffres pub Meta (Talkify Houda) -> collection adspend (un document par jour)
import admin from "firebase-admin"; import fs from "fs"; import crypto from "crypto"; import { execFileSync } from "child_process";
const sa = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
admin.initializeApp({ credential: admin.credential.cert(sa) });
const fk = crypto.createHash("sha256").update(sa.private_key_id + ":talkify-ads").digest("hex");
fs.writeFileSync("/tmp/fk", fk);
const rows = JSON.parse(execFileSync("openssl", ["enc", "-d", "-aes-256-cbc", "-pbkdf2", "-in", "adspend.enc", "-pass", "file:/tmp/fk"]).toString());
fs.unlinkSync("/tmp/fk");
const db = admin.firestore(), b = db.batch();
rows.forEach(r => b.set(db.collection("adspend").doc(r.date), { ...r, updatedAt: new Date().toISOString() }));
await b.commit(); console.log("adspend:" + rows.length); process.exit(0);
