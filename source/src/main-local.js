import "./style.css";
import { cover, stack } from "./covers.js";
import { workbookHTML, reportPage, answerPage, answerParts } from "./workbook.js";

/* 로그인 없는 버전: 학생 기록은 이 기기(브라우저)에만 저장된다.
   학생은 이름 + 숫자 4자리로 자기 프로필을 고른다. 선생님은 이 기기의 모든 학생 기록을 볼 수 있다. */
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } },
  del(k) { try { localStorage.removeItem(k); } catch {} },
};
const PKEY = "er-profiles", TKEY = "er-teacher-pin";
const profiles = () => store.get(PKEY, []);
const saveProfiles = (list) => store.set(PKEY, list);
const recKey = (id) => "er-rec-" + id;
const curGet = () => { try { return sessionStorage.getItem("er-cur"); } catch { return null; } };
const curSet = (id) => { try { id ? sessionStorage.setItem("er-cur", id) : sessionStorage.removeItem("er-cur"); } catch {} };

/* ---------- 도우미 ---------- */
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const SPK = '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>';
const lvOfBook = (id) => +String(id).match(/^L(\d+)-/)?.[1] || 1;
const wordKey = (w) => w.toLowerCase().replace(/[^a-z0-9]/g, "_").slice(0, 60);
const dateText = (ts) => { const d = ts ? new Date(ts) : null; return d ? `${d.getMonth() + 1}/${d.getDate()} ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}` : "—"; };
let fT; function flash(t) { document.querySelectorAll(".sheet.toast").forEach((x) => x.remove()); const n = document.createElement("div"); n.className = "sheet toast noprint"; n.setAttribute("role", "status"); n.textContent = t; document.body.append(n); clearTimeout(fT); fT = setTimeout(() => n.remove(), 2800); }

/* ---------- 데이터 ---------- */
const DATA = { levels: [], books: {}, dict: {}, index: [] };
const TOPICS = [
  ["School & Friends", "학교와 친구", "#2f7de1"], ["Everyday Life", "일상생활", "#6b7a8f"], ["Seasons & Weather", "계절과 날씨", "#1aa0b8"],
  ["Cooking & Food", "요리와 음식", "#e07b1f"], ["Fun Adventures", "신나는 모험", "#d94f8a"], ["Health & Body", "건강과 몸", "#2a9d6a"],
  ["Animals", "동물", "#a0702a"], ["Classic Tales", "명작과 우화", "#8250c8"], ["Biography", "인물 이야기", "#b5473a"],
  ["World & Culture", "세계와 문화", "#3a64b5"], ["Family and Me", "가족과 나", "#e0565b"], ["Machines & Tools", "기계와 도구", "#566070"],
];
const topicInfo = (t) => TOPICS.find((x) => x[0] === t) || [t || "", "", "#888"];
const STEPS = [["eye", "눈으로 읽기"], ["word", "단어 매칭"], ["quiz", "퀴즈 풀기"], ["aloud", "따라 읽기"], ["report", "북리포트"]];
const S = { role: null, profile: null, books: {}, words: {} };
const V = { view: "lib", by: "level", topic: "all", tlevel: "all", speed: 1, auto: true, al: 0, level: 1, book: null, page: 0, quiz: null, filter: "all", q: "", vfilter: "all", vhide: false, wbLevel: 1, wbSel: new Set(), wbKey: false, fs: 30, sid: null, detail: null, wm: null, rep: null, repAns: false, intro: null };
try { V.fs = +localStorage.getItem("reader-fs") || 30; V.speed = +(localStorage.getItem("reader-speed") ?? 1); } catch {}
const levelOf = (id) => DATA.levels.find((l) => l.id === id);
async function loadBase() {
  const [lv, dict, idx] = await Promise.all([fetch("data/levels.json").then((r) => r.json()), fetch("data/dict.json").then((r) => r.json()).catch(() => ({})), fetch("data/books/index.json").then((r) => (r.ok ? r.json() : [])).catch(() => [])]);
  DATA.levels = lv; DATA.dict = dict; DATA.index = idx;
}
async function ensureBooks(lv) {
  if (DATA.books[lv] || lv > 7) return DATA.books[lv] || [];
  try { DATA.books[lv] = await fetch(`data/books/level-${lv}.json`).then((r) => (r.ok ? r.json() : [])); } catch { DATA.books[lv] = []; }
  return DATA.books[lv];
}
const bookOf = (id) => (DATA.books[lvOfBook(id)] || []).find((b) => b.id === id);

/* ---------- 프로필 ---------- */
function statsOf(rec) {
  const bs = Object.values(rec.books || {}), q = bs.map((b) => b.quiz).filter(Boolean);
  const last = Object.entries(rec.books || {}).sort((a, b) => (b[1].updatedAt || 0) - (a[1].updatedAt || 0))[0];
  return { done: bs.filter((b) => b.done).length, started: bs.length, words: Object.keys(rec.words || {}).length,
    quizAvg: q.length ? Math.round((q.reduce((s, x) => s + x.score / x.total, 0) / q.length) * 100) : null,
    lastActive: last ? last[1].updatedAt : null, lastTitle: last ? last[1].title : "" };
}
function enter(p) {
  curSet(p.id); S.role = "student"; S.profile = p;
  const rec = store.get(recKey(p.id), {}); S.books = rec.books || {}; S.words = rec.words || {};
  V.level = p.level || 1; V.wbLevel = V.level; go("lib");
}
function logout() { curSet(null); S.role = null; S.profile = null; S.books = {}; S.words = {}; go("login"); }
function persist() { if (S.role !== "student") return; if (!store.set(recKey(S.profile.id), { books: S.books, words: S.words })) flash("이 브라우저에 저장하지 못했어요. 시크릿 창이면 일반 창에서 열어 주세요."); }
async function start() {
  await loadBase();
  const p = profiles().find((x) => x.id === curGet());
  if (p) enter(p); else go("login");
}

/* ---------- 기록 저장 ---------- */
async function saveBook(id, data) { S.books[id] = { ...(S.books[id] || {}), ...data, updatedAt: Date.now() }; persist(); }
async function saveWord(word, data) { if (data) S.words[word] = data; else delete S.words[word]; persist(); }

/* ---------- 화면 전환 ---------- */
function go(view, extra = {}) { stopRead(); stopEye(); stopAloud(); V.intro = null; Object.assign(V, extra, { view }); closeSheet(); render(); window.scrollTo(0, 0); }
function refresh() { if (["read", "quiz", "aloud"].includes(V.view)) { $$(".w").forEach((el) => el.classList.toggle("saved", !!S.words[lookup(el.dataset.w, bookOf(V.book)).word])); return; } if (["lib", "vocab", "wb", "me"].includes(V.view)) render(); }
const NAV = {
  student: [["lib", "서재"], ["vocab", "내 단어장"], ["wb", "워크북"], ["me", "내 정보"]],
  teacher: [["students", "이 기기의 학생"], ["lib", "서재"], ["wb", "워크북"]],
};
function renderChrome() {
  const items = S.role ? NAV[S.role] : [];
  const cur = { book: "lib", read: "lib", word: "lib", quiz: "lib", aloud: "lib", report: "lib", student: "students", tlogin: "" }[V.view] || V.view;
  $("#nav").innerHTML = items.map(([v, t]) => `<button data-v="${v}" aria-current="${v === cur}">${t}</button>`).join("");
  $$("#nav button").forEach((b) => (b.onclick = () => go(b.dataset.v)));
  $("#who").innerHTML = S.role ? `<span></span><button id="logout">${S.role === "teacher" ? "선생님 보기 끝내기" : "다른 사람으로 바꾸기"}</button>` : "";
  if (S.role) { $("#who span").textContent = S.role === "teacher" ? "선생님" : S.profile.name; $("#logout").onclick = logout; }
}
async function render() {
  renderChrome();
  const views = { tlogin: vTlogin, login: vLogin, lib: vLib, book: vBook, read: vRead, word: vWord, quiz: vQuiz, aloud: vAloud, report: vReport, vocab: vVocab, wb: vWb, me: vMe, students: vStudents, student: vStudent };
  if (V.view === "wb") await ensureBooks(V.wbLevel);
  if (V.view === "lib" && V.by === "level") await ensureBooks(V.level);
  if (["book", "read", "word", "quiz", "aloud", "report"].includes(V.view)) await ensureBooks(lvOfBook(V.book));
  $("#app").innerHTML = `<div class="wrap">${views[V.view]()}</div>`;
  BIND[V.view]?.();
  $$("[data-go]").forEach((el) => (el.onclick = () => goStep(el.dataset.go)));
  if (V.intro) showIntro(V.intro);
}
const BIND = {};


