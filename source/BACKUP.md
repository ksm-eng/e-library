# 원본 작업 파일 백업

이 폴더는 웹사이트와 Artifact 앱을 만드는 데 쓴 원본 작업 파일이에요. 2026년 12월 19일, Level 3를 다시 만든 직후에 백업했어요.
웹사이트 자체는 저장소 맨 위의 `index.html` 하나이고, 이 폴더가 없어도 그대로 열려요.

## 무엇이 들어 있나요

| 폴더·파일 | 내용 |
|---|---|
| `artifact-live/` | 앱의 실제 원본. `index.html`, `assets/app-v31.js·css`(현재 앱), `data/`(책 데이터) |
| `artifact-live/data/books/level-1.json` … `level-7.json` | 레벨별 책 내용(본문, 단어, 퀴즈, 독후감 답안). `index.json`은 책 목록 |
| `artifact-live/data/levels.json` | 레벨 기준표(DRA, Lexile, 단어 수, 미국 학년 등) |
| `public/data/` | `artifact-live/data/`와 같은 내용의 사본 |
| `build_standalone.py` | 앱과 데이터를 한 파일로 묶어 웹사이트용 `index.html`을 만들어요 |
| `cover-kit/l1_books_*.py`, `l2_*.py`, `l3_*.py` | Level 1~3 책 원고(새로 쓴 버전) |
| `cover-kit/build_l1.py`, `build_l2.py`, `build_l3.py` | 원고를 검사하고 `level-N.json`으로 만드는 스크립트 |
| `cover-kit/make_prompts.py` | 표지·쪽 그림 요청문 CSV를 만들어요(결과물은 저장소의 `cover-kit/`에 있어요) |
| `cover-kit/gen_book.py`, `process_media.py` | 그림·움직임 처리용 도구 |
| `scripts/`, `src/`, `README.md` 등 | 예전 Firebase 버전 원본(지금 웹사이트에는 쓰지 않아요) |
| `tests/` | 화면 확인용 브라우저 테스트(Playwright). 경로가 작업 환경에 맞춰져 있어 그대로는 실행되지 않아요 |

빠진 것: `node_modules`, 빌드 결과물, 예전 앱 버전(v1~v30), 그림 요청문 CSV와 책별 txt(저장소 `cover-kit/`에 이미 있어요).
비밀 키나 개인 정보는 들어 있지 않아요.

## 다시 이어서 작업하려면

스크립트들은 `/home/user/english-reader` 경로를 기준으로 쓰여 있어요. 새 작업 환경에서 이 저장소를 `/home/user/e-library`에 받은 다음 아래처럼 복사하면 그대로 쓸 수 있어요.

```bash
cp -r /home/user/e-library/source /home/user/english-reader
```

책 원고를 고친 뒤에는 이 순서로 반영해요.

```bash
cd /home/user/english-reader/cover-kit && python3 build_l3.py
```

```bash
cd /home/user/english-reader && python3 build_standalone.py 31
```

`build_l3.py`가 만든 `level-3.json`을 `artifact-live/data/books/`와 `public/data/books/`에 넣고 `index.json`을 갱신한 뒤 `build_standalone.py`를 돌리면, 저장소 맨 위 `index.html`이 새로 만들어져요.
