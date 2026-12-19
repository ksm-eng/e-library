// 레벨별 책 생성 규칙. 레벨 기준은 "영어 원서 레벨 연계표"(GRL · Lexile · AR · 단어 수)를 따른다.
// LEVEL 1–4는 파닉스 단계, 5–7은 리더스·챕터북 단계.

export const MOTIFS = [
  "cat", "dog", "fish", "bird", "bug", "frog", "bear", "rabbit", "fox", "duck",
  "kite", "star", "moon", "sun", "snow", "rain", "tree", "flower", "house", "boat",
  "bus", "rocket", "robot", "ball", "cake", "book", "lighthouse", "mountain", "farm", "map",
];

const SIGHT = "a, the, is, it, in, on, and, to, I, you, he, she, we, my, his, her, has, can, see, said, was, look, like, go, up, not, no, yes, of, for";

export const SPECS = {
  1: {
    label: "LEVEL 1 · 파닉스 단모음 (예비 초–초1, GRL A–B, Lexile 25L–50L, AR 0.2–0.5)",
    words: [30, 61], pages: [6, 8], vocab: 8, comp: 3, voc: 3, options: 3,
    focus: ["short a", "short e", "short i", "short o", "short u"],
    rules: [
      "Decodable text: every word must be a CVC or CVCC word with SHORT vowels, or one of these sight words: " + SIGHT + ".",
      "Use the focus vowel in most content words. Names must also be decodable (Sam, Pam, Ted, Meg, Tim, Kim, Bob, Dot, Gus, Ben).",
      "1–2 sentences per page, 3–7 words per sentence, lots of repetition and a simple pattern.",
      "No long vowels, no digraphs other than ck/ll/ss/ff, no past tense except: had, sat, ran, got, hid, did, fed, fit, hit, met.",
    ],
  },
  2: {
    label: "LEVEL 2 · 파닉스 자음 이중글자 (초1–초2, GRL B–D, Lexile 50L–100L, AR 0.5–0.9)",
    words: [60, 123], pages: [6, 8], vocab: 10, comp: 3, voc: 3, options: 3,
    focus: ["sh", "ch", "th", "wh", "ck and ng", "l-blends (bl, cl, fl, gl, pl, sl)", "r-blends (br, cr, dr, fr, gr, tr)", "s-blends (sk, sm, sn, sp, st, sw)", "end blends (nd, nt, mp, st, lk)", "mixed digraphs review"],
    rules: [
      "Mostly decodable short-vowel words plus the focus digraph or blend; common sight words are fine.",
      "2–3 sentences per page, 4–9 words per sentence. Simple dialogue with said is allowed.",
      "Avoid long-vowel spellings except in very common sight words (go, no, he, she, we, be, see, too).",
    ],
  },
  3: {
    label: "LEVEL 3 · 파닉스 장모음 (초2–초3, GRL D–F, Lexile 100L–175L, AR 0.9–1.3)",
    words: [100, 229], pages: [8, 8], vocab: 10, comp: 3, voc: 3, options: 3,
    focus: ["magic e a_e", "magic e i_e", "magic e o_e and u_e", "ai and ay", "ee and ea", "oa and ow (snow)", "igh and y (my)", "ue, ew, oo (moon)", "long vowel review", "soft c and g (city, gem)"],
    rules: [
      "Feature the focus long-vowel spelling in many words; other words should be decodable or common sight words.",
      "2–4 sentences per page, 5–10 words per sentence. Patterned language with small variations.",
      "Simple past tense with regular -ed is allowed.",
    ],
  },
  4: {
    label: "LEVEL 4 · r 모음 · 이중모음 (초3–초4, GRL E–G, Lexile 125L–200L, AR 1.0–1.6)",
    words: [180, 371], pages: [8, 10], vocab: 12, comp: 4, voc: 3, options: 3,
    focus: ["ar", "or and ore", "er, ir, ur", "ou and ow (cow)", "oi and oy", "oo (book) and oo (moon)", "aw and au", "air, are, ear", "-le endings and two-syllable words", "r-controlled and diphthong review"],
    rules: [
      "Feature the focus spelling pattern in many words. Basic reading level: short simple and compound sentences.",
      "3–5 sentences per page. Past tense narration and dialogue are fine.",
    ],
  },
  5: {
    label: "LEVEL 5 · 리더스 (초4–초5, GRL H–J, Lexile 225L–325L, AR 1.7–2.4)",
    words: [300, 671], pages: [8, 12], vocab: 12, comp: 4, voc: 3, options: 3,
    focus: ["realistic story", "friendship", "family", "animals", "school", "funny story", "nature", "simple mystery", "fable-style lesson", "short nonfiction about animals or nature"],
    rules: [
      "Early reader: compound sentences with and/but/so/because, dialogue, regular and common irregular past tense.",
      "Vocabulary at Korean middle-school essential word level, mostly high-frequency words.",
      "About 40–80 words per page.",
    ],
  },
  6: {
    label: "LEVEL 6 · 초기 챕터북 (초5–초6, GRL J–L, Lexile 300L–425L, AR 2.2–3.1)",
    words: [600, 1034], pages: [10, 14], vocab: 15, comp: 5, voc: 3, options: 4,
    focus: ["adventure", "mystery", "school life", "friendship problem", "fantasy", "science fiction", "sports", "family", "nonfiction: science", "nonfiction: history or culture"],
    rules: [
      "Early chapter book: a clear problem, rising action, and resolution; characters show feelings and make choices.",
      "Compound and some complex sentences. About 70–120 words per page. Each page may begin a new short scene.",
      "For nonfiction topics, write an engaging informational text with headings inside the text (as short first sentences), facts that are accurate and widely known, and no invented statistics.",
    ],
  },
  7: {
    label: "LEVEL 7 · 챕터북 (초6–중1, GRL L–N, Lexile 400L–550L, AR 2.8–3.7)",
    words: [700, 1077], pages: [12, 18], vocab: 18, comp: 5, voc: 4, options: 4,
    focus: ["realistic fiction", "mystery", "adventure", "historical fiction", "fantasy", "science fiction", "humor", "nonfiction: science and technology", "nonfiction: nature and environment", "nonfiction: people and history"],
    rules: [
      "Chapter book: paragraphs of connected text, character growth, a theme the reader can name.",
      "Middle-school essential and extended vocabulary. About 100–150 words per page.",
      "For nonfiction topics, write accurate, widely known information in an engaging way; no invented statistics, quotes, or dates.",
    ],
  },
};