/* ---------- 들어가기: 이 기기의 프로필 고르기 ---------- */
function vLogin() {
  const ps = profiles(), b = { id: "L1-000", title: "Read with me", motif: "book" };
  const pick = ps.find((x) => x.id === V.pick);
  return `<div class="login"><div class="cov" style="max-width:180px;margin:0 auto">${cover(b, "#e8484d", false)}</div><h2 style="text-align:center">반가워요!</h2>
  ${pick ? `<form id="pf" class="card form"><b>${esc(pick.name)}</b><label for="pin">내 숫자 4자리</label><input id="pin" inputmode="numeric" maxlength="4" autocomplete="off" pattern="[0-9]*"><button class="btn acc" type="submit">들어가기</button><button class="btn ghost" type="button" id="pback">다른 이름 고르기</button><p class="msg err" id="pmsg"></p></form>`
  : `${ps.length ? `<div class="card"><b>이름을 골라요</b><div class="pnames">${ps.map((p) => `<button class="btn ghost" data-pick="${p.id}"></button>`).join("")}</div></div>` : ""}
  <details class="card" ${ps.length ? "" : "open"}><summary><b>처음이에요 · 내 이름 만들기</b></summary><form id="nf" class="form"><label for="nn">이름</label><input id="nn" maxlength="20" placeholder="김민지">
   <label for="np">숫자 4자리 (내 비밀번호)</label><input id="np" inputmode="numeric" maxlength="4" pattern="[0-9]*" autocomplete="off">
   <label for="nl">시작 레벨</label><select id="nl">${DATA.levels.map((l) => `<option value="${l.id}">${esc(l.name)}</option>`).join("")}</select>
   <button class="btn acc" type="submit">만들고 들어가기</button><p class="msg err" id="nmsg"></p></form></details>`}
  <p class="note">기록은 이 기기의 이 브라우저에만 저장돼요. 다른 기기에서는 이어지지 않으니 늘 같은 기기에서 읽어 주세요. 숫자 4자리는 형제나 친구와 기기를 같이 쓸 때 내 기록을 구분하는 용도예요.</p>
  <p style="text-align:center"><button class="btn ghost sm" id="tgo">선생님 보기</button></p></div>`;
}
BIND.login = () => {
  $$("[data-pick]").forEach((b) => { b.textContent = profiles().find((p) => p.id === b.dataset.pick)?.name || ""; b.onclick = () => { V.pick = b.dataset.pick; render().then(() => $("#pin")?.focus()); }; });
  const pf = $("#pf");
  if (pf) {
    $("#pback").onclick = () => { V.pick = null; render(); };
    pf.onsubmit = (e) => { e.preventDefault(); const p = profiles().find((x) => x.id === V.pick);
      if (p && $("#pin").value === p.pin) { V.pick = null; enter(p); } else { $("#pmsg").textContent = "숫자가 맞지 않아요."; $("#pin").value = ""; } };
  }
  const nf = $("#nf");
  if (nf) nf.onsubmit = (e) => {
    e.preventDefault(); const name = $("#nn").value.trim(), pin = $("#np").value.trim(), m = $("#nmsg");
    if (!name) { m.textContent = "이름을 적어 주세요."; return; }
    if (!/^\d{4}$/.test(pin)) { m.textContent = "숫자 4자리를 적어 주세요."; return; }
    const ps = profiles();
    if (ps.some((p) => p.name === name)) { m.textContent = "이 기기에 같은 이름이 있어요. 위에서 이름을 골라 주세요."; return; }
    const p = { id: "p" + Date.now().toString(36), name, pin, level: +$("#nl").value, createdAt: Date.now() };
    ps.push(p); if (!saveProfiles(ps)) { m.textContent = "이 브라우저에 저장할 수 없어요. 시크릿 창이면 일반 창에서 열어 주세요."; return; }
    enter(p);
  };
  $("#tgo").onclick = () => go("tlogin");
};

/* 선생님: 이 기기에 처음 들어올 때 숫자 6자리를 정한다 */
function vTlogin() {
  const has = !!store.get(TKEY, null);
  return `<div class="login"><h2 style="text-align:center">선생님 보기</h2><form id="tf" class="card form">
   <p class="note" style="margin:0">${has ? "이 기기에서 정한 선생님 숫자 6자리를 넣어 주세요." : "이 기기에서 처음이에요. 학생들이 모르는 숫자 6자리를 정해 주세요."}</p>
   <label for="tp">숫자 6자리</label><input id="tp" type="password" inputmode="numeric" maxlength="6" autocomplete="off">
   <button class="btn acc" type="submit">${has ? "들어가기" : "정하고 들어가기"}</button><button class="btn ghost" type="button" id="tback">돌아가기</button><p class="msg err" id="tmsg"></p></form>
   <p class="note">선생님 보기에서는 이 기기에 저장된 학생들의 읽은 책, 퀴즈 점수, 단어장을 보고 학생 레벨을 바꾸거나 숫자를 새로 정해 줄 수 있어요.</p></div>`;
}
BIND.tlogin = () => {
  $("#tback").onclick = () => go("login");
  $("#tf").onsubmit = (e) => { e.preventDefault(); const v = $("#tp").value.trim(), cur = store.get(TKEY, null);
    if (!/^\d{6}$/.test(v)) { $("#tmsg").textContent = "숫자 6자리를 넣어 주세요."; return; }
    if (cur && cur !== v) { $("#tmsg").textContent = "숫자가 맞지 않아요."; $("#tp").value = ""; return; }
    if (!cur) store.set(TKEY, v);
    S.role = "teacher"; S.profile = { name: "선생님" }; S.books = {}; S.words = {}; go("students"); };
};

