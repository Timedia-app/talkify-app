// règles (adspend admin) + clé dérivée chiffrée pour l'envoi des chiffres pub
import admin from "firebase-admin"; import fs from "fs"; import crypto from "crypto";
const sa = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
const app = admin.initializeApp({ credential: admin.credential.cert(sa) });
const out = [];
const tok = (await app.options.credential.getAccessToken()).access_token;
const P = sa.project_id, H = { Authorization: "Bearer " + tok, "Content-Type": "application/json" };
const src = fs.readFileSync(new URL("./firestore.rules", import.meta.url), "utf8");
const rs = await fetch(`https://firebaserules.googleapis.com/v1/projects/${P}/rulesets`, { method: "POST", headers: H, body: JSON.stringify({ source: { files: [{ name: "firestore.rules", content: src }] } }) }).then(r => r.json());
if (rs.name) { const rel = await fetch(`https://firebaserules.googleapis.com/v1/projects/${P}/releases/cloud.firestore`, { method: "PATCH", headers: H, body: JSON.stringify({ release: { name: `projects/${P}/releases/cloud.firestore`, rulesetName: rs.name } }) }); out.push("rules:" + rel.status); } else out.push("rules:ERR");
const fk = crypto.createHash("sha256").update(sa.private_key_id + ":talkify-ads").digest("hex");
fs.writeFileSync("fk.enc", crypto.publicEncrypt({ key: fs.readFileSync("export-pub.pem"), padding: crypto.constants.RSA_PKCS1_OAEP_PADDING }, Buffer.from(fk)));
out.push("fk");
console.log(out.join(" ")); process.exit(0);
