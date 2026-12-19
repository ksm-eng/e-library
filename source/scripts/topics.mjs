// 책 주제 분류. 손으로 쓴 책의 "G:" 줄이 있으면 그것을 쓰고,
// 없으면 scripts/work/topics-override.json(id → 주제), 그래도 없으면 아래 낱말 점수로 정한다.
export const TOPICS = [
  "School & Friends", "Everyday Life", "Seasons & Weather", "Cooking & Food", "Fun Adventures", "Health & Body",
  "Animals", "Classic Tales", "Biography", "World & Culture", "Family and Me", "Machines & Tools",
];

// [주제, 영어 본문 낱말, 한국어 줄거리·학습 포인트 낱말, 가중치]
const RULES = [
  ["School & Friends", "school class classroom teacher recess friend friends classmate principal library lunchroom homework test spelling", "학교 친구 우정 선생님 반 교실 전학 숙제 시험 대회", 1],
  ["Family and Me", "mom dad mother father grandma grandpa grandmother grandfather sister brother baby aunt uncle family twins cousin", "가족 엄마 아빠 할머니 할아버지 동생 형 누나 언니 오빠 남매 형제 쌍둥이 자매", 1],
  ["Seasons & Weather", "snow rain storm wind winter summer spring autumn fall sun cloud weather thunder lightning ice cold hot rainbow", "날씨 계절 눈 비 폭풍 겨울 여름 봄 가을 바람 순환", 1],
  ["Cooking & Food", "cake pie cook bake soup bread cookie recipe kitchen eat lunch dinner jam pizza oven food fruit egg", "요리 음식 케이크 파이 빵 레시피 굽 먹", 1],
  ["Fun Adventures", "adventure treasure map mystery clue detective cave island pirate explore secret ghost rescue journey", "모험 탐험 보물 미스터리 단서 탐정 비밀 추리 구조 여행", 1],
  ["Health & Body", "body brain heart sleep teeth tooth bone muscle exercise healthy sick doctor germ", "건강 몸 뇌 잠 수면 이 치아 운동 병원 의사 감기", 1],
  ["Animals", "dog cat fox bear rabbit duck frog fish bird bee owl wolf penguin shark octopus butterfly turtle pig hen cow horse mouse squirrel bug ant monkey lion animal animals puppy kitten", "동물 강아지 고양이 여우 곰 토끼 오리 개구리 새 벌 늑대 펭귄 상어 문어 나비 거북", 1],
  ["Classic Tales", "king queen giant princess prince kingdom castle once fable wise", "우화 옛이야기 왕 거인 공주 왕자 교훈 전래", 1],
  ["Biography", "born explorer inventor scientist invented history", "인물 위인 생애 탐험가 발명가 역사", 1],
  ["World & Culture", "country countries world china festival culture wall city village korea japan mexico", "세계 문화 나라 축제 역사 문화유산 전통", 1],
  ["Machines & Tools", "robot rocket machine bus car truck train boat airplane plane engine clock tool tools hammer computer bike bicycle wheel", "로봇 로켓 기계 버스 자동차 기차 배 비행기 엔진 시계 도구 자전거", 1],
  ["Everyday Life", "home house shop store park bed bath clean room yard garden neighbor", "일상 생활 집 이웃 동네 정원 하루", 0.6],
];

// 한국어 학습 포인트(F:)에 장르가 적혀 있으면 크게 반영한다.
const FOCUS = [
  [/우화|옛이야기|전래/, "Classic Tales"], [/학교/, "School & Friends"], [/우정/, "School & Friends"], [/가족|형제/, "Family and Me"],
  [/미스터리|모험|탐험/, "Fun Adventures"], [/건강|몸|뇌|수면/, "Health & Body"], [/역사|문화|세계/, "World & Culture"],
  [/동물/, "Animals"], [/날씨|계절|물의 순환/, "Seasons & Weather"], [/요리|음식/, "Cooking & Food"], [/기계|비행|로봇/, "Machines & Tools"],
];

const wordsOf = (t) => (String(t).toLowerCase().match(/[a-z]+/g) || []);

export function guessTopic(b) {
  const en = wordsOf([b.title, b.title, b.title, ...(b.pages || [])].join(" "));
  const ko = [b.summary_ko, b.focus].join(" ");
  const score = Object.fromEntries(TOPICS.map((t) => [t, 0]));
  for (const [t, enW, koW, w] of RULES) {
    const set = new Set(enW.split(" "));
    score[t] += en.filter((x) => set.has(x) || set.has(x.replace(/s$/, ""))).length * 0.5 * w;
    for (const k of koW.split(" ")) if (k.length > 1 && ko.includes(k)) score[t] += 3 * w;
  }
  for (const [re, t] of FOCUS) if (re.test(b.focus || "")) score[t] += 8;
  if (b.genre === "nonfiction") { score["Everyday Life"] -= 2; score["Family and Me"] -= 4; score["School & Friends"] -= 4; }
  return Object.entries(score).sort((a, c) => c[1] - a[1])[0][0];
}

export function topicOf(b, overrides = {}) {
  if (b.topic && TOPICS.includes(b.topic)) return b.topic;
  if (overrides[b.id] && TOPICS.includes(overrides[b.id])) return overrides[b.id];
  return guessTopic(b);
}