/* ---------- 서재: 레벨별 · 주제별 ---------- */
const stepsOf = (id) => { const p = S.books[id] || {}; return { eye: !!(p.steps?.eye || p.done), word: !!p.steps?.word, quiz: !!(p.steps?.quiz || p.quiz), aloud: !!p.steps?.aloud, report: !!p.steps?.report }; };
const allDone = (id) => Object.values(stepsOf(id)).every(Boolean);
const doneRec = (b) => !!((b.done || b.steps?.eye) && b.steps?.word && b.quiz && b.steps?.aloud && b.steps?.report);
function stepDots(id) {
  if (!S.books[id]) return "";
  const st = stepsOf(id);
  return `<span class="sdots" aria-label="학습 단계">${STEPS.map(([k, t], i) => `<i class="${st[k] ? "on" : ""}" title="${t}">${i + 1}</i>`).join("")}</span>`;
}
function prog(b) {
  const p = S.books[b.id];
  if (!p) return { pct: 0, txt: "", cls: "" };
  const st = stepsOf(b.id), n = Object.values(st).filter(Boolean).length;
  if (n === STEPS.length) return { pct: 100, txt: "모든 단계 끝" + (p.quiz ? ` · 퀴즈 ${p.quiz.score}/${p.quiz.total}` : ""), cls: "done" };
  if (st.eye) return { pct: 100, txt: `${n} / ${STEPS.length}단계` + (p.quiz ? ` · 퀴즈 ${p.quiz.score}/${p.quiz.total}` : ""), cls: "" };
  return { pct: Math.round(((p.page || 0) + 1) / ((typeof b.pages === "number" ? b.pages : b.pages?.length) || 1) * 100), txt: `${(p.page || 0) + 1}쪽까지`, cls: "" };
}
function card(b, color, showLv) {
  const p = prog(b), ti = topicInfo(b.topic);
  const no = +String(b.id).split("-")[1] || "";
  return `<button class="bk" data-open="${b.id}"><div class="cov">${cover(b, color)}<span class="lvb">Level ${b.level}</span></div><b><span class="num">${no}.</span> ${esc(b.title)}</b>${p.pct ? `<div class="bar"><i style="width:${p.pct}%"></i></div>` : ""}
   <span class="st ${p.cls}">${showLv ? `Lv.${b.level} · ` : ""}<span class="tdot" style="--t:${ti[2]}"></span>${esc(ti[1])}</span>${stepDots(b.id)}${p.txt ? `<span class="st ${p.cls}">${esc(p.txt)}</span>` : ""}</button>`;
}
function filterList(list) {
  if (V.filter === "new") list = list.filter((b) => !S.books[b.id]);
  if (V.filter === "ing") list = list.filter((b) => S.books[b.id] && !allDone(b.id));
  if (V.filter === "done") list = list.filter((b) => allDone(b.id));
  if (V.q) list = list.filter((b) => b.title.toLowerCase().includes(V.q.toLowerCase()));
  return list;
}
const FILTERS = [["all", "모든 책"], ["new", "안 읽은 책"], ["ing", "공부하는 중"], ["done", "모든 단계 끝낸 책"]];
function toolsHTML(n) {
  return `<div class="tools"><input type="search" id="q" placeholder="책 제목 찾기" value="${esc(V.q)}"><select id="flt" aria-label="보기">${FILTERS.map(([v, t]) => `<option value="${v}" ${V.filter === v ? "selected" : ""}>${t}</option>`).join("")}</select><span class="note">${n}권</span></div>`;
}
function topicBar(counts, cur) {
  return `<div class="tbar" role="tablist" aria-label="주제">${[["all", "모든 주제", "var(--ink)"], ...TOPICS].map(([k, ko, c]) => {
    const n = k === "all" ? null : counts[k] || 0;
    return `<button role="tab" data-topic="${esc(k)}" aria-current="${cur === k}" style="--t:${c}" ${n === 0 ? "disabled" : ""}>${k === "all" ? ko : `<span class="en">${esc(k)}</span><small>${esc(ko)}${n != null ? ` · ${n}` : ""}</small>`}</button>`; }).join("")}</div>`;
}
function vLib() {
  const mode = `<div class="mode" role="tablist"><button role="tab" data-by="level" aria-current="${V.by === "level"}">레벨별</button><button role="tab" data-by="topic" aria-current="${V.by === "topic"}">주제별</button></div>`;
  return mode + (V.by === "topic" ? libTopic() : libLevel());
}
function libLevel() {
  const l = levelOf(V.level), books = DATA.books[V.level] || [];
  const counts = {}; books.forEach((b) => (counts[b.topic] = (counts[b.topic] || 0) + 1));
  let list = filterList(books); if (V.topic !== "all") list = list.filter((b) => b.topic === V.topic);
  const done = books.filter((b) => allDone(b.id)).length;
  return `<div class="lvbar" role="tablist">${DATA.levels.map((x) => `<button role="tab" data-lv="${x.id}" aria-current="${x.id === V.level}" style="background:${x.color}">Lv.${x.id}<small>${esc(x.grade)}</small></button>`).join("")}</div>
  <section class="lvhead" style="background:${l.color}"><div><h3>${esc(l.name)}</h3><p style="margin:6px 0 0">${esc(l.skill)}</p><p style="margin:4px 0 0;opacity:.9">학습 초점: ${esc(l.focus)}</p></div>
   <div class="facts"><div>권장 학년<b>${esc(l.grade)}</b></div><div>GRL<b>${esc(l.grl)}</b></div><div>Lexile<b>${esc(l.lexile)}</b></div><div>AR<b>${esc(l.ar)}</b></div><div>단어 수<b>${esc(l.words)}</b></div>${books.length ? `<div>모든 단계 끝낸 책<b>${done} / ${books.length}</b></div>` : ""}</div></section>
  ${books.length ? `${steps3()}${topicBar(counts, V.topic)}${toolsHTML(list.length)}
   <div class="grid" style="--c:${l.color}">${list.map((b) => card(b, l.color, false)).join("") || `<div class="empty">조건에 맞는 책이 없어요.</div>`}</div>`
  : `<div class="two" style="margin-top:18px"><div class="card"><h3 style="font-size:22px">이 단계에서 읽을 원서</h3><p class="note">이 레벨은 아래 원서를 직접 읽고, 워크북의 빈 북리포트로 정리해요.</p><ul class="recs">${l.recs.map((r) => `<li><em>${esc(r.title)}</em> <span class="note">${esc(r.author)}</span></li>`).join("")}</ul></div><div style="max-width:200px">${stack(l.color)}<button class="btn ghost" id="towb" style="margin-top:10px">이 레벨 워크북</button></div></div>`}
  ${books.length ? `<details style="margin-top:22px"><summary class="note">이 단계에서 함께 읽을 추천 원서</summary><ul class="recs">${l.recs.map((r) => `<li><em>${esc(r.title)}</em> <span class="note">${esc(r.author)}</span></li>`).join("")}</ul></details>` : ""}
  <p class="note" style="margin-top:14px">레벨 기준은 영어 원서 레벨 연계표를 따랐어요. 추천 원서의 레벨은 대략적인 참고값이에요.</p>`;
}
function libTopic() {
  const all = DATA.index, counts = {};
  all.forEach((b) => (counts[b.topic] = (counts[b.topic] || 0) + 1));
  const t = V.topic === "all" ? null : topicInfo(V.topic);
  let list = filterList(all); if (t) list = list.filter((b) => b.topic === V.topic);
  if (V.tlevel !== "all") list = list.filter((b) => b.level === +V.tlevel);
  return `${steps3()}${topicBar(counts, V.topic)}
  ${t ? `<section class="thead" style="--t:${t[2]}"><h3 class="en">${esc(t[0])}</h3><p>${esc(t[1])} · ${counts[t[0]] || 0}권</p></section>` : ""}
  <div class="tools"><input type="search" id="q" placeholder="책 제목 찾기" value="${esc(V.q)}"><select id="tlv" aria-label="레벨"><option value="all">모든 레벨</option>${DATA.levels.filter((l) => all.some((b) => b.level === l.id)).map((l) => `<option value="${l.id}" ${String(V.tlevel) === String(l.id) ? "selected" : ""}>Lv.${l.id}</option>`).join("")}</select>
   <select id="flt" aria-label="보기">${FILTERS.map(([v, x]) => `<option value="${v}" ${V.filter === v ? "selected" : ""}>${x}</option>`).join("")}</select><span class="note">${list.length}권</span></div>
  <div class="grid">${list.map((b) => card(b, levelOf(b.level)?.color || "#888", true)).join("") || `<div class="empty">조건에 맞는 책이 없어요.</div>`}</div>`;
}
const STEP_DESC = { eye: "속도에 맞춰 움직이는 하이라이트를 따라 눈으로 읽어요.", word: "영어 단어와 뜻을 퍼즐처럼 짝지어요.", quiz: "읽은 내용과 어휘를 퀴즈로 확인해요.", aloud: "문장을 듣고 소리 내어 따라 읽어요.", report: "이야기 지도·주제와 세부 내용을 화면에서 써요." };
function steps3() {
  return `<ol class="steps3">${STEPS.map(([k, t], i) => `<li><b>${i + 1}</b><span><strong>${t}</strong>${STEP_DESC[k]}</span></li>`).join("")}</ol>`;
}
BIND.lib = () => {
  $$("[data-by]").forEach((b) => (b.onclick = () => { V.by = b.dataset.by; V.topic = "all"; V.q = ""; render(); }));
  $$("[data-lv]").forEach((b) => (b.onclick = () => { V.level = +b.dataset.lv; V.q = ""; V.topic = "all"; render(); }));
  $$("[data-topic]").forEach((b) => (b.onclick = () => { V.topic = b.dataset.topic; render(); }));
  $$("[data-open]").forEach((b) => (b.onclick = () => openBook(b.dataset.open)));
  const q = $("#q"); if (q) q.oninput = () => { V.q = q.value; const pos = q.selectionStart; render().then(() => { const n = $("#q"); n.focus(); n.setSelectionRange(pos, pos); }); };
  const f = $("#flt"); if (f) f.onchange = () => { V.filter = f.value; render(); };
  const tl = $("#tlv"); if (tl) tl.onchange = () => { V.tlevel = tl.value; render(); };
  const t = $("#towb"); if (t) t.onclick = () => go("wb", { wbLevel: V.level });
};
function openBook(id) { go("book", { book: id }); }

/* ---------- 책 첫 화면: 학습 3단계 ---------- */
function vBook() {
  const b = bookOf(V.book); if (!b) return `<div class="empty">책을 찾지 못했어요.</div>`;
  const l = levelOf(b.level), ti = topicInfo(b.topic), st = stepsOf(b.id), p = S.books[b.id] || {};
  const next = STEPS.map(([k]) => k).find((k) => !st[k]) || null;
  const desc = { eye: "책 열기를 누르면 하이라이트가 정한 속도로 문장을 따라가요. 눈으로 따라 읽어요.", word: `이 책의 핵심 단어 ${b.vocab.length}개를 뜻과 짝지어요.${p.word ? ` 지난번 틀린 횟수 ${p.word.miss}` : ""}`, quiz: `읽은 내용을 ${b.quiz.length}문제 퀴즈로 마무리해요.${p.quiz ? ` 지난 점수 ${p.quiz.score}/${p.quiz.total}` : ""}`, aloud: "한 문장씩 듣고, 스스로 소리 내어 따라 읽어요.", report: `${b.genre === "nonfiction" ? "주제와 세부 내용" : "이야기 지도"}를 채우고 요약 문장을 완성해요. 다 쓰면 인쇄할 수 있어요.` };
  return `<button class="btn ghost sm" id="back">← 서재로</button>
  <div class="bhome"><div class="cov">${cover(b, l.color)}</div><div>
   <div class="row"><span class="chip" style="--c:${l.color}">${esc(l.name)}</span><span class="chip" style="--c:${ti[2]}"><span class="en">${esc(ti[0])}</span> · ${esc(ti[1])}</span>${b.genre === "nonfiction" ? '<span class="chip">논픽션</span>' : ""}</div>
   <h2 class="en" style="margin-top:10px">${esc(b.title)}</h2><p class="note">${b.pages.length}쪽 · 약 ${b.words || ""}단어</p>
   ${b.summary_ko ? `<p class="lead">${esc(b.summary_ko)}</p>` : ""}
   <button class="btn acc big" id="openb">${st.eye ? "책 다시 열기" : p.page ? `책 열기 · ${p.page + 1}쪽부터` : "책 열기"}</button></div></div>
  <ol class="stepcards">${STEPS.map(([k, t], i) => `<li class="${st[k] ? "done" : ""} ${next === k ? "next" : ""}"><b>${st[k] ? "✓" : i + 1}</b><div><strong>${t}</strong><p>${desc[k]}</p></div><button class="btn ${next === k ? "acc" : "ghost"} sm" data-step="${k}">${st[k] ? "다시 하기" : "시작"}</button></li>`).join("")}</ol>
  <div class="row" style="margin-top:14px"><button class="btn ghost sm" id="rpt">이 책 북리포트 인쇄 (A4 1장)</button>${S.books[b.id]?.report ? `<button class="btn ghost sm" id="myrpt">내가 쓴 북리포트 인쇄</button>` : ""}${S.role === "teacher" ? `<button class="btn ghost sm" id="key">답안지 인쇄</button>` : ""}${b.vocab.length ? `<details><summary class="note">이 책의 핵심 단어 ${b.vocab.length}개</summary><p class="en" style="line-height:2">${b.vocab.map((v) => `${esc(v.word)} <span class="note">${esc(v.meaning_ko)}</span>`).join(" · ")}</p></details>` : ""}</div>`;
}
BIND.book = () => {
  const b = bookOf(V.book); if (!b) return;
  $("#back").onclick = () => go("lib", V.by === "level" ? { level: b.level } : {});
  const p = S.books[b.id];
  $("#openb").onclick = () => go("read", { page: p && !stepsOf(b.id).eye ? p.page || 0 : 0, intro: "eye" });
  $$("[data-step]").forEach((el) => (el.onclick = () => goStep(el.dataset.step)));
  $("#rpt").onclick = () => { $("#print").innerHTML = reportPage(levelOf(b.level), b, esc); window.print(); };
  $("#key") && ($("#key").onclick = () => { $("#print").innerHTML = answerPage(levelOf(b.level), b, esc); window.print(); });
  $("#myrpt") && ($("#myrpt").onclick = () => printMine(b, S.books[b.id].report));
};
/* 단계 이동 · 진행 바 · 시작 안내 */
function goStep(k) {
  const b = bookOf(V.book); if (!b) return;
  if (k === "eye") go("read", { page: 0, intro: k });
  if (k === "word") go("word", { wm: null, intro: k });
  if (k === "quiz") go("quiz", { quiz: { ans: {}, checked: false }, intro: k });
  if (k === "aloud") { const set = new Set(S.books[b.id]?.aloudDone || []), i = sentencesOf(b).findIndex((_, j) => !set.has(j)); go("aloud", { al: i > 0 ? i : 0, intro: k }); }
  if (k === "report") go("report", { rep: null, repAns: false, intro: k });
}
function stepper(b, cur) {
  const st = stepsOf(b.id);
  return `<nav class="stepper" aria-label="학습 단계">${STEPS.map(([k, t], i) => `<button data-go="${k}" class="${st[k] ? "done" : ""} ${k === cur ? "cur" : ""}" ${k === cur ? 'aria-current="step"' : ""}><i>${k === cur ? String(i + 1).padStart(2, "0") : st[k] ? "✓" : i + 1}</i><span>${t}</span></button>`).join("")}</nav>`;
}
const INTRO = { eye: ["눈으로 읽기", "▶를 누르면 하이라이트가 움직여요. 소리 내지 말고 눈으로 따라 읽어요."], word: ["단어 매칭", "영어 단어를 누르고, 알맞은 뜻을 눌러 퍼즐을 맞춰요."], quiz: ["퀴즈 풀기", "읽은 내용을 떠올리며 문제를 풀어요."], aloud: ["소리내어 따라 읽기", "듣기 → 따라 읽기 → 잘 읽었어요 순서로 한 문장씩 읽어요."], report: ["북리포트 쓰기", "정리 틀을 채우고 요약 문장을 완성해요. 영어가 어려우면 한글로 써도 괜찮아요."] };
function showIntro(k) {
  const i = STEPS.findIndex(([x]) => x === k), [t, d] = INTRO[k] || ["", ""];
  const o = document.createElement("div"); o.className = "intro"; o.setAttribute("role", "dialog"); o.setAttribute("aria-modal", "true"); o.setAttribute("aria-labelledby", "introt");
  o.innerHTML = `<div class="introbox"><span class="introno">${String(i + 1).padStart(2, "0")}</span><h2 id="introt">${t} 학습을 시작합니다.</h2><p>${d}</p><button class="btn acc big" id="introgo">학습 시작</button></div>`;
  $("#app").append(o);
  const close = () => { V.intro = null; o.remove(); document.removeEventListener("keydown", esck); };
  const esck = (e) => { if (e.key === "Escape" || e.key === "Enter") { e.preventDefault(); close(); } };
  document.addEventListener("keydown", esck);
  $("#introgo").onclick = close; $("#introgo").focus();
}
function markStep(b, k, extra = {}) {
  const old = S.books[b.id] || {};
  saveBook(b.id, { title: b.title, level: b.level, ...extra, steps: { ...(old.steps || {}), [k]: true } });
}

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

