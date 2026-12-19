# 책 내용 (책 한 권 = 파일 한 개)

레벨별 폴더(L1~L7)에 책마다 `.txt` 파일이 하나씩 있어요. 파일 이름은 `책번호 제목.txt`예요.

각 파일에는 레벨·DRA·장르·단어 수, 한글 줄거리, 쪽별 본문, 낱말 뜻, 퀴즈와 정답, 생각해 보기, 독후 활동 예시 답이 들어 있어요.

책 목록은 `index.html`에서 전체·레벨별로 볼 수 있어요. 한 번에 받으려면 `all-books.zip`(전체) 또는 `L1-books.zip` ~ `L7-books.zip`(레벨별)을 내려받으세요.

앱이 실제로 읽는 데이터는 `source/artifact-live/data/books/level-N.json`이에요. 이 텍스트 파일은 읽기·확인용이고,
책 데이터가 바뀌면 `python3 source/cover-kit/export_texts.py source/artifact-live/data/books books-text`로 다시 만들어요.
