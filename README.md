# e-library

영어 원서 읽기 앱의 웹 버전이에요. 주소: https://ksm-eng.github.io/e-library/

## 폴더

- `index.html`: 앱 전체(책 데이터 포함)
- `covers/`: 웹에 보이는 표지 그림(`L1-000.webp` 모양)과 목록 `index.json`
- `upload/`: 새 표지 그림을 올리는 곳
- `cover-kit/cover-prompts.csv`: 책마다 ChatGPT에 붙여 넣을 표지 그림 요청문
- `tools/process_covers.py`: `upload/`의 그림을 작은 WebP 표지로 바꾸고 목록을 다시 만드는 스크립트

## 표지 그림 넣는 순서

1. `cover-kit/cover-prompts.csv`에서 책의 요청문을 복사해 ChatGPT에 붙여 넣어요.
2. 그림을 저장할 때 파일 이름을 책 번호로 해요. 예: `L1-000.png`
3. GitHub에서 `upload` 폴더로 들어가 **Add file → Upload files**로 올려요.
4. Claude에게 "upload 폴더 그림 처리해 줘"라고 말해요.
   Claude는 `python3 tools/process_covers.py .`를 실행해서 `covers/`에 표지를 만들고, 원본은 지워요.

그림이 없는 책은 앱이 그린 표지를 그대로 보여 줘요.
