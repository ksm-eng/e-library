// 책 생성기: Claude API Message Batches(일반 호출의 절반 가격)로 레벨 1–7 책을 만든다.
//
//   npm run books:estimate   예상 비용 보기 (API 호출 없음)
//   npm run books:pilot      레벨마다 1권씩 바로 만들어 품질·실제 비용 확인
//   npm run books:all        남은 책 전부를 배치로 보내고, 끝날 때까지 기다린 뒤 저장
//   npm run books:status     보낸 배치 진행 상황
//   npm run books:collect    끝난 배치 결과 받아서 저장 (all이 중간에 멈췄을 때)
//   npm run books:retry      검사에 떨어진 책만 다시 생성
//
// 필요: ANTHROPIC_API_KEY 환경 변수 (또는 `ant auth login`).
// 옵션: --levels 1,2,3   --model claude-opus-5-5   --yes (확인 질문 건너뛰기)
import Anthropic from "@anthropic-ai/sdk";
import fs from "node:fs";
import path from "node:path";
import readline from "node:readline/promises";
import { fileURLToPath } from "node:url";
import { SPECS, SYSTEM, plan, bookSchema, userPrompt } from "./specs.mjs";
import { topicOf } from "./topics.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(here, "..");
const WORK = path.join(here, "work");
const OUT = path.join(ROOT, "public", "data", "books");
fs.mkdirSync(WORK, { recursive: true });
fs.mkdirSync(OUT, { recursive: true });

const args = process.argv.slice(2);
const cmd = args[0] || "help";
const opt = (name, def) => { const i = args.indexOf("--" + name); return i >= 0 ? args[i + 1] : def; };
const YES = args.includes("--yes");
const MODEL = opt("model", "claude-opus-5-5");
const EFFORT = opt("effort", "medium");
const LEVELS = (opt("levels", "1,2,3,4,5,6,7")).split(",").map(Number).filter((n) => SPECS[n]);

// Opus 5.5 가격 ($ / 100만 토큰). 배치는 50% 할인.
const PRICE = { "claude-opus-5-5": [4, 20], "claude-sonnet-5-5": [2, 10], "claude-haiku-5-5": [0.1, 0.5] };

const STATE = path.join(WORK, "state.json");
const GEN = path.join(WORK, "generated.json"); // id -> book (검사 통과)
const FAIL = path.join(WORK, "failed.json");   // id -> 이유
const USAGE = path.join(WORK, "usage.json");
const load = (f, d) => { try { return JSON.parse(fs.readFileSync(f, "utf8")); } catch { return d; } };
const save = (f, v) => fs.writeFileSync(f, JSON.stringify(v, null, 1));

let client;
function api() { return (client ??= new Anthropic()); }

function params(item) {
  return {
    model: MODEL,
    max_tokens: 16000,
    system: SYSTEM,
    output_config: { effort: EFFORT, format: { type: "json_schema", schema: bookSchema(item.level) } },
    messages: [{ role: "user", content: userPrompt(item) }],
  };
}

