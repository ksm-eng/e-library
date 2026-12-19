import "./style.css";
import { initializeApp } from "firebase/app";
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut, createUserWithEmailAndPassword, connectAuthEmulator, updatePassword, EmailAuthProvider, reauthenticateWithCredential } from "firebase/auth";
import { getFirestore, connectFirestoreEmulator, doc, getDoc, setDoc, updateDoc, deleteDoc, collection, query, where, getDocs, onSnapshot, serverTimestamp } from "firebase/firestore";
import { firebaseConfig, STUDENT_EMAIL_DOMAIN } from "./firebase-config.js";
import { cover, stack } from "./covers.js";
import { workbookHTML } from "./workbook.js";

/* ---------- Firebase ---------- */
const EMU = import.meta.env.VITE_EMULATOR === "1";
const CFG = EMU ? { apiKey: "demo-key", authDomain: "localhost", projectId: "demo-reader", appId: "1:0:web:demo" } : firebaseConfig;
const NOT_SET = !EMU && Object.values(firebaseConfig).some((v) => /[^\x00-\x7f]|여기에/.test(String(v)));
const app = initializeApp(CFG);
const auth = getAuth(app);
const db = getFirestore(app);
if (EMU) { connectAuthEmulator(auth, "http://127.0.0.1:9099", { disableWarnings: true }); connectFirestoreEmulator(db, "127.0.0.1", 8080); }
let creatorAuth = null; // 선생님이 학생 계정을 만들 때 쓰는 보조 로그인 (선생님 로그인은 그대로 유지)
function getCreatorAuth() {
  if (!creatorAuth) { creatorAuth = getAuth(initializeApp(CFG, "creator")); if (EMU) connectAuthEmulator(creatorAuth, "http://127.0.0.1:9099", { disableWarnings: true }); }
  return creatorAuth;
}
const emailOf = (id) => (id.includes("@") ? id.trim() : `${id.trim().toLowerCase()}@${STUDENT_EMAIL_DOMAIN}`);

/* ---------- 도우미 ---------- */
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const SPK = '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>';
const lvOfBook = (id) => +String(id).match(/^L(\d+)-/)?.[1] || 1;
const wordKey = (w) => w.toLowerCase().replace(/[^a-z0-9]/g, "_").slice(0, 60);
const dateText = (ts) => { const d = ts?.toDate?.(); return d ? `${d.getMonth() + 1}/${d.getDate()} ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}` : "—"; };
let fT; function flash(t) { const n = document.createElement("div"); n.className = "sheet noprint"; n.textContent = t; document.body.append(n); clearTimeout(fT); fT = setTimeout(() => n.remove(), 2800); }

/* ---------- 데이터 ---------- */
const DATA = { levels: [], books: {}, dict: {} };
const S = { user: null, role: null, profile: null, books: {}, words: {}, unsub: [], students: [], studentsUnsub: null };
const V = { view: "lib", level: 1, book: null, page: 0, quiz: null, filter: "all", q: "", vfilter: "all", vhide: false, wbLevel: 1, wbSel: new Set(), fs: 30, sid: null, detail: null };
try { V.fs = +localStorage.getItem("reader-fs") || 30; } catch {}
const levelOf = (id) => DATA.levels.find((l) => l.id === id);
async function loadBase() {
  const [lv, dict] = await Promise.all([fetch("/data/levels.json").then((r) => r.json()), fetch("/data/dict.json").then((r) => r.json()).catch(() => ({}))]);
  DATA.levels = lv; DATA.dict = dict;
}
async function ensureBooks(lv) {
  if (DATA.books[lv] || lv > 7) return DATA.books[lv] || [];
  try { DATA.books[lv] = await fetch(`/data/books/level-${lv}.json`).then((r) => (r.ok ? r.json() : [])); } catch { DATA.books[lv] = []; }
  return DATA.books[lv];
}
const bookOf = (id) => (DATA.books[lvOfBook(id)] || []).find((b) => b.id === id);

/* ---------- 로그인 상태 ---------- */
function stopSubs() { S.unsub.forEach((u) => u()); S.unsub = []; S.studentsUnsub?.(); S.studentsUnsub = null; }
onAuthStateChanged(auth, async (user) => {
  if (NOT_SET) return;
  stopSubs(); S.user = user; S.role = null; S.profile = null; S.books = {}; S.words = {};
  if (!DATA.levels.length) await loadBase();
  if (!user) { go("login"); return; }
  try {
    const t = await getDoc(doc(db, "teachers", user.uid));
    if (t.exists()) { S.role = "teacher"; S.profile = t.data(); }
    else {
      const p = await getDoc(doc(db, "users", user.uid));
      if (!p.exists() || p.data().role !== "student") { await signOut(auth); go("login", { loginErr: "등록되지 않은 계정이에요. 선생님께 아이디를 받아 주세요." }); return; }
      if (p.data().active === false) { await signOut(auth); go("login", { loginErr: "사용이 중지된 아이디예요. 선생님께 물어보세요." }); return; }
      S.role = "student"; S.profile = p.data();
      V.level = S.profile.level || 1; V.wbLevel = V.level;
    }
  } catch (e) { console.error(e); await signOut(auth); go("login", { loginErr: "계정 정보를 불러오지 못했어요. 잠시 후 다시 해 보세요." }); return; }
  const base = collection(db, "users", user.uid, "books"), wcol = collection(db, "users", user.uid, "words");
  S.unsub.push(onSnapshot(base, (snap) => { S.books = {}; snap.forEach((d) => (S.books[d.id] = d.data())); refresh(); }));
  S.unsub.push(onSnapshot(wcol, (snap) => { S.words = {}; snap.forEach((d) => { const x = d.data(); S.words[x.word] = x; }); refresh(); }));
  if (S.role === "teacher") { watchStudents(); go("students"); } else go("lib");
});

