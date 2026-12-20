# the-books

영어 원서 읽기 앱의 웹 버전이에요. 주소: https://ksm-eng.github.io/the-books/

## 폴더

- `index.html`: 앱 전체(책 데이터 포함)
- `covers/`: 표지 그림(`L1-000.webp`)과 목록 `index.json`
- `pages/`: 내지 그림(`L1-000-p01.webp`)과 짧은 영상(`L1-000-p01.mp4`), 목록 `index.json`
- `upload/`: 새 그림과 영상을 올리는 곳
- `cover-kit/cover-prompts.csv`: 책마다 표지 그림 요청문
- `cover-kit/page-prompts-L1.csv` ~ `L7.csv`: 쪽마다 내지 그림 요청문과 움직임 요청문
- `tools/process_media.py`: `upload/`의 파일을 웹용으로 줄이고 목록을 다시 만드는 스크립트

## 파일 이름

| 무엇 | 이름 예 | 모양 |
|---|---|---|
| 표지 그림 | `L1-000.png` | 정사각형 1:1, 위쪽에 제목 |
| 내지 그림 | `L1-000-p01.png` (1쪽) | 가로 16:9 |
| 내지 영상 | `L1-000-p01.mp4` (1쪽) | 가로 16:9, 8초까지, 소리는 빠져요 |

이름 뒤에 다른 말이 붙어도 괜찮아요. 예: `L1-000-p01 Sam.png`

## 넣는 순서

1. 요청문 목록에서 요청문을 복사해 ChatGPT나 Gemini에 붙여 넣어요.
2. 내지를 움직이게 하려면, 만든 그림을 다시 올리고 "움직임 요청문"을 붙여 넣어 짧은 영상을 만들어요.
3. 파일 이름을 위 표처럼 바꿔 GitHub의 `upload` 폴더에 올려요 (**Add file → Upload files**).
4. Claude에게 "upload 폴더 처리해 줘"라고 말해요. Claude는 `python3 tools/process_media.py .`를 실행해요.
5. 처리 후 원본 그림은 저장소 기록에서도 지워요 (선생님이 허락함, 2026-12-18). 원본은 선생님 컴퓨터에 보관해요.
   Claude가 할 일: 전체 기록을 받은 저장소에서
   `git filter-repo --force --invert-paths --path-regex '^(upload/)?[^/]*[Ll][1-9][-_ ]?[0-9]{3}[^/]*\.([Pp][Nn][Gg]|[Jj][Pp][Ee]?[Gg]|[Mm][Oo][Vv]|[Mm][Pp]4|[Mm]4[Vv]|[Ww][Ee][Bb][MmPp])$'`
   를 실행한 뒤 `git push --force origin main`.

표지는 제목이 그려진 정사각형이 기본이에요. 자르거나 흐리게 하지 않고 정사각형 그대로 보여 줘요. 이런 표지는 `covers/titled.json`에 적혀서 앱이 제목을 한 번 더 쓰지 않아요. 세로로 긴 그림을 올리면 예전처럼 2:3으로 맞추고 앱이 제목을 얹어요.
`upload/covers/`처럼 `upload` 안의 하위 폴더에 올려도 처리돼요.

그림이나 영상이 없는 책과 쪽은 앱이 그린 그림을 그대로 보여 줘요.
영상이 있는 쪽은 그 쪽을 펼쳤을 때 소리 없이 반복 재생돼요. 퀴즈에서는 그림으로 보여 줘요.

## 주인공 자동 움직임

내지 그림을 처리할 때 스크립트가 주인공을 자동으로 오려 내요 (`rembg`).
앱에서는 배경은 그대로 두고 주인공만 살짝 까딱이거나 숨 쉬듯 움직여요.

- 만들어지는 파일: `pages/L1-000-p01.fg.webp`(주인공), `pages/L1-000-p01.bg.webp`(주인공을 지운 배경), `pages/motion.json`(움직이는 중심점)
- 주인공이 뚜렷하지 않은 그림은 움직임 없이 그림만 보여 줘요.
- 어떤 쪽의 움직임을 끄려면: `python3 tools/process_media.py . --no-motion L1-000-p03`
- 필요한 것: `pip install rembg onnxruntime opencv-python-headless`