/* ---------- 1단계: 눈으로 읽기 (속도에 맞춘 하이라이트) ---------- */
const SPEEDS = ["느리게", "보통", "빠르게", "아주 빠르게"];
const wpmOf = (lv, i) => (lv <= 2 ? [25, 40, 55, 75] : lv <= 4 ? [45, 65, 90, 120] : [70, 100, 130, 170])[i];
function vRead() {
  const b = bookOf(V.book); if (!b) return `<div class="empty">책을 찾지 못했어요.</div>`;
  const l = levelOf(b.level), n = b.pages.length, last = V.page === n - 1, seen = S.books[b.id]?.page || 0, fs = b.level >= 6 ? Math.round(V.fs * 0.72) : b.level >= 4 ? Math.round(V.fs * 0.85) : V.fs;
  return `${stepper(b, "eye")}<div class="reader">
   <aside class="side"><div class="cov">${cover(b, l.color)}</div><div><span class="chip" style="--c:${l.color}">${esc(l.name)}</span><div class="sounds" style="margin-top:8px"><b>1단계 · 눈으로 읽기</b><br>▶를 누르면 하이라이트가 움직여요. 소리 내지 말고 눈으로 따라가요. 모르는 단어는 눌러서 뜻을 봐요.</div><p class="note hide-sm">점선 밑줄은 이 책의 핵심 단어, 초록색은 단어장에 담은 단어예요.</p><button class="btn ghost" id="back" style="margin-top:6px">← 책 첫 화면</button></div></aside>
   <section class="pagebox"><div class="pghead"><h2 style="font-size:22px" class="en">${esc(b.title)}</h2><div class="row note">글자 <button class="btn ghost sm" id="fsm" aria-label="글자 작게">가−</button><button class="btn ghost sm" id="fsp" aria-label="글자 크게">가+</button></div></div>
    <div class="eyebar"><button class="btn acc" id="eyego">${EYE.on ? "❚❚ 멈추기" : "▶ 눈으로 읽기"}</button>
     <div class="speed" role="radiogroup" aria-label="속도">${SPEEDS.map((t, i) => `<button role="radio" aria-checked="${V.speed === i}" data-sp="${i}">${t}</button>`).join("")}</div>
     <label class="note"><input type="checkbox" id="auto" ${V.auto ? "checked" : ""}> 쪽 자동 넘김</label><span class="note">분당 ${wpmOf(b.level, V.speed)}단어</span></div>
    <p class="text" style="--fs:${fs}px">${pageHTML(b.pages[V.page], b)}</p>
    <div><div class="pghead"><div class="dots">${b.pages.map((_, i) => `<i class="${i === V.page ? "on" : i <= seen || stepsOf(b.id).eye ? "seen" : ""}"></i>`).join("")}</div><span class="note">${V.page + 1} / ${n} 쪽</span></div>
     <div class="pghead" style="margin-top:14px"><button class="btn ghost" id="prev" ${V.page ? "" : "disabled"}>← 이전</button><button class="btn ghost" id="readp">${SPK} 이 쪽 듣기</button>${last ? `<button class="btn acc" id="toquiz">다 읽었어요 → 2단계 단어 매칭</button>` : `<button class="btn" id="next">다음 →</button>`}</div></div>
   </section></div>`;
}
BIND.read = () => {
  const b = bookOf(V.book); if (!b) return;
  $("#back").onclick = () => go("book");
  $("#prev").onclick = () => turn(-1);
  $("#next") && ($("#next").onclick = () => turn(1));
  $("#toquiz") && ($("#toquiz").onclick = () => { markStep(b, "eye", { page: V.page, done: true }); goStep("word"); });
  $("#readp").onclick = () => { stopEye(); readPage(); };
  $("#eyego").onclick = () => (EYE.on ? stopEye() : startEye());
  $$("[data-sp]").forEach((el) => (el.onclick = () => { V.speed = +el.dataset.sp; try { localStorage.setItem("reader-speed", V.speed); } catch {} $$("[data-sp]").forEach((x) => x.setAttribute("aria-checked", x === el)); const sp = $(".eyebar .note:last-child"); if (sp) sp.textContent = `분당 ${wpmOf(b.level, V.speed)}단어`; }));
  $("#auto").onchange = (e) => { V.auto = e.target.checked; };
  $("#fsm").onclick = () => setFs(-4); $("#fsp").onclick = () => setFs(4);
  $$(".pagebox .w").forEach((el) => { el.onclick = () => { stopEye(); openWord(el.dataset.w); }; el.onkeydown = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); stopEye(); openWord(el.dataset.w); } }; });
  if (!S.books[b.id]) saveBook(b.id, { title: b.title, level: b.level, page: 0, done: false });
  if (EYE.on) { EYE.i = 0; eyeTick(); }
};
function setFs(d) { V.fs = Math.max(20, Math.min(44, V.fs + d)); try { localStorage.setItem("reader-fs", V.fs); } catch {} render(); }
function turn(d, keepEye) {
  const b = bookOf(V.book), np = V.page + d; if (np < 0 || np >= b.pages.length) return;
  stopRead(); if (!keepEye) stopEye(); V.page = np; closeSheet();
  const old = S.books[b.id] || {};
  if (!old.done && np > (old.page || 0)) saveBook(b.id, { title: b.title, level: b.level, page: np, done: false });
  render();
}
document.addEventListener("keydown", (e) => { if (V.view !== "read" || V.intro || e.target.matches("input,textarea,select")) return; if (e.key === "ArrowRight") turn(1); if (e.key === "ArrowLeft") turn(-1); if (e.key === "Escape") closeSheet(); if (e.key === " " && !e.target.closest("button,.w")) { e.preventDefault(); EYE.on ? stopEye() : startEye(); } });