// 이야기 씨앗: 등장인물 × 상황을 엇갈려 조합해 레벨마다 서로 다른 100개를 만든다.
const CHARS_EASY = ["a cat", "a dog", "a pig", "a hen", "a fox", "a bug", "a frog", "a duck", "a little girl", "a little boy", "a cub", "a pup", "a rabbit", "a fish", "a bird", "twins", "a grandma", "a dad and his kid", "a mom and her kid", "two friends"];
const SITS_EASY = ["finds something in a box", "gets wet in the rain", "loses a hat", "wants to win a race", "makes a mess", "helps a friend", "goes to the park", "has a nap", "plays in the sun", "gets a gift", "is too big for a bed", "hides from a friend", "goes on a trip", "fixes something", "is hungry", "goes up a hill", "has a pet", "goes to the shop", "plays a game", "cannot sleep", "makes a snack", "goes to the pond", "finds a new friend", "is sad then glad", "goes on a bus"];
const CHARS_MID = ["a curious girl", "a shy boy", "a clever fox", "a brave mouse", "an old farmer", "a lost puppy", "a new student", "a grandpa", "a little robot", "a busy bee", "a sleepy bear", "a young chef", "a soccer team", "a family of ducks", "two best friends", "a lonely giant", "a kind bus driver", "a girl and her grandma", "a boy and his little sister", "a class of students"];
const SITS_MID = ["plans a surprise party", "gets lost in the woods", "learns to ride a bike", "plants a garden", "finds a strange egg", "has a bad day", "visits the sea", "builds a snowman", "solves a small mystery", "enters a contest", "cares for a sick friend", "moves to a new town", "is afraid of the dark", "goes camping", "makes a big mistake and fixes it", "finds treasure in the attic", "learns a new skill", "helps an animal", "goes to a festival", "trades lunches", "wants a pet", "gets ready for a storm", "visits a farm", "makes a new friend from another country", "saves money for something special"];
const IDEAS_HIGH = ["a time capsule found at school", "a secret message in a library book", "a community garden in a city", "a lost dog during a storm", "a science fair project that goes wrong", "a new kid who speaks another language", "an old map of the town", "a robot that wants to feel emotions", "a summer job at a bakery", "a soccer final and a hard choice", "a grandparent's old diary", "a mysterious sound in the museum at night", "a race to save a rare bird", "a band that needs one more player", "a trip to a mountain village", "a friendship broken by a rumor", "a girl who invents a recycling machine", "a boy who is afraid of water", "a camping trip with no phones", "a talent show and stage fright", "an island with a hidden cave", "a class pet that disappears", "a kite festival", "a family restaurant in trouble", "a lighthouse keeper's last night", "a spelling bee", "a snow day adventure", "a stray cat at the train station", "a promise to a little brother", "a library that might close"];
const NONFIC = ["how honeybees make honey", "why the moon changes shape", "the life cycle of a frog", "how volcanoes form", "the water cycle", "penguins in Antarctica", "how plants make food", "the first airplanes", "dinosaurs and fossils", "how the heart works", "recycling and trash", "the history of the Olympic Games", "life in the ocean deep sea", "how bridges stay up", "the planets of our solar system", "how bats use echolocation", "rainforests", "the invention of the printing press", "how vaccines help the body", "deserts and the animals that live there", "how the internet sends messages", "elephants and their families", "earthquakes", "the life of Helen Keller", "the story of the Wright brothers", "Marie Curie and her discoveries", "King Sejong and Hangul", "how chocolate is made", "the Great Wall of China", "coral reefs"];

