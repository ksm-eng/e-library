# 영어 원서 읽기 (Firebase 버전)

파닉스 단모음부터 중급 소설까지 **10단계**(영어 원서 레벨 연계표 기준)로 영어책을 읽는 웹사이트예요.

- **학생**: 선생님이 만들어 준 아이디로 로그인해요. 책을 한 쪽씩 읽고, 단어를 누르면 뜻과 발음이 나와요. 단어장에 담고 퀴즈를 풀 수 있어요. 기록은 어느 기기에서 로그인해도 그대로 있어요.
- **페이지 듣기**: 읽어 주는 동안 지금 읽는 문장에 음영이 생기고, 브라우저가 지원하면 읽는 단어도 표시돼요.
- **워크북**: 레벨별 도서 목록이 앞장에 들어간 북리포트를 A4로 인쇄해요. PDF로 저장할 수도 있어요.
- **선생님**: 학생 아이디를 만들고(한 명씩 또는 여러 명 한꺼번에), 학생별 진도, 단어장, 퀴즈 점수를 봐요.
- **책**: LEVEL 1~7 각 100권. 책 생성기로 만들어요(아래 4단계).

---

## 0. 준비물

- [Node.js](https://nodejs.org) 20 이상 (LTS 버전 설치)
- 구글 계정 (Firebase용)
- Anthropic API 키 (책 생성용, [console.anthropic.com](https://console.anthropic.com))

압축을 푼 폴더에서 터미널(맥: 터미널, 윈도우: PowerShell)을 열고 한 번만 실행해요.

```bash
npm install
```

## 1. Firebase 프로젝트 만들기 (무료)

1. [Firebase 콘솔](https://console.firebase.google.com)에서 **프로젝트 추가**를 눌러요. Google 애널리틱스는 꺼도 돼요.
2. 왼쪽 메뉴 **Authentication** → 시작하기 → 로그인 방법에서 **이메일/비밀번호**를 사용 설정해요.
3. **Firestore Database** → 데이터베이스 만들기 → 위치는 `asia-northeast3 (서울)` → **프로덕션 모드**를 골라요.
4. 프로젝트 설정(톱니바퀴) → 일반 → 내 앱에서 **웹(</>)** 앱을 추가해요. 나오는 `firebaseConfig` 값을 `src/firebase-config.js`에 그대로 옮겨 적어요.

## 2. 보안 규칙 올리기

```bash
npx firebase login
```

```bash
npx firebase use --add
```

(방금 만든 프로젝트를 고르고, 별칭은 `default`로 적어요.)

```bash
npx firebase deploy --only firestore:rules
```

`firestore.rules`가 올라가요. 학생은 자기 기록만 읽고 쓰고, 선생님은 자기가 만든 학생 기록만 볼 수 있어요.

## 3. 선생님 계정 만들기

1. Firebase 콘솔 → 프로젝트 설정 → **서비스 계정** → **새 비공개 키 생성**을 눌러요. 받은 파일 이름을 `service-account.json`으로 바꿔서 `scripts/` 폴더에 넣어요.
   이 파일은 관리자 열쇠라서 다른 사람에게 보내거나 인터넷에 올리면 안 돼요.
2. 선생님 계정을 만들어요.

```bash
npm run add-teacher -- teacher@school.kr 비밀번호8자이상 "김선생"
```

선생님을 더 추가할 때도 같은 명령을 써요.

## 4. 책 만들기 (LEVEL 1~7, 각 100권)

책은 Claude API의 **배치 처리**로 만들어요. 일반 호출의 절반 가격이에요.
연계표의 단어 수, AR, 파닉스 규칙에 맞춰 레벨마다 다른 주제로 만들어요. 책마다 핵심 단어, 퀴즈, 북리포트 생각 질문이 함께 만들어져요.
다 만든 뒤에는 자동 검사를 해요(단어 수, 쪽 수, 핵심 단어가 본문에 있는지, 퀴즈 정답 번호). 검사에 떨어진 책은 다시 만들 수 있어요.

1. API 키를 준비해요. Claude Console 계정으로 브라우저 로그인(`ant auth login`)을 해도 되고, API 키를 환경 변수로 넣어도 돼요.

   맥/리눅스:

   ```bash
   export ANTHROPIC_API_KEY=sk-ant-...
   ```

   윈도우 PowerShell:

   ```bash
   $env:ANTHROPIC_API_KEY="sk-ant-..."
   ```

2. 예상 비용을 봐요. 이 명령은 API를 호출하지 않아요.

```bash
npm run books:estimate
```

3. 레벨마다 1권씩 먼저 만들어서 품질과 실제 비용을 확인해요. `public/data/books/`에 저장돼요.

```bash
npm run books:pilot
```

4. 괜찮으면 나머지를 모두 만들어요. 예상 비용을 보여 주고 확인을 받은 뒤에 시작해요. 보통 1시간 안에 끝나요(최대 24시간). 창을 닫았으면 나중에 `npm run books:collect`로 결과를 받아요.

```bash
npm run books:all
```

5. 검사에 떨어진 책이 있으면 다시 만들어요.

```bash
npm run books:retry
```

6. 책에 나오는 모든 단어의 뜻 사전을 만들어요. 학생이 핵심 단어가 아닌 단어를 눌러도 뜻이 나오게 돼요.

```bash
npm run dict:all
```

- 일부 레벨만 만들기: `npm run books:all -- --levels 1,2`
- 진행 상황: `npm run books:status`
- 기본 모델은 `claude-opus-5-5`예요. `-- --model claude-sonnet-5-5`처럼 바꿀 수 있어요.
- LEVEL 1~3은 미리 써 둔 책 1권에 99권을 더해 100권이 돼요. LEVEL 4~7은 100권을 모두 새로 만들어요.
- AI가 쓴 책이라서 수업에 쓰기 전에 몇 권씩 골라 읽어 보시길 권해요. 마음에 들지 않는 책은 `scripts/work/generated.json`에서 지우고 `npm run books:all`을 다시 실행하면 그 책만 새로 만들어요.

## 5. 사이트 올리기

```bash
npm run build
```

```bash
npx firebase deploy --only hosting
```

끝나면 `https://프로젝트ID.web.app` 주소가 나와요. 이 주소를 학생들에게 알려 주세요.
책을 다시 만들었거나 코드를 바꿨으면 이 두 명령을 다시 실행해요.

## 6. 쓰는 방법

1. 선생님이 이메일로 로그인 → **학생 관리**에서 학생 아이디를 만들어요.
   - 아이디는 영문 소문자와 숫자로 3~20자(예: `minji01`), 비밀번호는 6자 이상이에요.
   - **여러 명 한꺼번에 만들기**에는 한 줄에 `이름, 아이디, 비밀번호, 반, 레벨`을 적어요.
2. 학생은 사이트 주소에서 아이디와 비밀번호로 로그인해요. 처음에는 선생님이 정한 레벨의 서재가 열려요.
3. 학생이 비밀번호를 잊으면 다음 명령으로 바꿔 줘요.

```bash
npm run reset-password -- minji01 새비밀번호
```

- 학생이 그만두면 학생 화면에서 **사용 중지**를 눌러요. 로그인이 막히고, 기록은 남아요.
- 학생 아이디는 내부적으로 `아이디@students.example.com` 형식의 계정으로 만들어져요. 실제로 메일을 보내지는 않아요.

## 비용

- **Firebase**: 무료 요금제(Spark) 한도 안에서 한 반이나 한 학원 규모는 무료로 쓸 수 있어요. 학생이 아주 많아지면 콘솔의 사용량 화면을 확인해 주세요.
- **책 생성**: 한 번만 들어요. `npm run books:estimate`로 예상 금액을, `books:pilot`으로 실제 권당 비용을 확인할 수 있어요.

## 내 컴퓨터에서 시험하기 (선택)

Firebase 프로젝트 없이 에뮬레이터로 시험할 수 있어요. Java가 필요해요.

```bash
npx firebase emulators:start --only auth,firestore --project demo-reader
```

다른 터미널에서 실행해요.

```bash
FIREBASE_AUTH_EMULATOR_HOST=127.0.0.1:9099 FIRESTORE_EMULATOR_HOST=127.0.0.1:8080 GCLOUD_PROJECT=demo-reader npm run add-teacher -- t@test.kr teach123 "시험 선생님"
```

```bash
VITE_EMULATOR=1 npm run dev
```

## 폴더 안내

| 위치 | 내용 |
|---|---|
| `src/` | 사이트 코드 (`firebase-config.js`에 설정값) |
| `public/data/levels.json` | 10단계 레벨 정보와 추천 원서 (연계표 기준) |
| `public/data/books/level-N.json` | 레벨별 책 |
| `public/data/dict.json` | 단어 뜻 사전 |
| `scripts/specs.mjs` | 레벨별 책 생성 규칙과 주제 목록 |
| `scripts/generate-books.mjs` | 책 생성기 |
| `scripts/build-dict.mjs` | 사전 생성기 |
| `scripts/admin.mjs` | 선생님 추가, 비밀번호 바꾸기 |
| `firestore.rules` | 데이터 보안 규칙 |
