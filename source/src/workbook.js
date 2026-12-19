// 인쇄용 북리포트 (A4). 화면 미리보기와 인쇄가 같은 HTML을 쓴다.
// 북리포트는 책 한 권에 A4 한 장: 제목 빈칸 · 단어 정리 빈 줄 · 이야기 구조 · 요약 빈칸 채우기.

function front(l, books, esc) {
  const recs = l.recs.map((r) => `<tr><td></td><td class="en">${esc(r.title)}</td><td class="en">${esc(r.author)}</td><td></td></tr>`).join("");
  return `<div class="wbpage"><span class="lvtag" style="background:${l.color}">${esc(l.name)}</span><h1 style="margin-top:8px">영어 원서 북리포트 워크북</h1>
  <div class="fld"><span>이름:</span><span>반:</span><span>시작한 날:</span></div>
  <p style="font-size:13px;margin:4px 0">권장 학년 ${esc(l.grade)} · 미국 Grade ${esc(l.us)} · GRL ${esc(l.grl)} · Lexile ${esc(l.lexile)} · AR ${esc(l.ar)} · 단어 수 ${esc(l.words)}</p>
  <p style="font-size:13px;margin:4px 0">학습 순서: ① 눈으로 읽기 → ② 단어 매칭 → ③ 퀴즈 풀기 → ④ 소리내어 따라 읽기 → ⑤ 북리포트</p>
  ${books.length ? `<h2 style="margin-top:12px">이 단계 도서 목록 (앱 수록 ${books.length}권)</h2><p style="font-size:12px;margin:0 0 6px">①~⑤를 마친 책에 ✓ 하고 날짜를 적어요.</p>
   <div class="cols">${books.map((b, i) => `<div>□ ${i + 1}. <span class="en">${esc(b.title)}</span> <span style="color:#8a92a3">____/____</span></div>`).join("")}</div>` : ""}
  <h2 style="margin-top:14px">함께 읽을 원서</h2>
  <table><thead><tr><th style="width:6%">✓</th><th>책 제목</th><th style="width:28%">지은이</th><th style="width:16%">읽은 날</th></tr></thead><tbody>${recs}${Array.from({ length: 4 }, () => "<tr><td>&nbsp;</td><td></td><td></td><td></td></tr>").join("")}</tbody></table>
  <p style="font-size:11px;color:#5b6476">레벨 기준: 영어 원서 레벨 연계표. 추천 원서의 레벨은 대략적인 참고값이에요. 빈 줄에는 선생님이나 부모님이 고른 책을 적어요.</p></div>`;
}

const blank = (w) => `<span class="blank" style="min-width:${w}mm"></span>`;

// b가 없으면 어떤 책에나 쓰는 빈 북리포트. nonfiction이면 정보책용 구조를 쓴다.
export function reportPage(l, b, esc, nonfiction = b?.genre === "nonfiction", fill = null) {
  const fv = (t) => (t ? `<span class="ans">${esc(t)}</span>` : "");
  const rows = (b?.level || l?.id || 3) <= 2 ? 8 : 10;
  const struct = nonfiction
    ? [["Topic", "무엇에 관한 책인가요?"], ["Fact 1", "알게 된 사실 하나"], ["Fact 2", "알게 된 사실 둘"], ["Fact 3", "알게 된 사실 셋"]]
    : [["Characters", "등장인물 (누가)"], ["Setting", "배경 (언제, 어디서)"], ["Problem", "문제 (무슨 일이 생겼나요)"], ["Solution", "해결 (어떻게 되었나요)"]];
  const summary = nonfiction
    ? [`This book is about ${blank(70)}.`, `First, I learned that ${blank(80)}.`, `I also learned that ${blank(84)}.`, `The most interesting fact is ${blank(72)}.`, `I want to know more about ${blank(72)}.`]
    : [`This story is about ${blank(80)}.`, `At the beginning, ${blank(86)}.`, `Then, ${blank(104)}.`, `In the end, ${blank(94)}.`, `I think the story was ${blank(40)} because ${blank(46)}.`];
  return `<div class="wbpage report">
  <div class="rhead"><span class="lvtag" style="background:${l?.color || "#555"}">${esc(l?.name || "")}</span><b class="en">BOOK REPORT</b><span class="rid">${b ? esc(b.id) : ""}</span></div>
  <div class="fld"><span>Name 이름: ${fill?.name ? esc(fill.name) : ""}</span><span>Date 날짜:</span></div>
  <div class="rtitle"><b class="en">Title</b><span class="rline">${fill && b ? fv(b.title) : ""}</span></div>
  <h2><span class="en">My Words</span> 단어 정리</h2>
  <table class="wtab"><thead><tr><th style="width:5%">#</th><th style="width:26%">Word 단어</th><th>Meaning 뜻</th><th style="width:5%">#</th><th style="width:26%">Word 단어</th><th>Meaning 뜻</th></tr></thead>
   <tbody>${Array.from({ length: rows / 2 }, (_, i) => { const a = fill?.words?.[i] || [], c = fill?.words?.[i + rows / 2] || []; return `<tr><td>${i + 1}</td><td>${fv(a[0])}</td><td>${fv(a[1])}</td><td>${i + 1 + rows / 2}</td><td>${fv(c[0])}</td><td>${fv(c[1])}</td></tr>`; }).join("")}</tbody></table>
  <h2><span class="en">${nonfiction ? "What I Learned" : "Story Structure"}</span> ${nonfiction ? "정보 정리" : "이야기 구조"}</h2>
  <div class="g2">${struct.map(([en, ko], i) => `<div class="box sbox"><b><span class="en">${en}</span> <small>${ko}</small></b>${fill ? `<p class="en">${fv(fill.s?.[i])}</p>` : ""}</div>`).join("")}</div>
  <h2><span class="en">Summary</span> 요약 빈칸 채우기</h2>
  <div class="sum en">${fill ? STARTS[nonfiction ? "non" : "fic"].map((st, i) => `<p>${esc(st)} ${fill.sum?.[i] ? fv(fill.sum[i]) : blank(60)}</p>`).join("") : summary.map((x) => `<p>${x}</p>`).join("")}</div>
  <div class="fld" style="margin-top:8px"><span>My rating 내 점수 ☆ ☆ ☆ ☆ ☆</span><span>Checked 확인:</span></div></div>`;
}

