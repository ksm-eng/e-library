// 단어 사전 만들기: 모든 책에 나오는 단어 가운데 사전에 없는 단어의 한국어 뜻을 배치로 만든다.
// 책 생성이 끝난 뒤 실행:  npm run dict:all   (확인 질문 건너뛰기: -- --yes)
// 결과: public/data/dict.json  (학생이 책에서 단어를 누르면 이 사전을 찾아요)
import Anthropic from "@anthropic-ai/sdk";
import fs from "node:fs";
import path from "node:path";
import readline from "node:readline/promises";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const DATA = path.resolve(here, "..", "public", "data");
const WORK = path.join(here, "work");
const STATE = path.join(WORK, "dict-state.json");
const MODEL = "claude-opus-5-5";
const YES = process.argv.includes("--yes");
const load = (f, d) => { try { return JSON.parse(fs.readFileSync(f, "utf8")); } catch { return d; } };
const save = (f, v) => fs.writeFileSync(f, JSON.stringify(v));

const base = load(path.join(DATA, "dict-base.json"), {});
const dict = { ...base, ...load(path.join(DATA, "dict.json"), {}) };

function missingWords() {
  const need = new Map(); // word -> 예문
  for (let lv = 1; lv <= 7; lv++) {
    for (const b of load(path.join(DATA, "books", `level-${lv}.json`), [])) {
      const known = new Set(b.vocab.map((v) => v.word.toLowerCase()));
      for (const p of b.pages) for (const raw of p.match(/[A-Za-z]+(?:'[a-z]+)?/g) || []) {
        if (/^[A-Z]/.test(raw) && !/^(I|A)$/.test(raw) && p.indexOf(raw) > 0 && !/[.!?"]\s*$/.test(p.slice(0, p.indexOf(raw)).trimEnd())) continue; // 문장 중간 대문자 = 이름
        const w = raw.toLowerCase().replace(/'s$/, "");
        if (dict[w] || known.has(w) || need.has(w)) continue;
        need.set(w, p.slice(0, 160));
      }
    }
  }
  return [...need.entries()];
}

const schema = {
  type: "object", additionalProperties: false, required: ["entries"],
  properties: { entries: { type: "array", items: { type: "object", additionalProperties: false, required: ["word", "meaning_ko"],
    properties: { word: { type: "string" }, meaning_ko: { type: "string", description: "짧은 한국어 뜻 1–3개. 과거형·복수형 등은 기본형을 괄호로: 달렸다 (run의 과거). 이름이면 '이름'" } } } } },
};

async function main() {
  const words = missingWords();
  const chunks = [];
  for (let i = 0; i < words.length; i += 250) chunks.push(words.slice(i, i + 250));
  const usd = (chunks.length * 9000 * 4 + words.length * 18 * 20) / 1e6 / 2;
  console.log(`사전에 없는 단어 ${words.length}개 → 요청 ${chunks.length}개, 예상 비용 약 $${usd.toFixed(2)}`);
  if (!words.length) return;
  if (!YES) { const rl = readline.createInterface({ input: process.stdin, output: process.stdout }); const a = await rl.question("진행할까요? (y/N) "); rl.close(); if (!/^y/i.test(a)) return; }
  const client = new Anthropic();
  let st = load(STATE, null);
  if (!st) {
    const b = await client.messages.batches.create({ requests: chunks.map((c, i) => ({ custom_id: "d" + i, params: {
      model: MODEL, max_tokens: 16000, output_config: { effort: "low", format: { type: "json_schema", schema } },
      system: "You write a children's English–Korean glossary for Korean elementary and middle-school students.",
      messages: [{ role: "user", content: "Give a short Korean meaning for each word, fitting how it is used in the example sentence. Keep the word exactly as given.\n\n" + c.map(([w, s]) => `${w}\t${s}`).join("\n") } ] } })) });
    st = { id: b.id }; save(STATE, st);
    console.log(`배치 ${b.id} 보냄. 기다리는 중…`);
  }
  let b = await client.messages.batches.retrieve(st.id);
  while (b.processing_status !== "ended") { await new Promise((r) => setTimeout(r, 60_000)); b = await client.messages.batches.retrieve(st.id); process.stdout.write("."); }
  let n = 0;
  for await (const r of await client.messages.batches.results(st.id)) {
    if (r.result.type !== "succeeded") continue;
    const t = r.result.message.content.find((c) => c.type === "text");
    try { for (const e of JSON.parse(t.text).entries) if (e.word && e.meaning_ko) { dict[e.word.toLowerCase()] = e.meaning_ko; n++; } } catch {}
  }
  save(path.join(DATA, "dict.json"), dict);
  fs.rmSync(STATE, { force: true });
  console.log(`\n단어 ${n}개를 사전에 넣었어요 → public/data/dict.json (모두 ${Object.keys(dict).length}개)`);
}
main().catch((e) => { console.error(e instanceof Anthropic.APIError ? `API 오류 ${e.status}: ${e.message}` : e); process.exit(1); });
