// 직접 쓴 책(scripts/work/hand/*.txt)을 검사해서 scripts/work/generated.json 에 넣는다.
// 그 다음 `node scripts/generate-books.mjs write` 가 레벨별 JSON을 만든다.
//
// 형식 (책 하나):
//   === Title | motif | fiction
//   S: 한국어 줄거리
//   F: 한국어 학습 포인트
//   P: 한 쪽 본문            (P: 줄 하나가 한 쪽)
//   V: word=뜻; word=뜻
//   Q: c | Question? | 보기 | *정답 | 보기     (c=내용, v=어휘; *가 정답)
//   T: 생각 질문 1 || 생각 질문 2
//   A: 답안 9칸 (등장인물/주제 || 배경/사실1 || 문제/사실2 || 해결/사실3 || 요약1 || 요약2 || 요약3 || 요약4 || 요약5)
//   G: 주제 (scripts/topics.mjs 의 TOPICS 중 하나, 없으면 자동 분류)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { SPECS, MOTIFS } from "./specs.mjs";
import { TOPICS } from "./topics.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const HAND = path.join(here, "work", "hand");
const GEN = path.join(here, "work", "generated.json");
const words = (t) => t.match(/[A-Za-z]+(?:'[A-Za-z]+)?/g) || [];

const SIGHT = new Set("a the is it in on and to i you he she we my his her has can see said was look like go up not no yes of for be me so do too".split(" "));
const L1PAST = new Set("had sat ran got hid did fed fit hit met".split(" "));
function l1Bad(text) { // 단모음 해독 가능 단어인지 대략 확인 (경고만)
  const bad = new Set();
  for (const raw of words(text)) {
    const w = raw.toLowerCase().replace(/'s$/, "");
    if (SIGHT.has(w) || L1PAST.has(w)) continue;
    const v = w.replace(/^y/, "j").match(/[aeiouy]+/g) || [];
    const ok = v.length === 1 && v[0].length === 1 && v[0] !== "y" && !/(sh|ch|th|wh|ng|ph)/.test(w) && !/e$/.test(w) && !/(ar|er|ir|or|ur)/.test(w);
    if (!ok) bad.add(w);
  }
  return [...bad];
}

function parse(txt, file) {
  const books = [];
  let b = null;
  for (const line of txt.split("\n")) {
    const s = line.trim();
    if (!s) continue;
    if (s.startsWith("===")) {
      const [title, motif, genre] = s.slice(3).split("|").map((x) => x.trim());
      b = { title, motif, genre: genre || "fiction", summary_ko: "", focus_ko: "", pages: [], vocab: [], quiz: [], think_ko: [], file };
      books.push(b);
      continue;
    }
    if (!b) continue;
    const tag = s.slice(0, 2), body = s.slice(2).trim();
    if (tag === "S:") b.summary_ko = body;
    else if (tag === "F:") b.focus_ko = body;
    else if (tag === "P:") b.pages.push(body);
    else if (tag === "V:") for (const pair of body.split(";")) { const [w, m] = pair.split("="); if (w && m) b.vocab.push({ word: w.trim(), meaning_ko: m.trim() }); }
    else if (tag === "Q:") {
      const [t, q, ...opts] = body.split("|").map((x) => x.trim());
      const answer = opts.findIndex((o) => o.startsWith("*"));
      b.quiz.push({ type: t === "v" ? "vocabulary" : "comprehension", question: q, options: opts.map((o) => o.replace(/^\*/, "").trim()), answer });
    } else if (tag === "G:") b.topic = body;
    else if (tag === "A:") b.answer = body.split("||").map((x) => x.trim());
    else if (tag === "T:") b.think_ko = body.split("||").map((x) => x.trim()).filter(Boolean);
    else if (b.pages.length) b.pages[b.pages.length - 1] += " " + s; // 줄이 이어지면 같은 쪽
  }
  return books;
}

function validate(lv, b) {
  const sp = SPECS[lv], errs = [];
  const text = b.pages.join(" "), n = words(text).length;
  if (!b.title) errs.push("제목 없음");
  if (!MOTIFS.includes(b.motif)) errs.push(`모티프 ${b.motif}`);
  if (b.pages.length < sp.pages[0] - 1 || b.pages.length > sp.pages[1] + 2) errs.push(`쪽 수 ${b.pages.length}`);
  if (n < sp.words[0] * 0.85 || n > sp.words[1]) errs.push(`단어 수 ${n}`); // 상한은 레벨 기준표 단어 수 그대로
  const lower = " " + text.toLowerCase().replace(/[^a-z']+/g, " ") + " ";
  const miss = b.vocab.filter((v) => !v.word.toLowerCase().split(/[\s-]+/).every((p) => [" ", "'", "s ", "es ", "ed ", "d ", "ing ", "ped ", "ping ", "ted ", "ting ", "ged ", "ging ", "ned ", "ning ", "bed ", "bing ", "ped "].some((x) => lower.includes(" " + p + x)) || (p.endsWith("e") && lower.includes(" " + p.slice(0, -1) + "ing ")) || (p.endsWith("y") && (lower.includes(" " + p.slice(0, -1) + "ies ") || lower.includes(" " + p.slice(0, -1) + "ied ")))));
  if (miss.length) errs.push(`본문에 없는 핵심 단어: ${miss.map((v) => v.word).join(", ")}`);
  if (b.vocab.length < sp.vocab - 3) errs.push(`핵심 단어 ${b.vocab.length}개`);
  const comp = b.quiz.filter((q) => q.type === "comprehension").length, voc = b.quiz.length - comp;
  if (comp < sp.comp - 1 || voc < sp.voc - 1) errs.push(`퀴즈 ${comp}+${voc}`);
  for (const q of b.quiz) {
    if (q.options.length < 3 || q.answer < 0) errs.push(`정답 표시 없음: ${q.question}`);
    if (new Set(q.options.map((o) => o.toLowerCase())).size !== q.options.length) errs.push(`보기 중복: ${q.question}`);
  }
  if (b.think_ko.length < 1) errs.push("생각 질문 없음");
  if (!b.summary_ko) errs.push("줄거리 없음");
  if (b.answer && b.answer.length !== 9) errs.push(`답안 칸 ${b.answer.length}`);
  if (b.topic && !TOPICS.includes(b.topic)) errs.push(`주제 ${b.topic}`);
  return { errs, n };
}

const files = fs.existsSync(HAND) ? fs.readdirSync(HAND).filter((f) => /^L\d-\d+\.txt$/.test(f)).sort() : [];
const gen = {};
const count = {}, bad = [];
for (const f of files) {
  const lv = Number(f[1]);
  for (const b of parse(fs.readFileSync(path.join(HAND, f), "utf8"), f)) {
    count[lv] = (count[lv] || 0) + 1;
    const id = `L${lv}-${String(count[lv]).padStart(3, "0")}`;
    const { errs, n } = validate(lv, b);
    const warn = lv === 1 ? l1Bad(b.pages.join(" ")) : [];
    if (warn.length) console.log(`  ${id} ${b.title}: 단모음 규칙 밖 단어 ${warn.join(", ")}`);
    if (errs.length) { bad.push(`${f} ${id} "${b.title}": ${errs.join(" / ")}`); continue; }
    gen[id] = { id, level: lv, title: b.title, motif: b.motif, genre: b.genre, focus: b.focus_ko, summary_ko: b.summary_ko,
      pages: b.pages, vocab: b.vocab, quiz: b.quiz, think_ko: b.think_ko.slice(0, 2), words: n, ...(b.topic ? { topic: b.topic } : {}), ...(b.answer ? { answer: b.answer } : {}) };
  }
}
fs.writeFileSync(GEN, JSON.stringify(gen, null, 1));
console.log("레벨별 통과:", Object.entries(count).map(([lv, c]) => `L${lv} ${Object.values(gen).filter((b) => b.level == lv).length}/${c}`).join(", "));
if (bad.length) { console.log("검사 실패:\n" + bad.join("\n")); process.exitCode = 1; }