/* ---------- 기록 저장 ---------- */
async function saveBook(id, data) {
  S.books[id] = { ...(S.books[id] || {}), ...data };
  try { await setDoc(doc(db, "users", S.user.uid, "books", id), { ...S.books[id], updatedAt: serverTimestamp() }); } catch (e) { flash("저장하지 못했어요. 인터넷 연결을 확인해 주세요."); }
  queueStats();
}
async function saveWord(word, data) {
  const ref = doc(db, "users", S.user.uid, "words", wordKey(word));
  if (data) S.words[word] = data; else delete S.words[word];
  try { data ? await setDoc(ref, data) : await deleteDoc(ref); } catch (e) { flash("저장하지 못했어요. 인터넷 연결을 확인해 주세요."); }
  queueStats();
}
let statT;
function queueStats() {
  if (S.role !== "student") return;
  clearTimeout(statT);
  statT = setTimeout(() => {
    const bs = Object.entries(S.books), q = bs.map(([, b]) => b.quiz).filter(Boolean);
    const last = bs.sort((a, b) => (b[1].updatedAt?.seconds || 9e9) - (a[1].updatedAt?.seconds || 9e9))[0];
    const stats = { done: bs.filter(([, b]) => b.done).length, started: bs.length, words: Object.keys(S.words).length,
      quizAvg: q.length ? Math.round((q.reduce((s, x) => s + x.score / x.total, 0) / q.length) * 100) : null, quizCount: q.length,
      lastBook: last ? last[0] : null, lastBookTitle: last ? last[1].title || "" : "" };
    updateDoc(doc(db, "users", S.user.uid), { stats, lastActive: serverTimestamp() }).catch(() => {});
  }, 1500);
}

/* ---------- 화면 전환 ---------- */
function go(view, extra = {}) { stopRead(); Object.assign(V, extra, { view }); closeSheet(); render(); window.scrollTo(0, 0); }
function refresh() { if (["read", "quiz"].includes(V.view)) { $$(".w").forEach((el) => el.classList.toggle("saved", !!S.words[lookup(el.dataset.w, bookOf(V.book)).word])); return; } if (["lib", "vocab", "wb", "me"].includes(V.view)) render(); }
const NAV = {
  student: [["lib", "서재"], ["vocab", "내 단어장"], ["wb", "워크북"], ["me", "내 정보"]],
  teacher: [["students", "학생 관리"], ["lib", "서재"], ["wb", "워크북"], ["me", "내 정보"]],
};
function renderChrome() {
  const items = S.role ? NAV[S.role] : [];
  const cur = { read: "lib", quiz: "lib", student: "students" }[V.view] || V.view;
  $("#nav").innerHTML = items.map(([v, t]) => `<button data-v="${v}" aria-current="${v === cur}">${t}</button>`).join("");
  $$("#nav button").forEach((b) => (b.onclick = () => go(b.dataset.v)));
  $("#who").innerHTML = S.user && S.profile ? `<span></span><button id="logout">로그아웃</button>` : "";
  if (S.user && S.profile) { $("#who span").textContent = (S.role === "teacher" ? "선생님 · " : "") + (S.profile.name || ""); $("#logout").onclick = () => signOut(auth); }
}
async function render() {
  renderChrome();
  const views = { login: vLogin, lib: vLib, read: vRead, quiz: vQuiz, vocab: vVocab, wb: vWb, me: vMe, students: vStudents, student: vStudent };
  if (["lib", "wb"].includes(V.view)) await ensureBooks(V.view === "wb" ? V.wbLevel : V.level);
  if (V.view === "read" || V.view === "quiz") await ensureBooks(lvOfBook(V.book));
  $("#app").innerHTML = `<div class="wrap">${views[V.view]()}</div>`;
  BIND[V.view]?.();
}
const BIND = {};

/* ---------- 로그인 ---------- */
function vLogin() {
  const b = { id: "L1-000", title: "Read with me", motif: "book" };
  return `<div class="login"><div class="cov">${cover(b, "#e8484d", false)}</div><h2 style="text-align:center">반가워요!</h2>
  <form id="lf" class="card"><label for="lid">아이디</label><input id="lid" autocomplete="username" autocapitalize="off" spellcheck="false" placeholder="선생님께 받은 아이디">
  <label for="lpw">비밀번호</label><input id="lpw" type="password" autocomplete="current-password">
  <button class="btn acc" type="submit">들어가기</button><p class="msg ${V.loginErr ? "err" : ""}" id="lmsg">${esc(V.loginErr || "")}</p></form>
  <p class="note">선생님은 이메일 주소로 로그인해요. 비밀번호를 잊으면 선생님께 말씀드리세요.</p></div>`;
}
BIND.login = () => {
  $("#lf").onsubmit = async (e) => {
    e.preventDefault(); const id = $("#lid").value.trim(), pw = $("#lpw").value, m = $("#lmsg");
    if (!id || !pw) { m.textContent = "아이디와 비밀번호를 넣어 주세요."; m.className = "msg err"; return; }
    m.textContent = "확인하는 중…"; m.className = "msg";
    try { V.loginErr = ""; await signInWithEmailAndPassword(auth, emailOf(id), pw); }
    catch (err) { console.warn("login", err.code, err.message,); m.className = "msg err"; m.textContent = /invalid-credential|wrong-password|user-not-found|invalid-email/.test(err.code) ? "아이디 또는 비밀번호가 맞지 않아요." : /too-many-requests/.test(err.code) ? "너무 많이 시도했어요. 잠시 후 다시 해 보세요." : "로그인하지 못했어요. 인터넷 연결을 확인해 주세요."; }
  };
};