const EYE = { on: false, i: 0, t: 0 };
function eyeBtn() { const b = $("#eyego"); if (b) b.textContent = EYE.on ? "❚❚ 멈추기" : "▶ 눈으로 읽기"; }
function startEye() { stopRead(); closeSheet(); EYE.on = true; EYE.i = 0; eyeBtn(); eyeTick(); }
function stopEye() { clearTimeout(EYE.t); if (!EYE.on) return; EYE.on = false; mark(null); eyeBtn(); }
function eyeTick() {
  clearTimeout(EYE.t); if (!EYE.on || V.view !== "read") return;
  const b = bookOf(V.book), ws = $$(".pagebox .w");
  if (EYE.i >= ws.length) {
    mark(null);
    if (V.page < b.pages.length - 1) { if (V.auto) EYE.t = setTimeout(() => turn(1, true), 900); else { EYE.on = false; eyeBtn(); flash("이 쪽을 다 읽었어요. 다음 쪽으로 넘겨요."); } }
    else { EYE.on = false; eyeBtn(); markStep(b, "eye", { page: V.page, done: true }); flash("끝까지 읽었어요! 이제 2단계 단어 매칭을 해요."); $("#toquiz")?.focus(); }
    return;
  }
  const w = ws[EYE.i], se = w.closest(".sen");
  $$(".sen.now,.w.now").forEach((e) => e.classList.remove("now"));
  se?.classList.add("now"); w.classList.add("now");
  const base = 60000 / wpmOf(b.level, V.speed), len = w.textContent.length;
  const lastInSen = !w.nextElementSibling || !se.contains(ws[EYE.i + 1] || null);
  const ms = base * (len > 7 ? 1.3 : len < 3 ? 0.8 : 1) + (lastInSen ? base * 0.9 : 0);
  EYE.i++; EYE.t = setTimeout(eyeTick, ms);
}

/* 듣기: 읽는 문장에 음영, 단어 위치를 알면 단어도 표시 */
const RD = { on: false, n: 0 };
function say(text, rate = 0.85) { stopRead(); try { const u = new SpeechSynthesisUtterance(text); u.lang = "en-US"; u.rate = rate; speechSynthesis.cancel(); speechSynthesis.speak(u); return u; } catch { flash("이 기기에서는 소리를 낼 수 없어요."); } }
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

