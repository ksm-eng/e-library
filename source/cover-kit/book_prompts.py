"""Write books/L{n}/{id} {title}.txt (one prompt sheet per book) from the CSVs. usage: python3 book_prompts.py 5"""
import csv, os, re, sys
from collections import defaultdict
L = sys.argv[1]
cov = {r[0][:-4]: r for r in list(csv.reader(open('cover-prompts.csv', encoding='utf-8-sig')))[1:] if r[1] == L}
pages = defaultdict(list)
for r in list(csv.reader(open(f'page-prompts-L{L}.csv', encoding='utf-8-sig')))[1:]: pages[r[2]].append(r)
d = f'books/L{L}'; os.makedirs(d, exist_ok=True)
for f in os.listdir(d): os.remove(os.path.join(d, f))
for bid, c in cov.items():
    ps = pages[c[2]]
    o = [f"{c[3]} ({bid}) 그림 요청문 · 표지 1장 + 내지 {len(ps)}장", '', '순서: 표지 → 1쪽부터 차례대로. 한 대화에서 이어서 만드세요.', '',
         '[처음 한 번 붙여 넣을 글]', '이제부터 그림책 한 권의 표지와 쪽 그림을 차례로 만들 거예요. 모든 그림에서 주인공의 모습과 색을 똑같이 유지해 주세요. 그림에 글자는 넣지 마세요.', '',
         f'[표지] 파일 이름: {bid}.png', c[7], '']
    for r in ps: o += [f'[{r[4]}쪽] 파일 이름: {r[0]}   (쪽 글: {r[7]})', r[8], '']
    name = re.sub(r'[\\/:*?"<>|]', '', f'{bid} {c[3]}') + '.txt'
    open(os.path.join(d, name), 'w', encoding='utf-8').write('\n'.join(o).rstrip() + '\n')
print(len(cov))