/* ---------- 서재 ---------- */
function prog(b) {
  const p = S.books[b.id];
  if (!p) return { pct: 0, txt: "", cls: "" };
  if (p.done) return { pct: 100, txt: "다 읽음" + (p.quiz ? ` · 퀴즈 ${p.quiz.score}/${p.quiz.total}` : ""), cls: "done" };
  return { pct: Math.round(((p.page || 0) + 1) / b.pages.length * 100), txt: `${(p.page || 0) + 1}/${b.pages.length}쪽`, cls: "" };
}
function vLib() {
  const l = levelOf(V.level), books = DATA.books[V.level] || [];
  let list = books;
  if (V.filter === "new") list = list.filter((b) => !S.books[b.id]);
  if (V.filter === "ing") list = list.filter((b) => S.books[b.id] && !S.books[b.id].done);
  if (V.filter === "done") list = list.filter((b) => S.books[b.id]?.done);
  if (V.q) list = list.filter((b) => b.title.toLowerCase().includes(V.q.toLowerCase()));
  const done = books.filter((b) => S.books[b.id]?.done).length;
  return `<div class="lvbar" role="tablist">${DATA.levels.map((x) => `<button role="tab" data-lv="${x.id}" aria-current="${x.id === V.level}" style="background:${x.color}">Lv.${x.id}<small>${esc(x.grade)}</small></button>`).join("")}</div>
  <section class="lvhead" style="background:${l.color}"><div><h3>${esc(l.name)}</h3><p style="margin:6px 0 0">${esc(l.skill)}</p><p style="margin:4px 0 0;opacity:.9">학습 초점: ${esc(l.focus)}</p></div>
   <div class="facts"><div>권장 학년<b>${esc(l.grade)}</b></div><div>GRL<b>${esc(l.grl)}</b></div><div>Lexile<b>${esc(l.lexile)}</b></div><div>AR<b>${esc(l.ar)}</b></div><div>단어 수<b>${esc(l.words)}</b></div>${books.length ? `<div>다 읽은 책<b>${done} / ${books.length}</b></div>` : ""}</div></section>
  ${books.length ? `<div class="tools"><input type="search" id="q" placeholder="책 제목 찾기" value="${esc(V.q)}"><select id="flt" aria-label="보기">${[["all", "모든 책"], ["new", "안 읽은 책"], ["ing", "읽는 중"], ["done", "다 읽은 책"]].map(([v, t]) => `<option value="${v}" ${V.filter === v ? "selected" : ""}>${t}</option>`).join("")}</select><span class="note">${list.length}권</span></div>
   <div class="grid" style="--c:${l.color}">${list.map((b) => { const p = prog(b); return `<button class="bk" data-open="${b.id}"><div class="cov">${cover(b, l.color)}</div><b>${esc(b.title)}</b>${p.pct ? `<div class="bar"><i style="width:${p.pct}%"></i></div>` : ""}<span class="st ${p.cls}">${esc(p.txt || (b.genre === "nonfiction" ? "논픽션" : ""))}</span></button>`; }).join("") || `<div class="empty">조건에 맞는 책이 없어요.</div>`}</div>`
  : `<div class="two" style="margin-top:18px"><div class="card"><h3 style="font-size:22px">이 단계에서 읽을 원서</h3><p class="note">이 레벨은 아래 원서를 직접 읽고, 워크북의 빈 북리포트로 정리해요.</p><ul class="recs">${l.recs.map((r) => `<li><em>${esc(r.title)}</em> <span class="note">${esc(r.author)}</span></li>`).join("")}</ul></div><div style="max-width:200px">${stack(l.color)}<button class="btn ghost" id="towb" style="margin-top:10px">이 레벨 워크북</button></div></div>`}
  ${books.length ? `<details style="margin-top:22px"><summary class="note">이 단계에서 함께 읽을 추천 원서</summary><ul class="recs">${l.recs.map((r) => `<li><em>${esc(r.title)}</em> <span class="note">${esc(r.author)}</span></li>`).join("")}</ul></details>` : ""}
  <p class="note" style="margin-top:14px">레벨 기준은 영어 원서 레벨 연계표를 따랐어요. 추천 원서의 레벨은 대략적인 참고값이에요.</p>`;
}
BIND.lib = () => {
  $$("[data-lv]").forEach((b) => (b.onclick = () => { V.level = +b.dataset.lv; V.q = ""; render(); }));
  $$("[data-open]").forEach((b) => (b.onclick = () => openBook(b.dataset.open)));
  const q = $("#q"); if (q) q.oninput = () => { V.q = q.value; const pos = q.selectionStart; render().then(() => { const n = $("#q"); n.focus(); n.setSelectionRange(pos, pos); }); };
  const f = $("#flt"); if (f) f.onchange = () => { V.filter = f.value; render(); };
  const t = $("#towb"); if (t) t.onclick = () => go("wb", { wbLevel: V.level });
};
function openBook(id) { const p = S.books[id]; go("read", { book: id, page: p && !p.done ? p.page || 0 : 0 }); }