// ---------- 검사 ----------
const words = (t) => t.match(/[A-Za-z]+(?:'[A-Za-z]+)?/g) || [];
export function validate(item, b) {
  const sp = SPECS[item.level], errs = [];
  if (!b || typeof b !== "object") return ["JSON 아님"];
  const text = (b.pages || []).join(" ");
  const n = words(text).length;
  if (!b.title?.trim()) errs.push("제목 없음");
  if (b.pages.length < sp.pages[0] - 1 || b.pages.length > sp.pages[1] + 2) errs.push(`쪽 수 ${b.pages.length}`);
  if (n < sp.words[0] * 0.85 || n > sp.words[1]) errs.push(`단어 수 ${n}`);
  if (b.pages.some((p) => !p.trim())) errs.push("빈 쪽");
  const lower = " " + text.toLowerCase().replace(/[^a-z']+/g, " ") + " ";
  const miss = b.vocab.filter((v) => {
    const w = v.word.toLowerCase().trim();
    return !(w.split(/\s+/).every((p) => lower.includes(" " + p)));
  });
  if (miss.length > 1) errs.push(`본문에 없는 핵심 단어: ${miss.map((v) => v.word).join(", ")}`);
  b.vocab = b.vocab.filter((v) => !miss.includes(v)); // 하나쯤 빠진 단어는 그냥 뺀다
  if (b.vocab.length < sp.vocab - 3) errs.push(`핵심 단어 ${b.vocab.length}개`);
  const comp = b.quiz.filter((q) => q.type === "comprehension").length, voc = b.quiz.length - comp;
  if (comp < sp.comp - 1 || voc < sp.voc - 1) errs.push(`퀴즈 ${comp}+${voc}`);
  for (const q of b.quiz) {
    if (q.options.length < 3 || q.answer < 0 || q.answer >= q.options.length) errs.push("퀴즈 정답 번호 오류");
    if (new Set(q.options.map((o) => o.trim().toLowerCase())).size !== q.options.length) errs.push("퀴즈 보기 중복");
  }
  if (!Array.isArray(b.think_ko) || b.think_ko.length < 1) errs.push("생각 질문 없음");
  return [...new Set(errs)];
}

function finalize(item, b) {
  return { id: item.id, level: item.level, title: b.title.trim(), motif: b.motif, genre: b.genre, focus: b.focus_ko, summary_ko: b.summary_ko,
    pages: b.pages.map((p) => p.trim()), vocab: b.vocab, quiz: b.quiz, think_ko: b.think_ko.slice(0, 2), words: words(b.pages.join(" ")).length };
}

function parseMessage(msg) {
  if (msg.stop_reason === "refusal") return { err: "거절됨" };
  if (msg.stop_reason === "max_tokens") return { err: "길이 초과" };
  const t = msg.content.find((c) => c.type === "text");
  if (!t) return { err: "텍스트 없음" };
  try { return { book: JSON.parse(t.text) }; } catch { return { err: "JSON 오류" }; }
}

function addUsage(u) {
  const s = load(USAGE, { input: 0, output: 0, batchInput: 0, batchOutput: 0 });
  if (u.batch) { s.batchInput += u.input_tokens; s.batchOutput += u.output_tokens; } else { s.input += u.input_tokens; s.output += u.output_tokens; }
  save(USAGE, s);
}
function spent() {
  const s = load(USAGE, { input: 0, output: 0, batchInput: 0, batchOutput: 0 }), [pi, po] = PRICE[MODEL] || PRICE["claude-opus-5-5"];
  return (s.input * pi + s.output * po + (s.batchInput * pi + s.batchOutput * po) / 2) / 1e6;
}

// 이미 만든 책의 북리포트 모범 답안: scripts/work/answers/*.txt 의 "ID :: 9칸" 줄
function loadAnswers() {
  const dir = path.join(WORK, "answers"), out = {};
  if (!fs.existsSync(dir)) return out;
  for (const f of fs.readdirSync(dir).filter((f) => f.endsWith(".txt")))
    for (const line of fs.readFileSync(path.join(dir, f), "utf8").split("\n")) {
      const m = line.match(/^(L\d-\d{3})\s*::\s*(.+)$/); if (!m) continue;
      const a = m[2].split("||").map((x) => x.trim()); if (a.length === 9) out[m[1]] = a; else console.log(`  답안 칸 수 오류 ${m[1]}: ${a.length}`);
    }
  return out;
}

// ---------- 쪽 나누기: 레벨에 맞게 한 쪽의 문장 수를 줄인다 ----------
// 1단계는 한 쪽에 한 문장, 위로 갈수록 조금씩 늘린다. 원래 쪽의 경계는 그대로 둔다.
const PAGE_MAX = { 1: [1, 12], 2: [2, 16], 3: [2, 22], 4: [3, 34], 5: [3, 44], 6: [4, 60], 7: [4, 70] }; // [문장 수, 단어 수]
const ABBR = /(?:^|[\s"“(])(?:Mr|Mrs|Ms|Dr|St|Jr|Sr|vs|etc|U\.S|[A-Z])\.$/;
export function sentences(p) {
  const out = []; let cur = "";
  for (const part of p.trim().split(/(?<=[.!?]["”’)]?)\s+(?=["“(]?[A-Z0-9])/)) {
    cur = cur ? cur + " " + part : part;
    if (!ABBR.test(cur)) { out.push(cur); cur = ""; }
  }
  if (cur) out.push(cur);
  return out;
}
export function repage(pages, lv) {
  const [ms, mw] = PAGE_MAX[lv] || [4, 70], out = [];
  for (const p of pages) {
    let page = [], n = 0;
    for (const s of sentences(p)) {
      const w = s.split(/\s+/).length;
      const tiny = w <= 2 && n + w <= mw; // "Yes!" 같은 아주 짧은 문장은 앞 문장에 붙인다
      if (page.length && !tiny && (page.length >= ms || n + w > mw)) { out.push(page.join(" ")); page = []; n = 0; }
      page.push(s); n += w;
    }
    if (page.length) out.push(page.join(" "));
  }
  return out;
}

// ---------- 결과 저장: 레벨별 JSON (손으로 쓴 책 + 생성한 책) ----------
function writeLevels() {
  const gen = load(GEN, {}), hand = load(path.join(WORK, "handwritten.json"), []);
  const seen = new Set(), over = load(path.join(WORK, "topics-override.json"), {}), index = [], ans = loadAnswers();
  for (let lv = 1; lv <= 7; lv++) {
    const list = [...hand.filter((b) => b.level === lv && lv <= 3), // 4–7레벨의 손으로 쓴 책은 연계표 단어 수보다 짧아서 뺀다
       ...Object.values(gen).filter((b) => b.level === lv).sort((a, b) => a.id.localeCompare(b.id))];
    for (const b of list) { // 같은 레벨에 제목이 겹치면 번호를 붙인다
      let t = b.title, k = 2; while (seen.has(lv + t.toLowerCase())) t = `${b.title} ${k++}`; b.title = t; seen.add(lv + t.toLowerCase());
    }
    for (const b of list) { b.pages = repage(b.pages, lv); if (!b.answer && ans[b.id]) b.answer = ans[b.id]; b.topic = topicOf(b, over); index.push({ id: b.id, level: lv, title: b.title, motif: b.motif, genre: b.genre, topic: b.topic, words: b.words, pages: b.pages.length }); }
    save(path.join(OUT, `level-${lv}.json`), list);
    console.log(`  level-${lv}.json: ${list.length}권`);
  }
  save(path.join(OUT, "index.json"), index);
  const c = {}; for (const b of index) c[b.topic] = (c[b.topic] || 0) + 1; console.log("  주제:", c);
}

async function confirm(q) {
  if (YES) return true;
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  const a = await rl.question(q + " (y/N) "); rl.close();
  return /^y/i.test(a.trim());
}

function todo(onlyFailed) {
  const gen = load(GEN, {}), fail = load(FAIL, {}), st = load(STATE, { batches: [] });
  const pending = new Set(st.batches.filter((b) => !b.collected).flatMap((b) => b.ids));
  return plan().filter((it) => LEVELS.includes(it.level) && !gen[it.id] && !pending.has(it.id) && (!onlyFailed || fail[it.id]));
}

function estimate(items) {
  const [pi, po] = PRICE[MODEL] || PRICE["claude-opus-5-5"];
  let i = 0, o = 0;
  for (const it of items) {
    const sp = SPECS[it.level];
    i += 1400;
    o += ((sp.words[0] + sp.words[1]) / 2) * 1.45 + sp.vocab * 25 + (sp.comp + sp.voc) * 60 + 400 + 1500; // 본문 + 단어 + 퀴즈 + 기타 + 생각(thinking) 여유
  }
  const usd = (i * pi + o * po) / 1e6 / 2;
  return { n: items.length, i: Math.round(i), o: Math.round(o), low: usd * 0.7, high: usd * 1.4 };
}
const fmt = (x) => "$" + x.toFixed(2);

// ---------- 명령 ----------
async function cmdEstimate() {
  const items = todo();
  const e = estimate(items);
  console.log(`모델 ${MODEL}, 배치(50% 할인)\n남은 책 ${e.n}권 · 예상 입력 ${e.i.toLocaleString()} 토큰 · 출력 ${e.o.toLocaleString()} 토큰`);
  console.log(`예상 비용: 약 ${fmt(e.low)} – ${fmt(e.high)} (실제 비용은 pilot으로 확인하세요)`);
  for (const lv of LEVELS) { const x = estimate(items.filter((t) => t.level === lv)); if (x.n) console.log(`  LEVEL ${lv}: ${x.n}권 ≈ ${fmt((x.low + x.high) / 2)}`); }
  return e;
}

async function cmdPilot() {
  const items = LEVELS.map((lv) => plan().find((it) => it.level === lv && !load(GEN, {})[it.id])).filter(Boolean);
  console.log(`시험 생성: ${items.map((i) => i.id).join(", ")} (배치 아님, 바로 생성)`);
  const before = spent();
  await Promise.all(items.map(async (it) => {
    try {
      const msg = await api().messages.stream(params(it)).finalMessage();
      addUsage(msg.usage);
      const { book, err } = parseMessage(msg);
      const errs = err ? [err] : validate(it, book);
      if (errs.length) { console.log(`  ✗ ${it.id}: ${errs.join(" / ")}`); const f = load(FAIL, {}); f[it.id] = errs; save(FAIL, f); return; }
      const g = load(GEN, {}); g[it.id] = finalize(it, book); save(GEN, g);
      console.log(`  ✓ ${it.id} "${book.title}" ${g[it.id].words}단어, 출력 ${msg.usage.output_tokens} 토큰`);
    } catch (e) { console.log(`  ✗ ${it.id}: ${e.message}`); }
  }));
  const cost = spent() - before;
  console.log(`\n시험 생성 비용(정가): ${fmt(cost)}. 배치로 하면 권당 약 ${fmt(cost / 2 / Math.max(items.length, 1))}.`);
  writeLevels();
  console.log("public/data/books/ 에서 결과를 확인하거나 npm run dev 로 사이트에서 읽어 보세요.");
}

async function submit(items) {
  if (!items.length) { console.log("보낼 책이 없어요."); return; }
  const st = load(STATE, { batches: [] });
  for (let k = 0; k < items.length; k += 500) {
    const chunk = items.slice(k, k + 500);
    const b = await api().messages.batches.create({ requests: chunk.map((it) => ({ custom_id: it.id, params: params(it) })) });
    st.batches.push({ id: b.id, ids: chunk.map((i) => i.id), created: new Date().toISOString(), collected: false });
    save(STATE, st);
    console.log(`배치 ${b.id}: ${chunk.length}권 보냄`);
  }
}

async function collect(wait) {
  const st = load(STATE, { batches: [] });
  for (const rec of st.batches.filter((b) => !b.collected)) {
    let b = await api().messages.batches.retrieve(rec.id);
    while (wait && b.processing_status !== "ended") {
      const c = b.request_counts;
      process.stdout.write(`\r배치 ${rec.id}: 처리 중 ${c.processing}, 완료 ${c.succeeded}, 오류 ${c.errored}   `);
      await new Promise((r) => setTimeout(r, 60_000));
      b = await api().messages.batches.retrieve(rec.id);
    }
    if (b.processing_status !== "ended") { console.log(`배치 ${rec.id}: 아직 처리 중 (${b.request_counts.processing}권 남음)`); continue; }
    const gen = load(GEN, {}), fail = load(FAIL, {}), byId = Object.fromEntries(plan().map((p) => [p.id, p]));
    let ok = 0, bad = 0;
    for await (const r of await api().messages.batches.results(rec.id)) {
      const it = byId[r.custom_id];
      if (r.result.type !== "succeeded") { fail[r.custom_id] = [r.result.type]; bad++; continue; }
      addUsage({ ...r.result.message.usage, batch: true });
      const { book, err } = parseMessage(r.result.message);
      const errs = err ? [err] : validate(it, book);
      if (errs.length) { fail[r.custom_id] = errs; bad++; continue; }
      gen[r.custom_id] = finalize(it, book); delete fail[r.custom_id]; ok++;
    }
    save(GEN, gen); save(FAIL, fail);
    rec.collected = true; save(STATE, st);
    console.log(`\n배치 ${rec.id}: 통과 ${ok}권, 다시 만들 책 ${bad}권`);
  }
  writeLevels();
  const f = Object.keys(load(FAIL, {})).length;
  console.log(`지금까지 비용: 약 ${fmt(spent())}` + (f ? ` · 검사에 떨어진 책 ${f}권 → npm run books:retry` : ""));
}

async function cmdStatus() {
  const st = load(STATE, { batches: [] });
  if (!st.batches.length) console.log("보낸 배치가 없어요.");
  for (const rec of st.batches) {
    const b = await api().messages.batches.retrieve(rec.id);
    console.log(`${rec.id} · ${b.processing_status} · 완료 ${b.request_counts.succeeded} · 처리 중 ${b.request_counts.processing} · 오류 ${b.request_counts.errored}${rec.collected ? " · 저장함" : ""}`);
  }
  const gen = load(GEN, {});
  for (let lv = 1; lv <= 7; lv++) console.log(`LEVEL ${lv}: 생성 ${Object.values(gen).filter((b) => b.level === lv).length} / ${lv <= 3 ? 99 : 100}`);
}

async function cmdAll(onlyFailed) {
  const items = todo(onlyFailed);
  const e = estimate(items);
  console.log(`${onlyFailed ? "다시 만들" : "만들"} 책 ${e.n}권, 예상 비용 약 ${fmt(e.low)} – ${fmt(e.high)} (모델 ${MODEL}, 배치 50% 할인)`);
  if (!e.n) { await collect(true); return; }
  if (!(await confirm("진행할까요?"))) { console.log("취소했어요."); return; }
  await submit(items);
  console.log("배치는 보통 1시간 안에 끝나요(최대 24시간). 창을 닫아도 되고, 나중에 npm run books:collect 로 받을 수 있어요.");
  await collect(true);
}

const cmds = {
  plan: () => { const p = plan(); save(path.join(WORK, "plan.json"), p); console.log(`${p.length}권 계획을 scripts/work/plan.json 에 저장했어요.`); },
  estimate: cmdEstimate, pilot: cmdPilot, all: () => cmdAll(false), retry: () => cmdAll(true),
  status: cmdStatus, collect: () => collect(false), write: writeLevels,
  selftest: () => { // API 없이 검사 함수 확인: 손으로 쓴 책은 통과, 망가뜨린 책은 실패해야 한다
    for (const b of load(path.join(WORK, "handwritten.json"), [])) {
      const raw = { title: b.title, pages: b.pages, vocab: b.vocab, quiz: b.quiz, think_ko: b.think_ko };
      const bad = { ...structuredClone(raw), pages: raw.pages.slice(0, 2), vocab: [...raw.vocab, { word: "zebra", meaning_ko: "얼룩말" }, { word: "piano", meaning_ko: "피아노" }] };
      bad.quiz[0].answer = 9;
      console.log(b.id, "정상:", validate({ level: b.level }, structuredClone(raw)).join(" / ") || "통과", "| 망가뜨림:", validate({ level: b.level }, bad).join(" / "));
    }
  },
  help: () => console.log(fs.readFileSync(fileURLToPath(import.meta.url), "utf8").split("\n").slice(0, 13).join("\n")),
};
if (!cmds[cmd]) { cmds.help(); process.exit(1); }
try { await cmds[cmd](); }
catch (e) {
  if (e instanceof Anthropic.AuthenticationError) console.error("API 키가 없거나 틀렸어요. ANTHROPIC_API_KEY를 설정하거나 `ant auth login`을 실행하세요.");
  else if (e instanceof Anthropic.RateLimitError) console.error("요청 한도에 걸렸어요. 잠시 뒤 다시 실행하세요.");
  else if (e instanceof Anthropic.APIError) console.error(`API 오류 ${e.status}: ${e.message}`);
  else console.error(e);
  process.exit(1);
}