// 답안지: 북리포트와 같은 틀에 모범 답안을 채운다. 이야기 구조·요약은 예시 답안이에요.
const STARTS = { fic: ["This story is about", "At the beginning,", "Then,", "In the end,", "I think the story was"], non: ["This book is about", "First, I learned that", "I also learned that", "The most interesting fact is", "I want to know more about"] };
function autoChars(b) { // 모범 답안이 없는 책: 본문에서 자주 나오는 이름을 찾는다
  const c = {}, skip = new Set("I The A An And But Then So He She It They We You His Her My Our Their This That What When Where Why How Who Mom Dad Yes No Oh Now One Next Look Here There Mr Mrs Ms Dr".split(" "));
  for (const p of b.pages) for (const m of p.matchAll(/(?<=[a-z,;:] |["“])([A-Z][a-z]+)/g)) if (!skip.has(m[1])) c[m[1]] = (c[m[1]] || 0) + 1;
  return Object.entries(c).filter(([, n]) => n >= 2).sort((x, y) => y[1] - x[1]).slice(0, 4).map(([w]) => w).join(", ");
}
const firstSen = (t) => (t.match(/[^.!?]+[.!?]+/) || [t])[0].trim();
const lastSen = (t) => { const s = t.match(/[^.!?]+[.!?]+["”’]?/g) || [t]; return s[s.length - 1].trim(); };
// 화면 북리포트와 답안지가 함께 쓰는 예시 답안
export function answerParts(b) {
  const non = b.genre === "nonfiction", A = b.answer;
  return { non, auto: !A, starts: STARTS[non ? "non" : "fic"],
    sv: A ? A.slice(0, 4) : non ? [b.title, "", "", ""] : [autoChars(b), "", "", ""],
    sum: A ? A.slice(4) : ["", firstSen(b.pages[0]), "", lastSen(b.pages[b.pages.length - 1]), ""] };
}
export function answerPage(l, b, esc) {
  const { non, auto, sv, sum } = answerParts(b);
  const struct = non ? ["Topic", "Fact 1", "Fact 2", "Fact 3"] : ["Characters", "Setting", "Problem", "Solution"];
  const vs = b.vocab.slice(0, (b.level || 3) <= 2 ? 8 : 10), half = Math.ceil(vs.length / 2);
  const ans = (t) => (t ? `<span class="ans">${esc(t)}</span>` : "");
  const L = ["a", "b", "c", "d"];
  return `<div class="wbpage report key">
  <div class="rhead"><span class="lvtag" style="background:${l?.color || "#555"}">${esc(l?.name || "")}</span><b class="en">ANSWER KEY <small>답안지</small></b><span class="rid">${esc(b.id)}</span></div>
  <div class="rtitle"><b class="en">Title</b><span class="rline ans">${esc(b.title)}</span></div>
  <h2><span class="en">My Words</span> 단어 정리 <small class="note">이 책의 핵심 단어 예시 (학생이 고른 다른 단어도 맞아요)</small></h2>
  <table class="wtab"><thead><tr><th style="width:5%">#</th><th style="width:26%">Word 단어</th><th>Meaning 뜻</th><th style="width:5%">#</th><th style="width:26%">Word 단어</th><th>Meaning 뜻</th></tr></thead>
   <tbody>${Array.from({ length: half }, (_, i) => { const a = vs[i], c = vs[i + half]; return `<tr><td>${i + 1}</td><td>${a ? ans(a.word) : ""}</td><td>${a ? ans(a.meaning_ko) : ""}</td><td>${i + 1 + half}</td><td>${c ? ans(c.word) : ""}</td><td>${c ? ans(c.meaning_ko) : ""}</td></tr>`; }).join("")}</tbody></table>
  <h2><span class="en">${non ? "What I Learned" : "Story Structure"}</span> ${non ? "정보 정리" : "이야기 구조"} <small class="note">예시 답안</small></h2>
  <div class="g2">${struct.map((en, i) => `<div class="box sbox"><b class="en">${en}</b><p class="en">${ans(sv[i])}</p></div>`).join("")}</div>
  ${auto && b.summary_ko ? `<p class="kref"><b>줄거리 참고</b> ${esc(b.summary_ko)}</p>` : ""}
  <h2><span class="en">Summary</span> 요약 <small class="note">예시 답안</small></h2>
  <div class="sum en">${STARTS[non ? "non" : "fic"].map((st, i) => `<p>${esc(st)} ${sum[i] ? ans(sum[i]) : '<span class="blank" style="min-width:60mm"></span>'}</p>`).join("")}</div>
  <p class="kq"><b>앱 퀴즈 정답</b> ${b.quiz.map((q, i) => `${i + 1}-${L[q.answer]}`).join("  ")}</p></div>`;
}

export function workbookHTML(l, books, selected, esc, withKey = false) {
  return front(l, books, esc) + selected.map((b) => reportPage(l, b, esc) + (withKey ? answerPage(l, b, esc) : "")).join("")
    + reportPage(l, null, esc, false) + reportPage(l, null, esc, true);
}
