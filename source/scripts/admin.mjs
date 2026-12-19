// 관리자 도구 (Firebase Admin SDK). 서비스 계정 키 파일이 필요해요.
//   Firebase 콘솔 → 프로젝트 설정 → 서비스 계정 → "새 비공개 키 생성" → 받은 파일을 scripts/service-account.json 으로 저장
//   (이 파일은 비밀번호처럼 다루고, 다른 사람과 공유하거나 GitHub에 올리지 마세요.)
//
//   npm run add-teacher -- 선생님이메일 비밀번호 "선생님 이름"
//   npm run reset-password -- 학생아이디 새비밀번호
import { initializeApp, cert } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { getFirestore, FieldValue } from "firebase-admin/firestore";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const KEY = process.env.GOOGLE_APPLICATION_CREDENTIALS || path.join(here, "service-account.json");
const cfgText = fs.readFileSync(path.resolve(here, "..", "src", "firebase-config.js"), "utf8");
const DOMAIN = (cfgText.match(/STUDENT_EMAIL_DOMAIN\s*=\s*"([^"]+)"/) || [])[1] || "students.example.com";
const projectId = (cfgText.match(/projectId:\s*"([^"]+)"/) || [])[1];

if (process.env.FIREBASE_AUTH_EMULATOR_HOST) initializeApp({ projectId: process.env.GCLOUD_PROJECT || projectId });
else if (fs.existsSync(KEY)) initializeApp({ credential: cert(JSON.parse(fs.readFileSync(KEY, "utf8"))) });
else { console.error(`서비스 계정 키 파일이 없어요: ${KEY}`); process.exit(1); }

const [cmd, a, b, c] = process.argv.slice(2);
const emailOf = (id) => (id.includes("@") ? id : `${id.toLowerCase()}@${DOMAIN}`);

if (cmd === "add-teacher") {
  if (!a || !b || b.length < 6) { console.error('사용법: npm run add-teacher -- 이메일 비밀번호(6자 이상) "이름"'); process.exit(1); }
  let u;
  try { u = await getAuth().getUserByEmail(a); }
  catch { u = await getAuth().createUser({ email: a, password: b, displayName: c || a }); }
  await getFirestore().doc(`teachers/${u.uid}`).set({ name: c || a, email: a, createdAt: FieldValue.serverTimestamp() }, { merge: true });
  console.log(`선생님 계정 준비 완료: ${a} (uid ${u.uid})`);
} else if (cmd === "reset-password") {
  if (!a || !b || b.length < 6) { console.error("사용법: npm run reset-password -- 학생아이디 새비밀번호(6자 이상)"); process.exit(1); }
  const u = await getAuth().getUserByEmail(emailOf(a));
  await getAuth().updateUser(u.uid, { password: b });
  console.log(`${a} 비밀번호를 바꿨어요.`);
} else {
  console.error("명령: add-teacher, reset-password");
  process.exit(1);
}
process.exit(0);