/* ---------- 사전 ---------- */
function vocabMap(book) { if (!book) return {}; if (!book._v) book._v = Object.fromEntries(book.vocab.map((v) => [v.word.toLowerCase(), v.meaning_ko])); return book._v; }
function lookup(raw, book) {
  const w = raw.toLowerCase().replace(/^'+|'+$/g, ""), vm = vocabMap(book), D = DATA.dict;
  const tries = [w, w.replace(/'s$/, ""), w.replace(/s$/, ""), w.replace(/es$/, ""), w.replace(/ed$/, ""), w.replace(/d$/, ""), w.replace(/ing$/, ""), w.replace(/ing$/, "e"), w.replace(/ied$/, "y"), w.replace(/ies$/, "y")];
  for (const t of tries) if (vm[t]) return { word: t, mean: vm[t], g: true };
  for (const t of tries) if (D[t]) return { word: t, mean: D[t], g: false };
  const base = raw.replace(/'s$/, "");
  if (/^[A-Z]/.test(base) && base !== "I") return { word: base, mean: "이름 (사람·동물·장소)", g: false };
  return { word: w.replace(/'s$/, ""), mean: "", g: false };
}
function wordsHTML(text, book) {
  let pos = 0;
  return text.split(/([A-Za-z]+(?:'[A-Za-z]+)?)/).map((p, i) => { const at = pos; pos += p.length;
    if (i % 2 === 0) return esc(p);
    const r = lookup(p, book);
    return `<span class="w${r.g ? " g" : ""}${S.words[r.word] ? " saved" : ""}" tabindex="0" role="button" data-w="${esc(p)}" data-c="${at}">${esc(p)}</span>`; }).join("");
}
function pageHTML(text, book) {
  const sens = text.match(/[^.!?]+[.!?]+["”’]?\s*|[^.!?]+$/g) || [text];
  return sens.map((t, i) => `<span class="sen" data-s="${i}" data-t="${esc(t.trim())}">${wordsHTML(t, book)}</span>`).join("");
}

/* ---------- 읽기 ---------- */
function vRead() {
  const b = bookOf(V.book); if (!b) return `<div class="empty">책을 찾지 못했어요.</div>`;
  const l = levelOf(b.level), n = b.pages.length, last = V.page === n - 1, seen = S.books[b.id]?.page || 0, fs = b.level >= 6 ? Math.round(V.fs * 0.72) : b.level >= 4 ? Math.round(V.fs * 0.85) : V.fs;
  return `<div class="reader">
   <aside class="side"><div class="cov">${cover(b, l.color)}</div><div><span class="chip" style="--c:${l.color}">${esc(l.name)}</span><div class="sounds" style="margin-top:8px"><b>이 책의 초점</b><br>${esc(b.focus || "")}</div><p class="note hide-sm">점선 밑줄은 이 책의 핵심 단어, 초록색은 단어장에 담은 단어예요.</p><button class="btn ghost" id="back" style="margin-top:6px">서재로</button></div></aside>
   <section class="pagebox"><div class="pghead"><h2 style="font-size:22px" class="en">${esc(b.title)}</h2><div class="row note">글자 <button class="btn ghost sm" id="fsm" aria-label="글자 작게">가−</button><button class="btn ghost sm" id="fsp" aria-label="글자 크게">가+</button></div></div>
    <p class="text" style="--fs:${fs}px">${pageHTML(b.pages[V.page], b)}</p>
    <div><div class="pghead"><div class="dots">${b.pages.map((_, i) => `<i class="${i === V.page ? "on" : i <= seen || S.books[b.id]?.done ? "seen" : ""}"></i>`).join("")}</div><span class="note">${V.page + 1} / ${n} 쪽</span></div>
     <div class="pghead" style="margin-top:14px"><button class="btn ghost" id="prev" ${V.page ? "" : "disabled"}>← 이전</button><button class="btn ghost" id="readp">${SPK} 이 쪽 듣기</button>${last ? `<button class="btn acc" id="toquiz">다 읽었어요 · 퀴즈</button>` : `<button class="btn" id="next">다음 →</button>`}</div></div>
   </section></div>`;
}
BIND.read = () => {
  const b = bookOf(V.book); if (!b) return;
  $("#back").onclick = () => go("lib", { level: b.level });
  $("#prev").onclick = () => turn(-1);
  $("#next") && ($("#next").onclick = () => turn(1));
  $("#toquiz") && ($("#toquiz").onclick = () => { saveBook(b.id, { title: b.title, level: b.level, page: V.page, done: true }); go("quiz", { quiz: { ans: {}, checked: false } }); });
  $("#readp").onclick = readPage;
  $("#fsm").onclick = () => setFs(-4); $("#fsp").onclick = () => setFs(4);
  $$(".w").forEach((el) => { el.onclick = () => openWord(el.dataset.w); el.onkeydown = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openWord(el.dataset.w); } }; });
  if (!S.books[b.id]) saveBook(b.id, { title: b.title, level: b.level, page: 0, done: false });
};
function setFs(d) { V.fs = Math.max(20, Math.min(44, V.fs + d)); try { localStorage.setItem("reader-fs", V.fs); } catch {} render(); }
function turn(d) {
  const b = bookOf(V.book), np = V.page + d; if (np < 0 || np >= b.pages.length) return;
  stopRead(); V.page = np; closeSheet();
  const old = S.books[b.id] || {};
  if (!old.done && np > (old.page || 0)) saveBook(b.id, { title: b.title, level: b.level, page: np, done: false });
  render();
}
document.addEventListener("keydown", (e) => { if (V.view !== "read" || e.target.matches("input,textarea,select")) return; if (e.key === "ArrowRight") turn(1); if (e.key === "ArrowLeft") turn(-1); if (e.key === "Escape") closeSheet(); });

/* 듣기: 읽는 문장에 음영, 단어 위치를 알면 단어도 표시 */
const RD = { on: false, n: 0 };
function say(text) { stopRead(); try { const u = new SpeechSynthesisUtterance(text); u.lang = "en-US"; u.rate = 0.85; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch { flash("이 기기에서는 소리를 낼 수 없어요."); } }
function mark(i, ci) {
  $$(".sen.now,.w.now").forEach((e) => e.classList.remove("now"));
  if (i == null) return; const se = document.querySelector(`.pagebox .sen[data-s="${i}"]`); if (!se) return; se.classList.add("now");
  if (ci != null) { let hit = null; se.querySelectorAll(".w").forEach((w) => { if (+w.dataset.c <= ci) hit = w; }); hit?.classList.add("now"); }
}
function readBtn() { const b = $("#readp"); if (b) b.innerHTML = RD.on ? "■ 멈추기" : SPK + " 이 쪽 듣기"; }
function endRead() { RD.on = false; mark(null); readBtn(); }
function stopRead() { if (!RD.on) return; RD.n++; try { speechSynthesis.cancel(); } catch {} endRead(); }
function readPage() {
  if (RD.on) { stopRead(); return; }
  if (!("speechSynthesis" in window)) { flash("이 브라우저는 읽어 주기를 지원하지 않아요."); return; }
  const sens = $$(".pagebox .sen").map((e) => e.dataset.t); if (!sens.length) return;
  const n = ++RD.n; RD.on = true; readBtn(); speechSynthesis.cancel();
  sens.forEach((t, i) => { const u = new SpeechSynthesisUtterance(t); u.lang = "en-US"; u.rate = 0.85;
    u.onstart = () => RD.n === n && mark(i);
    u.onboundary = (e) => { if (RD.n === n && e.name !== "sentence") mark(i, e.charIndex); };
    u.onend = () => { if (RD.n === n && i === sens.length - 1) endRead(); };
    u.onerror = () => RD.n === n && endRead();
    speechSynthesis.speak(u); });
}

/* 단어 카드 */
function openWord(raw) {
  const b = bookOf(V.book), r = lookup(raw, b), saved = S.words[r.word], sh = $("#sheet");
  sh.hidden = false;
  sh.innerHTML = `<button class="x" aria-label="닫기">×</button><div class="row"><span class="wd"></span><button class="btn ghost sm" id="say">${SPK} 발음</button></div>
   ${r.mean ? `<div class="mn"></div>` : `<p class="note" style="margin:8px 0">사전에 없는 단어예요. 뜻을 직접 적어서 담을 수 있어요.</p><input id="own" placeholder="뜻 적기" maxlength="40">`}
   <div class="row">${saved ? `<span class="note" style="color:var(--ok)">단어장에 있어요</span><button class="btn ghost sm" id="del">빼기</button>` : `<button class="btn acc" id="add">단어장에 담기</button>`}</div>`;
  sh.querySelector(".wd").textContent = r.word;
  if (r.mean) sh.querySelector(".mn").textContent = r.mean;
  sh.querySelector(".x").onclick = closeSheet;
  $("#say").onclick = () => say(r.word); say(r.word);
  const add = $("#add"); if (add) add.onclick = async () => { const m = r.mean || ($("#own")?.value || "").trim(); if (!m) { $("#own").focus(); return; }
    await saveWord(r.word, { word: r.word, meaning: m, bookId: b.id, bookTitle: b.title, sentence: b.pages[V.page].slice(0, 300), at: Date.now() }); refresh(); openWord(raw); };
  const del = $("#del"); if (del) del.onclick = async () => { await saveWord(r.word, null); refresh(); openWord(raw); };
}
function closeSheet() { const sh = $("#sheet"); sh.hidden = true; sh.innerHTML = ""; }

/* ---------- 퀴즈 ---------- */
function vQuiz() {
  const b = bookOf(V.book), Q = V.quiz, prev = S.books[b.id]?.quiz, sc = b.quiz.filter((q, i) => Q.ans[i] === q.answer).length;
  const nc = b.quiz.filter((q) => q.type === "comprehension").length;
  return `<div class="pghead" style="margin-bottom:16px"><div><h2>${esc(b.title)} 퀴즈</h2><p class="note">내용 이해 ${nc}문제 · 어휘 ${b.quiz.length - nc}문제${prev ? ` · 지난 점수 ${prev.score}/${prev.total}` : ""}</p></div>${Q.checked ? `<div class="score">${sc} / ${b.quiz.length}</div>` : ""}</div>
  <div class="quiz">${b.quiz.map((q, i) => `<div class="q"><span class="note">${i + 1}. ${q.type === "comprehension" ? "내용 이해" : "어휘"}</span><p>${esc(q.question)}</p><div class="opts">${q.options.map((o, j) => { let c = ""; if (Q.checked) { if (j === q.answer) c = "right"; else if (Q.ans[i] === j) c = "wrong"; } else if (Q.ans[i] === j) c = "pick"; return `<button class="${c}" data-q="${i}" data-o="${j}" ${Q.checked ? "disabled" : ""}>${esc(o)}</button>`; }).join("")}</div></div>`).join("")}
  <div class="row">${Q.checked ? `<button class="btn" id="again">다시 풀기</button><button class="btn ghost" id="reread">책 다시 읽기</button><button class="btn ghost" id="tolib">서재로</button>` : `<button class="btn acc" id="check" ${Object.keys(Q.ans).length < b.quiz.length ? "disabled" : ""}>채점하기</button><span class="note">${Object.keys(Q.ans).length} / ${b.quiz.length} 문제 답함</span>`}</div></div>`;
}
BIND.quiz = () => {
  const b = bookOf(V.book), Q = V.quiz;
  $$("[data-q]").forEach((el) => (el.onclick = () => { Q.ans[+el.dataset.q] = +el.dataset.o; const y = scrollY; render().then(() => scrollTo(0, y)); }));
  $("#check") && ($("#check").onclick = () => { Q.checked = true; const sc = b.quiz.filter((q, i) => Q.ans[i] === q.answer).length; saveBook(b.id, { title: b.title, level: b.level, done: true, page: b.pages.length - 1, quiz: { score: sc, total: b.quiz.length, at: Date.now() } }); render(); scrollTo(0, 0); });
  $("#again") && ($("#again").onclick = () => go("quiz", { quiz: { ans: {}, checked: false } }));
  $("#reread") && ($("#reread").onclick = () => go("read", { page: 0 }));
  $("#tolib") && ($("#tolib").onclick = () => go("lib", { level: b.level }));
};

/* ---------- 단어장 ---------- */
function vVocab() {
  let ws = Object.values(S.words).sort((a, b) => (b.at || 0) - (a.at || 0));
  const books = [...new Map(ws.map((w) => [w.bookId, w.bookTitle])).entries()];
  if (V.vfilter !== "all") ws = ws.filter((w) => w.bookId === V.vfilter);
  return `<h2>내 단어장</h2><p class="lead">책에서 담은 단어 ${Object.keys(S.words).length}개. 뜻 가리기를 켜고 스스로 떠올린 다음 카드를 눌러 확인해요.</p>
  <div class="tools"><select id="vf" aria-label="책"><option value="all">모든 책</option>${books.map(([id, t]) => `<option value="${esc(id)}" ${V.vfilter === id ? "selected" : ""}>${esc(t)}</option>`).join("")}</select><button class="btn ${V.vhide ? "" : "ghost"}" id="vh">뜻 가리기 ${V.vhide ? "켜짐" : "꺼짐"}</button></div>
  ${ws.length ? `<div class="vgrid">${ws.map((w) => `<div class="vc ${V.vhide ? "hide" : ""}"><b>${esc(w.word)}</b><span class="mn">${esc(w.meaning)}</span><span class="from">${esc(w.bookTitle || "")}</span><div class="row"><button class="btn ghost sm" data-say="${esc(w.word)}" aria-label="${esc(w.word)} 발음">${SPK}</button><button class="btn ghost sm" data-rm="${esc(w.word)}">빼기</button></div></div>`).join("")}</div>`
   : `<div class="empty">아직 담은 단어가 없어요.<br>책을 읽다가 모르는 단어를 눌러 <b>단어장에 담기</b>를 해 보세요.</div>`}`;
}
BIND.vocab = () => {
  $("#vf").onchange = (e) => { V.vfilter = e.target.value; render(); };
  $("#vh").onclick = () => { V.vhide = !V.vhide; render(); };
  $$(".vc").forEach((el) => (el.onclick = (e) => { if (!e.target.closest("button")) el.classList.toggle("hide"); }));
  $$("[data-say]").forEach((el) => (el.onclick = () => say(el.dataset.say)));
  $$("[data-rm]").forEach((el) => (el.onclick = () => saveWord(el.dataset.rm, null).then(render)));
};

/* ---------- 워크북 ---------- */
function vWb() {
  const l = levelOf(V.wbLevel), books = DATA.books[V.wbLevel] || [];
  const sel = books.filter((b) => V.wbSel.has(b.id));
  return `<h2>북리포트 워크북</h2><p class="lead">앞장에 이 레벨의 도서 목록이 들어가고, 고른 책마다 어휘 · 내용 이해 · 요약 · 생각 쓰기 장이 붙어요. 추천 원서용 빈 북리포트도 함께 들어가요.</p>
  <div class="tools"><label for="wl">레벨</label><select id="wl">${DATA.levels.map((x) => `<option value="${x.id}" ${x.id === V.wbLevel ? "selected" : ""}>${esc(x.name)}</option>`).join("")}</select>
   <button class="btn acc" id="pr">인쇄하기 (A4)</button><span class="note">인쇄 창에서 "PDF로 저장"을 고르면 파일로도 받을 수 있어요.</span></div>
  ${books.length ? `<div class="row" style="margin-bottom:8px"><b>북리포트를 넣을 책</b><span class="note">${sel.length}권 선택</span><button class="btn ghost sm" id="sdone">다 읽은 책 고르기</button><button class="btn ghost sm" id="snone">모두 해제</button></div>
   <div class="pick">${books.map((b) => `<label><input type="checkbox" data-pick="${b.id}" ${V.wbSel.has(b.id) ? "checked" : ""}> <span class="en">${esc(b.title)}</span>${S.books[b.id]?.done ? ' <span class="note">✓</span>' : ""}</label>`).join("")}</div>` : ""}
  <h3 style="font-size:20px;margin:20px 0 8px">미리보기</h3><div class="preview">${workbookHTML(l, books, sel, esc)}</div>`;
}
BIND.wb = () => {
  $("#wl").onchange = (e) => { V.wbLevel = +e.target.value; V.wbSel = new Set(); render(); };
  $$("[data-pick]").forEach((c) => (c.onchange = () => { c.checked ? V.wbSel.add(c.dataset.pick) : V.wbSel.delete(c.dataset.pick); render(); }));
  $("#sdone") && ($("#sdone").onclick = () => { (DATA.books[V.wbLevel] || []).forEach((b) => S.books[b.id]?.done && V.wbSel.add(b.id)); render(); });
  $("#snone") && ($("#snone").onclick = () => { V.wbSel = new Set(); render(); });
  $("#pr").onclick = () => { const l = levelOf(V.wbLevel), books = DATA.books[V.wbLevel] || []; $("#print").innerHTML = workbookHTML(l, books, books.filter((b) => V.wbSel.has(b.id)), esc); window.print(); };
};

/* ---------- 내 정보 ---------- */
function vMe() {
  const st = S.profile?.stats || {};
  return `<h2>내 정보</h2>
  ${S.role === "student" ? `<div class="stats"><div>다 읽은 책<b>${Object.values(S.books).filter((b) => b.done).length}</b></div><div>읽는 중<b>${Object.values(S.books).filter((b) => !b.done).length}</b></div><div>단어장<b>${Object.keys(S.words).length}</b></div><div>내 레벨<b>Lv.${S.profile.level || 1}</b></div></div>
   <p class="note">아이디: ${esc(S.profile.loginId || "")}${S.profile.className ? " · " + esc(S.profile.className) : ""}</p>` : `<p class="note">${esc(S.user?.email || "")}</p>`}
  <form id="pwf" class="card form" style="max-width:420px;margin-top:16px"><b>비밀번호 바꾸기</b><label for="p0">지금 비밀번호</label><input id="p0" type="password" autocomplete="current-password"><label for="p1">새 비밀번호 (6자 이상)</label><input id="p1" type="password" autocomplete="new-password"><button class="btn" type="submit">바꾸기</button><p class="msg" id="pmsg"></p></form>`;
}
BIND.me = () => {
  $("#pwf").onsubmit = async (e) => {
    e.preventDefault(); const m = $("#pmsg"), p0 = $("#p0").value, p1 = $("#p1").value;
    if (p1.length < 6) { m.textContent = "새 비밀번호는 6자 이상이어야 해요."; return; }
    try { await reauthenticateWithCredential(S.user, EmailAuthProvider.credential(S.user.email, p0)); await updatePassword(S.user, p1); m.textContent = "비밀번호를 바꿨어요."; $("#p0").value = $("#p1").value = ""; }
    catch (err) { m.textContent = /invalid-credential|wrong-password/.test(err.code) ? "지금 비밀번호가 맞지 않아요." : "바꾸지 못했어요. 다시 해 보세요."; }
  };
};

/* ---------- 선생님: 학생 관리 ---------- */
function watchStudents() {
  S.studentsUnsub = onSnapshot(query(collection(db, "users"), where("teacherId", "==", S.user.uid)), (snap) => {
    S.students = snap.docs.map((d) => ({ uid: d.id, ...d.data() })).sort((a, b) => (a.className || "").localeCompare(b.className || "") || (a.name || "").localeCompare(b.name || ""));
    if (V.view === "students") updateStudentList();
  });
}
function studentList() {
  const ss = S.students, act = ss.filter((s) => s.active !== false);
  const avg = (k) => { const v = act.map((s) => s.stats?.[k]).filter((x) => x != null); return v.length ? Math.round(v.reduce((a, b) => a + b, 0) / v.length) : "—"; };
  return `<div class="stats"><div>학생<b>${act.length}</b></div><div>평균 다 읽은 책<b>${avg("done")}</b></div><div>평균 단어장<b>${avg("words")}</b></div><div>평균 퀴즈 정답률<b>${avg("quizAvg")}${avg("quizAvg") === "—" ? "" : "%"}</b></div></div>
  <div class="card scroll"><table class="t"><thead><tr><th>이름</th><th>아이디</th><th>반</th><th>레벨</th><th>다 읽음</th><th>단어</th><th>퀴즈</th><th>최근 접속</th><th></th></tr></thead><tbody>
   ${ss.map((s) => `<tr style="${s.active === false ? "opacity:.5" : ""}"><td>${esc(s.name)}</td><td>${esc(s.loginId)}</td><td>${esc(s.className || "")}</td><td>${s.level || 1}</td><td>${s.stats?.done ?? 0}</td><td>${s.stats?.words ?? 0}</td><td>${s.stats?.quizAvg != null ? s.stats.quizAvg + "%" : "—"}</td><td>${dateText(s.lastActive)}</td><td><button class="btn ghost sm" data-sid="${s.uid}">자세히</button></td></tr>`).join("") || `<tr><td colspan="9" class="note">아직 학생이 없어요. 오른쪽에서 학생 아이디를 만들어 주세요.</td></tr>`}</tbody></table></div></div>`;
}
function updateStudentList() { const el = $("#slist"); if (!el) return; el.innerHTML = studentList(); $$("[data-sid]").forEach((b) => (b.onclick = () => go("student", { sid: b.dataset.sid, detail: null }))); }
function vStudents() {
  return `<h2>학생 관리</h2><div class="two"><div id="slist">${studentList()}</div>
  <div class="card"><form id="nf" class="form"><b>학생 아이디 만들기</b><label for="nn">이름</label><input id="nn" maxlength="20" placeholder="김민지">
   <label for="ni">아이디 (영문 소문자·숫자 3–20자)</label><input id="ni" maxlength="20" autocapitalize="off" spellcheck="false" placeholder="minji01">
   <label for="np">처음 비밀번호 (6자 이상)</label><input id="np" maxlength="40" placeholder="학생에게 알려 줄 비밀번호">
   <div class="row"><div style="flex:1"><label for="nc">반</label><input id="nc" maxlength="20" placeholder="3학년 2반" style="width:100%"></div><div><label for="nl">시작 레벨</label><select id="nl" style="width:100%">${DATA.levels.map((l) => `<option value="${l.id}">Lv.${l.id}</option>`).join("")}</select></div></div>
   <button class="btn acc" type="submit">만들기</button><p class="msg" id="nmsg"></p></form>
   <details style="margin-top:12px"><summary class="note">여러 명 한꺼번에 만들기</summary><p class="note">한 줄에 한 명씩: 이름, 아이디, 비밀번호, 반, 레벨</p><textarea id="bulk" placeholder="김민지, minji01, apple123, 3-2, 1&#10;이서준, seojun02, banana45, 3-2, 2"></textarea><button class="btn" id="bulkgo" style="margin-top:8px">모두 만들기</button><p class="msg" id="bmsg"></p></details></div></div>`;
}
async function createStudent({ name, loginId, password, className, level }) {
  loginId = loginId.trim().toLowerCase();
  if (!name.trim()) throw new Error("이름을 적어 주세요.");
  if (!/^[a-z0-9][a-z0-9._-]{2,19}$/.test(loginId)) throw new Error("아이디는 영문 소문자·숫자 3–20자로 적어 주세요.");
  if ((password || "").length < 6) throw new Error("비밀번호는 6자 이상이어야 해요.");
  const ca = getCreatorAuth();
  let cred;
  try { cred = await createUserWithEmailAndPassword(ca, emailOf(loginId), password); }
  catch (e) { throw new Error(e.code === "auth/email-already-in-use" ? `'${loginId}'는 이미 있는 아이디예요.` : e.code === "auth/weak-password" ? "비밀번호가 너무 쉬워요." : "아이디를 만들지 못했어요."); }
  await setDoc(doc(db, "users", cred.user.uid), { role: "student", name: name.trim(), loginId, className: (className || "").trim(), level: Math.min(10, Math.max(1, +level || 1)), teacherId: S.user.uid, active: true, createdAt: serverTimestamp(), stats: { done: 0, started: 0, words: 0, quizAvg: null, quizCount: 0 } });
  await signOut(ca);
}
BIND.students = () => {
  updateStudentList();
  $("#nf").onsubmit = async (e) => {
    e.preventDefault(); const m = $("#nmsg"); m.className = "msg"; m.textContent = "만드는 중…";
    const data = { name: $("#nn").value, loginId: $("#ni").value, password: $("#np").value, className: $("#nc").value, level: $("#nl").value };
    try { await createStudent(data); m.textContent = `만들었어요. 아이디 ${data.loginId.trim().toLowerCase()} / 비밀번호를 학생에게 알려 주세요.`; ["#nn", "#ni", "#np"].forEach((s) => ($(s).value = "")); }
    catch (err) { m.className = "msg err"; m.textContent = err.message; }
  };
  $("#bulkgo").onclick = async () => {
    const lines = $("#bulk").value.split("\n").map((l) => l.split(/[,\t]/).map((x) => x.trim())).filter((x) => x[0]);
    const m = $("#bmsg"); let ok = 0; const bad = [];
    for (const [name, loginId = "", password = "", className = "", level = "1"] of lines) {
      m.textContent = `${ok + bad.length + 1} / ${lines.length} 만드는 중…`;
      try { await createStudent({ name, loginId, password, className, level }); ok++; } catch (err) { bad.push(`${name}: ${err.message}`); }
    }
    m.innerHTML = `${ok}명을 만들었어요.` + (bad.length ? `<br><span class="err">${bad.map(esc).join("<br>")}</span>` : "");
  };
};
function vStudent() {
  const s = S.students.find((x) => x.uid === V.sid); if (!s) return `<div class="empty">학생을 찾지 못했어요.</div>`;
  const d = V.detail;
  return `<button class="btn ghost sm" id="sback">← 학생 목록</button><h2 style="margin-top:12px">${esc(s.name)} <span class="note">${esc(s.loginId)} · ${esc(s.className || "")}</span></h2>
  <div class="stats"><div>다 읽은 책<b>${s.stats?.done ?? 0}</b></div><div>읽는 중<b>${Math.max(0, (s.stats?.started ?? 0) - (s.stats?.done ?? 0))}</b></div><div>단어장<b>${s.stats?.words ?? 0}</b></div><div>퀴즈 정답률<b>${s.stats?.quizAvg != null ? s.stats.quizAvg + "%" : "—"}</b></div></div>
  <form id="ef" class="card row" style="margin-bottom:16px"><label for="el">레벨</label><select id="el">${DATA.levels.map((l) => `<option value="${l.id}" ${l.id === (s.level || 1) ? "selected" : ""}>Lv.${l.id}</option>`).join("")}</select><label for="ec">반</label><input id="ec" value="${esc(s.className || "")}" maxlength="20"><button class="btn sm" type="submit">저장</button>
   <button class="btn ghost sm" type="button" id="act">${s.active === false ? "다시 사용하기" : "사용 중지"}</button><span class="msg" id="emsg"></span></form>
  ${!d ? `<p class="msg">기록 불러오는 중…</p>` : `<div class="two"><div class="card scroll"><b>읽은 책</b><table class="t"><thead><tr><th>책</th><th>레벨</th><th>진도</th><th>퀴즈</th></tr></thead><tbody>${d.books.map((b) => `<tr><td class="en">${esc(b.title || b.id)}</td><td>${b.level || lvOfBook(b.id)}</td><td>${b.done ? "다 읽음" : `${(b.page || 0) + 1}쪽까지`}</td><td>${b.quiz ? `${b.quiz.score}/${b.quiz.total}` : "—"}</td></tr>`).join("") || `<tr><td colspan="4" class="note">아직 읽은 책이 없어요.</td></tr>`}</tbody></table></div>
   <div class="card"><b>단어장 (${d.words.length})</b><p class="en" style="line-height:1.9">${d.words.map((w) => `${esc(w.word)} <span class="note">${esc(w.meaning)}</span>`).join(" · ") || '<span class="note">없음</span>'}</p></div></div>`}
  <p class="note" style="margin-top:14px">학생이 비밀번호를 잊으면 관리자 도구로 바꿀 수 있어요: npm run reset-password -- ${esc(s.loginId)} 새비밀번호</p>`;
}
BIND.student = () => {
  const s = S.students.find((x) => x.uid === V.sid);
  $("#sback").onclick = () => go("students");
  if (!s) return;
  if (!V.detail) Promise.all([getDocs(collection(db, "users", s.uid, "books")), getDocs(collection(db, "users", s.uid, "words"))])
    .then(([b, w]) => { V.detail = { books: b.docs.map((d) => ({ id: d.id, ...d.data() })).sort((x, y) => (y.updatedAt?.seconds || 0) - (x.updatedAt?.seconds || 0)), words: w.docs.map((d) => d.data()) }; if (V.view === "student") render(); })
    .catch(() => { V.detail = { books: [], words: [] }; flash("기록을 불러오지 못했어요."); render(); });
  $("#ef").onsubmit = async (e) => { e.preventDefault(); try { await updateDoc(doc(db, "users", s.uid), { level: +$("#el").value, className: $("#ec").value.trim() }); $("#emsg").textContent = "저장했어요."; } catch { $("#emsg").textContent = "저장하지 못했어요."; } };
  $("#act").onclick = async () => { try { await updateDoc(doc(db, "users", s.uid), { active: s.active === false }); s.active = s.active === false; render(); } catch { $("#emsg").textContent = "바꾸지 못했어요."; } };
};

if (NOT_SET) document.getElementById("app").innerHTML = '<div class="wrap"><div class="empty">src/firebase-config.js에 Firebase 설정값을 넣어 주세요. (README의 2단계)</div></div>';
else loadBase().catch(() => { $("#app").innerHTML = '<div class="wrap"><div class="empty">책 목록을 불러오지 못했어요. 새로고침해 주세요.</div></div>'; });