export function plan() {
  const out = [];
  for (let lv = 1; lv <= 7; lv++) {
    const sp = SPECS[lv];
    const N = lv <= 3 ? 99 : 100; // LEVEL 1–3은 손으로 쓴 1권 + 생성 99권, LEVEL 4–7은 생성 100권
    let nf = 0, fi = 0;
    for (let i = 1; i <= N; i++) {
      const focus = sp.focus[(i - 1) % sp.focus.length];
      let brief;
      if (lv <= 3) {
        const c = CHARS_EASY[(i * 7 + lv * 3) % CHARS_EASY.length];
        const s = SITS_EASY[(i * 11 + lv * 5) % SITS_EASY.length];
        brief = `${c} ${s}`;
      } else if (lv <= 5) {
        const c = CHARS_MID[(i * 7 + lv) % CHARS_MID.length];
        const s = SITS_MID[(i * 13 + lv * 3) % SITS_MID.length];
        brief = focus.startsWith("short nonfiction") ? `nonfiction: ${NONFIC[(i * 3 + lv) % NONFIC.length]}` : `${c} ${s}`;
      } else {
        brief = focus.startsWith("nonfiction") ? `nonfiction: ${NONFIC[(nf++ * 7 + lv * 5) % NONFIC.length]}` : `${focus}: ${IDEAS_HIGH[(fi++ * 7 + lv * 3) % IDEAS_HIGH.length]}`;
      }
      out.push({ id: `L${lv}-${String(i).padStart(3, "0")}`, level: lv, focus, brief });
    }
  }
  return out;
}

export function bookSchema(lv) {
  const sp = SPECS[lv];
  return {
    type: "object",
    additionalProperties: false,
    required: ["title", "motif", "genre", "summary_ko", "focus_ko", "pages", "vocab", "quiz", "think_ko"],
    properties: {
      title: { type: "string", description: "Short English title, unique and specific to this story" },
      motif: { type: "string", enum: MOTIFS, description: "Closest picture for the cover" },
      genre: { type: "string", enum: ["fiction", "nonfiction"] },
      summary_ko: { type: "string", description: "One or two Korean sentences summarizing the book for a teacher" },
      focus_ko: { type: "string", description: "Korean note on the phonics or reading focus, with 3–5 example words from the book" },
      pages: { type: "array", items: { type: "string" }, description: `Exactly ${sp.pages[0]}–${sp.pages[1]} pages of English text` },
      vocab: {
        type: "array",
        description: `Exactly ${sp.vocab} key words that appear in the text`,
        items: {
          type: "object", additionalProperties: false, required: ["word", "meaning_ko"],
          properties: {
            word: { type: "string", description: "The word exactly as it appears in the text, lowercase unless a proper noun" },
            meaning_ko: { type: "string", description: "Short Korean meaning that fits this story; for an irregular past form add the base form, e.g. 달렸다 (run의 과거)" },
          },
        },
      },
      quiz: {
        type: "array",
        description: `${sp.comp} comprehension questions first, then ${sp.voc} vocabulary questions`,
        items: {
          type: "object", additionalProperties: false, required: ["type", "question", "options", "answer"],
          properties: {
            type: { type: "string", enum: ["comprehension", "vocabulary"] },
            question: { type: "string", description: "Comprehension: an English question. Vocabulary: Korean, like 'brave'의 뜻은?" },
            options: { type: "array", items: { type: "string" }, description: `Exactly ${sp.options} options` },
            answer: { type: "integer", description: "0-based index of the correct option" },
          },
        },
      },
      think_ko: { type: "array", items: { type: "string" }, description: "Two Korean open questions for a book report: one about the book, one connecting to the reader's life" },
    },
  };
}

export const SYSTEM = `You write original leveled English readers for Korean elementary and middle-school students (EFL learners).
Every book must be a complete, original story or informational text that a child would enjoy: a clear beginning, middle and end, a likable character or a fascinating topic, and a satisfying ending.
Never copy or imitate existing published books, characters, or series. Use only original names, places and plots.
Keep content safe and warm for children: no violence beyond mild peril, no romance, no brand names.
Follow the level rules exactly; the reading level matters more than anything else.
Korean text must be natural Korean for children and teachers.
Answer options must be plausible but have one clearly correct answer that is supported by the text. Vary which option index is correct.`;

export function userPrompt(item) {
  const sp = SPECS[item.level];
  return `Write one book.

Level: ${sp.label}
Focus: ${item.focus}
Story seed: ${item.brief}

Length: ${sp.words[0]}–${sp.words[1]} English words in total, split into ${sp.pages[0]}–${sp.pages[1]} pages. Count carefully.
Level rules:
${sp.rules.map((r) => "- " + r).join("\n")}

Also include:
- ${sp.vocab} key vocabulary words (each must appear in the text) with Korean meanings.
- ${sp.comp} comprehension questions (in English) and then ${sp.voc} vocabulary questions (in Korean, asking for the meaning of a key word), each with ${sp.options} options.
- Two Korean thinking questions for a book report.`;
}