/* ---------- 2단계: 퀴즈 ---------- */
/* ---------- 2단계 단어 매칭 ---------- */
const mix = (a) => { const r = [...a]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
function wordSets(b) {
  const n = b.level <= 2 ? 4 : b.level <= 4 ? 5 : 6, v = b.vocab, sets = [];
  for (let i = 0; i < v.length; i += n) sets.push(v.slice(i, i + n));
  if (sets.length > 1 && sets[sets.length - 1].length < 3) sets[sets.length - 2].push(...sets.pop());
  return sets;
}
function wmNew(b, set = 0) { const sets = wordSets(b); return { set, sets: sets.length, order: mix(sets[set].map((_, i) => i)), sel: null, done: [], miss: V.wm?.miss || 0, total: b.vocab.length }; }
function vWord() {
  const b = bookOf(V.book); if (!b) return "";
  if (!V.wm || V.wm.id !== b.id) V.wm = { ...wmNew(b, 0), miss: 0, id: b.id };
  const W = V.wm, words = wordSets(b)[W.set], fin = W.done.length === words.length, last = W.set === W.sets - 1;
  return `${stepper(b, "word")}<button class="btn ghost sm" id="wback">← 책 첫 화면</button>
  <div class="pghead" style="margin:12px 0 6px"><div><p class="note" style="margin:0">2단계 · 단어 매칭</p><h1 class="en">${esc(b.title)}</h1></div>
   <p class="note" style="margin:0">세트 ${W.set + 1} / ${W.sets} · 맞힌 단어 ${W.done.length} / ${words.length} · 틀린 횟수 ${W.miss}</p></div>
  <p class="note">왼쪽 영어 단어를 누르면 소리가 나와요. 그다음 오른쪽에서 알맞은 뜻을 눌러 퍼즐을 맞춰요.</p>
  <div class="wm" role="group" aria-label="단어 매칭">
   <div class="wcol">${words.map((v, i) => `<button class="wl en ${W.done.includes(i) ? "ok" : ""} ${W.sel === i ? "sel" : ""}" data-wl="${i}" ${W.done.includes(i) ? "disabled" : ""} aria-pressed="${W.sel === i}">${esc(v.word)}</button>`).join("")}</div>
   <div class="wcol">${W.order.map((i) => `<button class="wr ${W.done.includes(i) ? "ok" : ""}" data-wr="${i}" ${W.done.includes(i) ? "disabled" : ""}>${esc(words[i].meaning_ko)}</button>`).join("")}</div>
  </div>
  <div class="row" style="margin-top:16px;gap:8px;flex-wrap:wrap">
   ${fin ? (last ? `<button class="btn acc" id="wnext">단어 매칭 끝 → 3단계 퀴즈</button>` : `<button class="btn acc" id="wnext">다음 세트 →</button>`) : ""}
   <button class="btn ghost sm" id="wre">이 세트 다시 하기</button></div>`;
}
BIND.word = () => {
  const b = bookOf(V.book); if (!b) return; const W = V.wm, words = wordSets(b)[W.set];
  $("#wback").onclick = () => go("book");
  $$("[data-wl]").forEach((el) => (el.onclick = () => { const i = +el.dataset.wl; W.sel = i; say(words[i].word); render(); $(`[data-wl="${i}"]`)?.focus(); }));
  $$("[data-wr]").forEach((el) => (el.onclick = () => {
    const j = +el.dataset.wr;
    if (W.sel == null) { flash("먼저 왼쪽 영어 단어를 골라요."); $("[data-wl]:not([disabled])")?.focus(); return; }
    if (j === W.sel || words[j].meaning_ko === words[W.sel].meaning_ko) {
      W.done.push(W.sel); W.sel = null; render();
      if (W.done.length === words.length) { flash(W.set === W.sets - 1 ? "모든 단어를 맞혔어요!" : "이 세트를 다 맞혔어요!"); $("#wnext")?.focus(); }
      else $("[data-wl]:not([disabled])")?.focus();
    } else { W.miss++; el.classList.remove("bad"); void el.offsetWidth; el.classList.add("bad"); const n = $(".pghead .note:last-child"); if (n) n.textContent = n.textContent.replace(/틀린 횟수 \d+/, `틀린 횟수 ${W.miss}`); }
  }));
  $("#wre").onclick = () => { V.wm = { ...wmNew(b, W.set), miss: W.miss, id: b.id }; render(); };
  $("#wnext") && ($("#wnext").onclick = () => {
    if (W.set < W.sets - 1) { V.wm = { ...wmNew(b, W.set + 1), miss: W.miss, id: b.id }; render(); $("[data-wl]")?.focus(); return; }
    markStep(b, "word", { word: { miss: W.miss, total: W.total, at: Date.now() } }); V.wm = null; goStep("quiz");
  });
};

/* ---------- 5단계 온라인 북리포트 ---------- */
const REP = {
  fic: { skill: "Story Map", ko: "이야기 지도", tip: "이야기는 누가(등장인물), 언제·어디서(배경), 어떤 문제가 생겨서, 어떻게 해결되었는지로 정리할 수 있어요.", s: [["Characters", "등장인물 · 누가 나오나요?"], ["Setting", "배경 · 언제, 어디서?"], ["Problem", "문제 · 무슨 일이 생겼나요?"], ["Solution", "해결 · 어떻게 되었나요?"]] },
  non: { skill: "Main Idea & Details", ko: "주제와 세부 내용", tip: "정보책은 큰 주제(Topic) 하나와, 그 주제를 설명하는 사실(Details) 여러 개로 이루어져 있어요.", s: [["Topic", "주제 · 무엇에 관한 책인가요?"], ["Fact 1", "알게 된 사실 하나"], ["Fact 2", "알게 된 사실 둘"], ["Fact 3", "알게 된 사실 셋"]] },
};
const repRows = (b) => (b.level <= 2 ? 4 : 6);
function repDraft(b) { const r = S.books[b.id]?.report || {}, n = repRows(b); return { words: Array.from({ length: n }, (_, i) => [...(r.words?.[i] || ["", ""])]), s: Array.from({ length: 4 }, (_, i) => r.s?.[i] || ""), sum: Array.from({ length: 5 }, (_, i) => r.sum?.[i] || "") }; }
function vReport() {
  const b = bookOf(V.book); if (!b) return "";
  if (!V.rep || V.rep.id !== b.id) V.rep = { ...repDraft(b), id: b.id };
  const R = V.rep, P = answerParts(b), K = REP[P.non ? "non" : "fic"], ex = V.repAns, st = stepsOf(b.id);
  const box = (i, cls = "") => { const [en, ko] = K.s[i]; return `<label class="rbox ${cls}"><b><span class="en">${en}</span> <small>${ko}</small></b><textarea data-s="${i}" rows="2" class="en">${esc(R.s[i])}</textarea>${ex && P.sv[i] ? `<span class="exans">예시: <span class="en">${esc(P.sv[i])}</span></span>` : ""}</label>`; };
  const used = new Set(R.words.map((w) => w[0].toLowerCase()));
  return `${stepper(b, "report")}<button class="btn ghost sm" id="rback">← 책 첫 화면</button>
  <div class="pghead" style="margin:12px 0 10px"><div><p class="note" style="margin:0">5단계 · 북리포트 쓰기${st.report ? " · ✓ 제출함" : ""}</p><h1 class="en">${esc(b.title)}</h1></div>
   <div class="row" style="gap:8px;flex-wrap:wrap"><button class="btn ghost sm" id="rex" aria-pressed="${ex}">${ex ? "예시 답안 숨기기" : "예시 답안 보기"}</button><button class="btn ghost sm" id="rprint">내 북리포트 인쇄</button></div></div>
  <div class="rep">
   <aside class="skill"><p class="kicker">Skill</p><h2 class="en">${K.skill}</h2><p><b>${K.ko}</b></p><p>${K.tip}</p><p class="note">영어로 쓰기 어려우면 한글로 써도 괜찮아요. 쓴 내용은 자동으로 저장돼요.</p></aside>
   <div class="repmain">
    <section><h3><span class="en">My Words</span> 단어 정리</h3>
     <p class="note">아래 단어를 누르면 빈 줄에 들어가요. 직접 써도 돼요.</p>
     <div class="chips">${b.vocab.map((v, i) => `<button class="chipbtn en" data-vc="${i}" ${used.has(v.word.toLowerCase()) ? "disabled" : ""}>${esc(v.word)}</button>`).join("")}</div>
     <div class="rwords">${R.words.map((w, i) => `<div class="rw"><span>${i + 1}</span><input class="en" data-ww="${i}" value="${esc(w[0])}" aria-label="단어 ${i + 1}" placeholder="word"><input data-wk="${i}" value="${esc(w[1])}" aria-label="뜻 ${i + 1}" placeholder="뜻"></div>`).join("")}</div></section>
    <section><h3><span class="en">${P.non ? "Main Idea & Details" : "Story Map"}</span> ${K.ko}</h3>
     ${P.non ? `<div class="mind">${box(0, "topic")}<div class="facts3">${box(1)}${box(2)}${box(3)}</div></div>` : `<div class="smap">${[0, 1, 2, 3].map((i) => box(i)).join("")}</div>`}</section>
    <section><h3><span class="en">Summary</span> 요약 문장 완성하기</h3>
     <div class="rsum">${P.starts.map((s, i) => `<label class="rs"><span class="en">${esc(s)}</span><input class="en" data-sum="${i}" value="${esc(R.sum[i])}" aria-label="${esc(s)}">${ex && P.sum[i] ? `<span class="exans">예시: <span class="en">${esc(P.sum[i])}</span></span>` : ""}</label>`).join("")}</div></section>
    ${P.auto && ex ? `<p class="note">이 책은 예시 답안이 일부만 있어요. 내 생각대로 써요.</p>` : ""}
    <div class="row" style="gap:8px;flex-wrap:wrap"><button class="btn acc" id="rsubmit">${st.report ? "다시 제출하기" : "북리포트 제출하기"}</button><span class="note" id="rsaved" aria-live="polite"></span></div>
   </div></div>`;
}
let repTimer = null;
function repSave(b, now) {
  clearTimeout(repTimer);
  const f = () => { const R = V.rep; if (!R || R.id !== b.id) return; saveBook(b.id, { title: b.title, level: b.level, report: { words: R.words, s: R.s, sum: R.sum, at: Date.now() } }); const el = $("#rsaved"); if (el) el.textContent = "저장됨"; };
  now ? f() : (repTimer = setTimeout(f, 600));
}
function printMine(b, r) { $("#print").innerHTML = reportPage(levelOf(b.level), b, esc, b.genre === "nonfiction", { words: (r.words || []).filter((w) => w[0] || w[1]), s: r.s || [], sum: r.sum || [], name: r.name || (S.role === "student" ? S.profile?.name : "") }); window.print(); }
BIND.report = () => {
  const b = bookOf(V.book); if (!b) return; const R = V.rep;
  $("#rback").onclick = () => { repSave(b, true); go("book"); };
  $("#rex").onclick = () => { repSave(b, true); V.repAns = !V.repAns; render(); $("#rex")?.focus(); };
  $("#rprint").onclick = () => { repSave(b, true); printMine(b, R); };
  $$("[data-ww]").forEach((el) => (el.oninput = () => { R.words[+el.dataset.ww][0] = el.value; repSave(b); }));
  $$("[data-wk]").forEach((el) => (el.oninput = () => { R.words[+el.dataset.wk][1] = el.value; repSave(b); }));
  $$("[data-s]").forEach((el) => (el.oninput = () => { R.s[+el.dataset.s] = el.value; repSave(b); }));
  $$("[data-sum]").forEach((el) => (el.oninput = () => { R.sum[+el.dataset.sum] = el.value; repSave(b); }));
  $$("[data-vc]").forEach((el) => (el.onclick = () => {
    const v = b.vocab[+el.dataset.vc], i = R.words.findIndex((w) => !w[0].trim() && !w[1].trim());
    if (i < 0) { flash("빈 줄이 없어요. 쓴 단어를 지우면 다시 넣을 수 있어요."); return; }
    R.words[i] = [v.word, v.meaning_ko]; repSave(b, true); render(); $(`[data-wk="${i}"]`)?.focus();
  }));
  $("#rsubmit").onclick = () => {
    const sOk = R.s.every((x) => x.trim()), sumN = R.sum.filter((x) => x.trim()).length;
    if (!sOk) { flash(`${REP[b.genre === "nonfiction" ? "non" : "fic"].ko} 네 칸을 모두 채워 주세요.`); $$("[data-s]").find((el) => !el.value.trim())?.focus(); return; }
    if (sumN < 3) { flash("요약 문장을 3개 이상 완성해 주세요."); $$("[data-sum]").find((el) => !el.value.trim())?.focus(); return; }
    repSave(b, true); markStep(b, "report"); flash("북리포트를 제출했어요! 모든 단계를 끝냈어요."); go("book");
  };
};

function vQuiz() {
  const b = bookOf(V.book), Q = V.quiz, prev = S.books[b.id]?.quiz, sc = b.quiz.filter((q, i) => Q.ans[i] === q.answer).length;
  const nc = b.quiz.filter((q) => q.type === "comprehension").length;
  return `${stepper(b, "quiz")}<button class="btn ghost sm" id="qback">← 책 첫 화면</button><div class="pghead" style="margin:12px 0 16px"><div><p class="note" style="margin:0">3단계 · 읽은 내용 퀴즈 풀기</p><h2 class="en">${esc(b.title)}</h2><p class="note">내용 이해 ${nc}문제 · 어휘 ${b.quiz.length - nc}문제${prev ? ` · 지난 점수 ${prev.score}/${prev.total}` : ""}</p></div>${Q.checked ? `<div class="score">${sc} / ${b.quiz.length}</div>` : ""}</div>
  <div class="quiz">${b.quiz.map((q, i) => `<div class="q"><span class="note">${i + 1}. ${q.type === "comprehension" ? "내용 이해" : "어휘"}</span><p>${esc(q.question)}</p><div class="opts">${q.options.map((o, j) => { let c = ""; if (Q.checked) { if (j === q.answer) c = "right"; else if (Q.ans[i] === j) c = "wrong"; } else if (Q.ans[i] === j) c = "pick"; return `<button class="${c}" data-q="${i}" data-o="${j}" ${Q.checked ? "disabled" : ""}>${esc(o)}</button>`; }).join("")}</div></div>`).join("")}
  <div class="row">${Q.checked ? `<button class="btn acc" id="toaloud">4단계 소리내어 따라 읽기 →</button><button class="btn ghost" id="again">다시 풀기</button><button class="btn ghost" id="reread">책 다시 읽기</button>` : `<button class="btn acc" id="check" ${Object.keys(Q.ans).length < b.quiz.length ? "disabled" : ""}>채점하기</button><span class="note">${Object.keys(Q.ans).length} / ${b.quiz.length} 문제 답함</span>`}</div></div>`;
}
BIND.quiz = () => {
  const b = bookOf(V.book), Q = V.quiz;
  $("#qback").onclick = () => go("book");
  $$("[data-q]").forEach((el) => (el.onclick = () => { Q.ans[+el.dataset.q] = +el.dataset.o; const y = scrollY; render().then(() => scrollTo(0, y)); }));
  $("#check") && ($("#check").onclick = () => { Q.checked = true; const sc = b.quiz.filter((q, i) => Q.ans[i] === q.answer).length; markStep(b, "quiz", { done: true, page: b.pages.length - 1, quiz: { score: sc, total: b.quiz.length, at: Date.now() } }); render(); scrollTo(0, 0); });
  $("#again") && ($("#again").onclick = () => go("quiz", { quiz: { ans: {}, checked: false } }));
  $("#reread") && ($("#reread").onclick = () => go("read", { page: 0 }));
  $("#toaloud") && ($("#toaloud").onclick = () => goStep("aloud"));
};

/* ---------- 3단계: 소리내어 따라 읽기 ---------- */
const sentencesOf = (b) => b._sens || (b._sens = b.pages.flatMap((p) => (p.match(/[^.!?]+[.!?]+["”’]?\s*|[^.!?]+$/g) || [p]).map((t) => t.trim()).filter((t) => /[A-Za-z]/.test(t))));
const AL = { n: 0, t: 0, rec: null, url: null, mr: null };
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
function vAloud() {
  const b = bookOf(V.book), sens = sentencesOf(b), i = Math.min(V.al, sens.length - 1), t = sens[i];
  const p = S.books[b.id] || {}, doneSet = new Set(p.aloudDone || []), l = levelOf(b.level);
  return `${stepper(b, "aloud")}<button class="btn ghost sm" id="aback">← 책 첫 화면</button>
  <div class="pghead" style="margin:12px 0 10px"><div><p class="note" style="margin:0">4단계 · 소리내어 따라 읽기</p><h2 class="en">${esc(b.title)}</h2></div><span class="note">${doneSet.size} / ${sens.length} 문장 따라 읽음</span></div>
  <div class="bar" style="--c:${l.color};margin-bottom:14px"><i style="width:${Math.round(doneSet.size / sens.length * 100)}%"></i></div>
  <section class="pagebox aloud"><div class="note">문장 ${i + 1} / ${sens.length}</div>
   <p class="text" style="--fs:${Math.max(24, V.fs - (b.level >= 5 ? 4 : 0))}px"><span class="sen" data-s="0" data-t="${esc(t)}">${wordsHTML(t + " ", b)}</span></p>
   <ol class="alsteps"><li><button class="btn" id="listen">${SPK} 1. 듣기</button></li>
    <li><button class="btn acc" id="speak">🎤 2. 따라 읽기</button></li>
    <li><button class="btn ghost" id="ok">✓ 3. 잘 읽었어요</button></li></ol>
   <p class="note" id="alfb" aria-live="polite">듣기를 누르고 잘 들은 다음, 따라 읽기를 누르고 하이라이트에 맞춰 소리 내어 읽어요.${SR ? " 마이크를 허락하면 읽은 단어를 확인해 줘요." : ""}</p>
   <audio id="myvoice" controls hidden></audio>
   <div class="pghead"><button class="btn ghost" id="aprev" ${i ? "" : "disabled"}>← 이전 문장</button><div class="sdots alldots">${sens.map((_, k) => `<i class="${doneSet.has(k) ? "on" : ""} ${k === i ? "cur" : ""}"></i>`).join("")}</div><button class="btn ghost" id="anext" ${i < sens.length - 1 ? "" : "disabled"}>다음 문장 →</button></div>
  </section>`;
}
BIND.aloud = () => {
  const b = bookOf(V.book), sens = sentencesOf(b), i = Math.min(V.al, sens.length - 1), t = sens[i];
  $("#aback").onclick = () => go("book");
  $("#aprev").onclick = () => go("aloud", { al: i - 1 });
  $("#anext").onclick = () => go("aloud", { al: i + 1 });
  $$(".pagebox .w").forEach((el) => (el.onclick = () => openWord(el.dataset.w)));
  $("#listen").onclick = () => { stopAloud(); const ws = $$(".pagebox .w"); const u = say(t, 0.8); if (!u) return; const n = ++AL.n;
    u.onboundary = (e) => { if (AL.n !== n || e.name === "sentence") return; let hit = null; ws.forEach((w) => { if (+w.dataset.c <= e.charIndex) hit = w; }); ws.forEach((w) => w.classList.toggle("now", w === hit)); };
    u.onend = () => { if (AL.n === n) ws.forEach((w) => w.classList.remove("now")); }; };
  $("#speak").onclick = () => speakAlong(b, t);
  $("#ok").onclick = () => { stopAloud(); const p = S.books[b.id] || {}, set = new Set(p.aloudDone || []); set.add(i);
    const all = set.size >= sens.length;
    saveBook(b.id, { title: b.title, level: b.level, aloudDone: [...set], ...(all ? { steps: { ...(p.steps || {}), aloud: true } } : {}) });
    if (all && !p.steps?.aloud) { flash("모든 문장을 따라 읽었어요! 이제 5단계 북리포트를 써요."); goStep("report"); return; }
    const nx = sens.findIndex((_, k) => k > i && !set.has(k)); go("aloud", { al: nx >= 0 ? nx : Math.min(i + 1, sens.length - 1) }); };
};
function stopAloud() { AL.n++; clearTimeout(AL.t); try { AL.rec?.abort(); } catch {} AL.rec = null; try { if (AL.mr?.state === "recording") AL.mr.stop(); } catch {} try { speechSynthesis.cancel(); } catch {} $$(".pagebox .w.now").forEach((w) => w.classList.remove("now")); }
const norm = (w) => w.toLowerCase().replace(/[^a-z0-9']/g, "");
function guide(b, n) { // 소리 내어 읽을 속도로 단어를 하나씩 비춘다
  const ws = $$(".pagebox .w"); let k = 0; const ms = 60000 / Math.max(40, wpmOf(b.level, 1) * 0.9);
  const step = () => { if (AL.n !== n) return; ws.forEach((w, j) => w.classList.toggle("now", j === k)); if (k++ < ws.length) AL.t = setTimeout(step, ms * (ws[k - 1]?.textContent.length > 7 ? 1.3 : 1)); };
  step(); return ws.length * ms * 1.1 + 600;
}
async function speakAlong(b, t) {
  stopAloud(); const n = ++AL.n, fb = $("#alfb"), btn = $("#speak");
  const dur = guide(b, n);
  if (SR) {
    try {
      const r = new SR(); AL.rec = r; r.lang = "en-US"; r.interimResults = false; r.maxAlternatives = 3;
      btn.textContent = "🎤 듣고 있어요…"; fb.textContent = "하이라이트를 따라 소리 내어 읽어요.";
      r.onresult = (e) => {
        if (AL.n !== n) return;
        const heard = new Set([...e.results[0]].flatMap((a) => a.transcript.split(/\s+/).map(norm)));
        const ws = $$(".pagebox .w"); let ok = 0;
        ws.forEach((w) => { const hit = heard.has(norm(w.textContent)); w.classList.toggle("hit", hit); w.classList.toggle("miss", !hit); if (hit) ok++; });
        const pct = Math.round(ok / Math.max(1, ws.length) * 100);
        fb.textContent = pct >= 80 ? `아주 잘했어요! ${pct}% 맞게 들렸어요.` : pct >= 50 ? `좋아요! ${pct}%. 빨간 단어를 다시 연습해 봐요.` : `${pct}%만 들렸어요. 듣기를 한 번 더 하고 천천히 또박또박 읽어 봐요.`;
      };
      r.onerror = (e) => { if (AL.n === n) fb.textContent = e.error === "not-allowed" || e.error === "service-not-allowed" ? "이 화면에서는 마이크를 쓸 수 없어요. 하이라이트에 맞춰 소리 내어 읽고 ✓를 눌러요." : "잘 안 들렸어요. 다시 눌러서 읽어 봐요."; };
      r.onend = () => { btn.textContent = "🎤 2. 따라 읽기"; };
      r.start(); return;
    } catch { /* 녹음으로 넘어간다 */ }
  }
  if (navigator.mediaDevices?.getUserMedia && window.MediaRecorder) {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true }); if (AL.n !== n) { stream.getTracks().forEach((x) => x.stop()); return; }
      const mr = new MediaRecorder(stream), chunks = []; AL.mr = mr;
      mr.ondataavailable = (e) => chunks.push(e.data);
      mr.onstop = () => { stream.getTracks().forEach((x) => x.stop()); if (AL.url) URL.revokeObjectURL(AL.url); AL.url = URL.createObjectURL(new Blob(chunks)); const a = $("#myvoice"); if (a) { a.src = AL.url; a.hidden = false; } btn.textContent = "🎤 2. 따라 읽기"; fb.textContent = "내 목소리를 들어 보고, 원어민 듣기와 비교해 봐요."; };
      mr.start(); btn.textContent = "● 녹음 중…"; fb.textContent = "하이라이트를 따라 소리 내어 읽어요. 끝나면 녹음이 저절로 멈춰요.";
      AL.t2 = setTimeout(() => { if (mr.state === "recording") mr.stop(); }, dur + 800); return;
    } catch { /* 마이크 없음 */ }
  }
  fb.textContent = "하이라이트를 따라 소리 내어 읽어요. 다 읽었으면 ✓를 눌러요.";
}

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
  return `<h2>북리포트 워크북</h2><p class="lead">앞장에 이 레벨의 도서 목록이 들어가고, 고른 책마다 A4 한 장짜리 북리포트(제목 빈칸 · 단어 정리 빈 줄 · 이야기 구조 · 요약 빈칸 채우기)가 붙어요. 어떤 책에나 쓸 수 있는 빈 북리포트(이야기책용 · 정보책용)도 맨 뒤에 들어가요.</p>
  <div class="tools"><label for="wl">레벨</label><select id="wl">${DATA.levels.map((x) => `<option value="${x.id}" ${x.id === V.wbLevel ? "selected" : ""}>${esc(x.name)}</option>`).join("")}</select>
   <button class="btn acc" id="pr">인쇄하기 (A4)</button>${S.role === "teacher" ? `<label class="row" style="color:var(--ink)"><input type="checkbox" id="wkey" ${V.wbKey ? "checked" : ""} style="min-height:0;width:20px;height:20px"> 답안지 함께 넣기 (선생님용)</label><button class="btn ghost sm" id="keyonly">답안지만 인쇄</button>` : ""}<span class="note">인쇄 창에서 "PDF로 저장"을 고르면 파일로도 받을 수 있어요.</span></div>
  ${books.length ? `<div class="row" style="margin-bottom:8px"><b>북리포트를 넣을 책</b><span class="note">${sel.length}권 선택</span><button class="btn ghost sm" id="sdone">모든 단계 끝낸 책 고르기</button><button class="btn ghost sm" id="snone">모두 해제</button></div>
   <div class="pick">${books.map((b) => `<label><input type="checkbox" data-pick="${b.id}" ${V.wbSel.has(b.id) ? "checked" : ""}> <span class="en">${esc(b.title)}</span>${allDone(b.id) ? ' <span class="note">✓</span>' : ""}</label>`).join("")}</div>` : ""}
  <h3 style="font-size:20px;margin:20px 0 8px">미리보기</h3><div class="preview">${workbookHTML(l, books, sel, esc, S.role === "teacher" && V.wbKey)}</div>`;
}
BIND.wb = () => {
  $("#wl").onchange = (e) => { V.wbLevel = +e.target.value; V.wbSel = new Set(); render(); };
  $$("[data-pick]").forEach((c) => (c.onchange = () => { c.checked ? V.wbSel.add(c.dataset.pick) : V.wbSel.delete(c.dataset.pick); render(); }));
  $("#sdone") && ($("#sdone").onclick = () => { (DATA.books[V.wbLevel] || []).forEach((b) => { if (allDone(b.id)) V.wbSel.add(b.id); }); render(); });
  $("#snone") && ($("#snone").onclick = () => { V.wbSel = new Set(); render(); });
  $("#pr").onclick = () => { const l = levelOf(V.wbLevel), books = DATA.books[V.wbLevel] || []; $("#print").innerHTML = workbookHTML(l, books, books.filter((b) => V.wbSel.has(b.id)), esc, S.role === "teacher" && V.wbKey); window.print(); };
  $("#wkey") && ($("#wkey").onchange = (e) => { V.wbKey = e.target.checked; render(); });
  $("#keyonly") && ($("#keyonly").onclick = () => { const l = levelOf(V.wbLevel), sel = (DATA.books[V.wbLevel] || []).filter((b) => V.wbSel.has(b.id)); if (!sel.length) { flash("답안지를 뽑을 책을 먼저 골라 주세요."); return; } $("#print").innerHTML = sel.map((b) => answerPage(l, b, esc)).join(""); window.print(); });
};


/* ---------- 내 정보 ---------- */
function vMe() {
  const p = S.profile;
  return `<h2>내 정보</h2>
  <div class="stats"><div>모든 단계 끝낸 책<b>${Object.values(S.books).filter(doneRec).length}</b></div><div>공부하는 중<b>${Object.values(S.books).filter((b) => !doneRec(b)).length}</b></div><div>단어장<b>${Object.keys(S.words).length}</b></div><div>내 레벨<b>Lv.${p.level || 1}</b></div></div>
  <form id="lvf" class="card form" style="max-width:420px;margin-top:16px"><b>내 레벨</b><select id="lv">${DATA.levels.map((l) => `<option value="${l.id}" ${l.id === (p.level || 1) ? "selected" : ""}>${esc(l.name)}</option>`).join("")}</select><button class="btn" type="submit">저장</button><p class="msg" id="lmsg"></p></form>
  <form id="pwf" class="card form" style="max-width:420px;margin-top:16px"><b>숫자 4자리 바꾸기</b><label for="p0">지금 숫자</label><input id="p0" inputmode="numeric" maxlength="4" autocomplete="off"><label for="p1">새 숫자</label><input id="p1" inputmode="numeric" maxlength="4" autocomplete="off"><button class="btn" type="submit">바꾸기</button><p class="msg" id="pmsg"></p></form>
  <p class="note">기록은 이 기기의 이 브라우저에만 있어요. 브라우저의 방문 기록과 사이트 데이터를 지우면 기록도 지워져요.</p>`;
}
function updateProfile(id, patch) { const ps = profiles(), i = ps.findIndex((x) => x.id === id); if (i < 0) return null; ps[i] = { ...ps[i], ...patch }; saveProfiles(ps); return ps[i]; }
BIND.me = () => {
  $("#lvf").onsubmit = (e) => { e.preventDefault(); S.profile = updateProfile(S.profile.id, { level: +$("#lv").value }) || S.profile; V.level = S.profile.level; $("#lmsg").textContent = "저장했어요."; };
  $("#pwf").onsubmit = (e) => { e.preventDefault(); const m = $("#pmsg");
    if ($("#p0").value !== S.profile.pin) { m.textContent = "지금 숫자가 맞지 않아요."; return; }
    if (!/^\d{4}$/.test($("#p1").value)) { m.textContent = "새 숫자는 4자리로 적어 주세요."; return; }
    S.profile = updateProfile(S.profile.id, { pin: $("#p1").value }) || S.profile; m.textContent = "바꿨어요."; $("#p0").value = $("#p1").value = ""; };
};

/* ---------- 선생님: 이 기기의 학생 ---------- */
function vStudents() {
  const ss = profiles().map((p) => ({ ...p, st: statsOf(store.get(recKey(p.id), {})) }));
  return `<h2>이 기기의 학생</h2><p class="lead">이 기기(브라우저)에서 만든 학생 프로필과 기록이에요. 다른 기기의 기록은 여기에 나오지 않아요.</p>
  <div class="card scroll" style="margin-top:14px"><table class="t"><thead><tr><th>이름</th><th>레벨</th><th>다 읽음</th><th>읽는 중</th><th>단어</th><th>퀴즈</th><th>최근에 읽은 책</th><th>최근</th><th></th></tr></thead><tbody>
  ${ss.map((s) => `<tr><td>${esc(s.name)}</td><td>${s.level || 1}</td><td>${s.st.done}</td><td>${s.st.started - s.st.done}</td><td>${s.st.words}</td><td>${s.st.quizAvg != null ? s.st.quizAvg + "%" : "—"}</td><td class="en">${esc(s.st.lastTitle || "")}</td><td>${dateText(s.st.lastActive)}</td><td><button class="btn ghost sm" data-sid="${s.id}">자세히</button></td></tr>`).join("") || `<tr><td colspan="9" class="note">아직 이 기기에서 만든 학생이 없어요. 학생이 첫 화면에서 이름을 만들면 여기에 나와요.</td></tr>`}</tbody></table></div>`;
}
BIND.students = () => { $$("[data-sid]").forEach((b) => (b.onclick = () => go("student", { sid: b.dataset.sid }))); };
function vStudent() {
  const s = profiles().find((x) => x.id === V.sid); if (!s) return `<button class="btn ghost sm" id="sback">← 학생 목록</button><div class="empty">학생을 찾지 못했어요.</div>`;
  const rec = store.get(recKey(s.id), {}), st = statsOf(rec);
  const books = Object.entries(rec.books || {}).map(([id, b]) => ({ id, ...b })).sort((x, y) => (y.updatedAt || 0) - (x.updatedAt || 0));
  const words = Object.values(rec.words || {});
  return `<button class="btn ghost sm" id="sback">← 학생 목록</button><h2 style="margin-top:12px">${esc(s.name)}</h2>
  <div class="stats"><div>다 읽은 책<b>${st.done}</b></div><div>읽는 중<b>${st.started - st.done}</b></div><div>단어장<b>${st.words}</b></div><div>퀴즈 정답률<b>${st.quizAvg != null ? st.quizAvg + "%" : "—"}</b></div></div>
  <form id="ef" class="card row" style="margin-bottom:16px"><label for="el">레벨</label><select id="el">${DATA.levels.map((l) => `<option value="${l.id}" ${l.id === (s.level || 1) ? "selected" : ""}>Lv.${l.id}</option>`).join("")}</select>
   <label for="ep">새 숫자 4자리</label><input id="ep" inputmode="numeric" maxlength="4" style="width:90px" autocomplete="off" placeholder="그대로">
   <button class="btn sm" type="submit">저장</button><button class="btn ghost sm" type="button" id="sdel">학생 지우기</button><span class="msg" id="emsg"></span></form>
  <div class="two"><div class="card scroll"><b>읽은 책</b><table class="t"><thead><tr><th>책</th><th>레벨</th><th>① 눈으로</th><th>② 단어</th><th>③ 퀴즈</th><th>④ 소리내어</th><th>⑤ 북리포트</th></tr></thead><tbody>${books.map((b) => `<tr><td class="en">${esc(b.title || b.id)}</td><td>${b.level || lvOfBook(b.id)}</td><td>${b.done || b.steps?.eye ? "✓" : `${(b.page || 0) + 1}쪽까지`}</td><td>${b.steps?.word ? `✓${b.word ? ` (틀림 ${b.word.miss})` : ""}` : "—"}</td><td>${b.quiz ? `${b.quiz.score}/${b.quiz.total}` : "—"}</td><td>${b.steps?.aloud ? "✓" : b.aloudDone?.length ? `${b.aloudDone.length}문장` : "—"}</td><td>${b.report ? `<button class="btn ghost sm" data-rp="${esc(b.id)}">${b.steps?.report ? "✓ 보기" : "쓰는 중 · 보기"}</button>` : "—"}</td></tr>`).join("") || `<tr><td colspan="7" class="note">아직 읽은 책이 없어요.</td></tr>`}</tbody></table></div>
   <div class="card"><b>단어장 (${words.length})</b><p class="en" style="line-height:1.9">${words.map((w) => `${esc(w.word)} <span class="note">${esc(w.meaning)}</span>`).join(" · ") || '<span class="note">없음</span>'}</p></div></div>`;
}
BIND.student = () => {
  $("#sback").onclick = () => go("students");
  const s = profiles().find((x) => x.id === V.sid); if (!s) return;
  $$("[data-rp]").forEach((el) => (el.onclick = async () => { const id = el.dataset.rp, r = store.get(recKey(s.id), {}).books?.[id]?.report; await ensureBooks(lvOfBook(id)); const b = bookOf(id); if (b && r) printMine(b, { ...r, name: s.name }); }));
  $("#ef").onsubmit = (e) => { e.preventDefault(); const pin = $("#ep").value.trim(), m = $("#emsg");
    if (pin && !/^\d{4}$/.test(pin)) { m.textContent = "숫자는 4자리로 적어 주세요."; return; }
    updateProfile(s.id, pin ? { level: +$("#el").value, pin } : { level: +$("#el").value }); m.textContent = "저장했어요."; $("#ep").value = ""; };
  $("#sdel").onclick = () => { if (!confirm(`${s.name} 학생의 프로필과 기록을 이 기기에서 지울까요? 되돌릴 수 없어요.`)) return;
    saveProfiles(profiles().filter((x) => x.id !== s.id)); store.del(recKey(s.id)); go("students"); };
};

start().catch(() => { $("#app").innerHTML = '<div class="wrap"><div class="empty">책 목록을 불러오지 못했어요. 새로고침해 주세요.</div></div>'; });
