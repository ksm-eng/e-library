"""Write one readable .txt file per book: books-text/L{n}/{id} {title}.txt
usage: python3 export_texts.py <data/books dir> <output dir>"""
import json, os, re, sys, zipfile
src, out = sys.argv[1], sys.argv[2]
SAFE = re.compile(r'[\\/:*?"<>|]')
TYPE = {'word': '옳은 단어 고르기', 'ox': 'O/X', 'chunk': '빈칸 채우기', 'gram': '어법',
        'comprehension': '내용 이해', 'vocabulary': '어휘', 'answer': '영어로 답하기'}
total = 0
for L in range(1, 8):
    path = os.path.join(src, f'level-{L}.json')
    if not os.path.exists(path):
        continue
    books = json.load(open(path, encoding='utf-8'))
    d = os.path.join(out, f'L{L}')
    os.makedirs(d, exist_ok=True)
    for f in os.listdir(d):
        if f.endswith('.txt'):
            os.remove(os.path.join(d, f))
    for b in books:
        o = [f"{b['title']}  ({b['id']})", '=' * 60,
             f"Level {b['level']} · {b.get('band','')} · {b.get('genre','')} · {b.get('topic','')} · {b.get('words','')} words · {len(b['pages'])} pages"]
        if b.get('focus'): o.append(f"학습 초점: {b['focus']}")
        if b.get('summary_ko'): o += ['', '[줄거리]', b['summary_ko']]
        o += ['', '[본문]']
        for i, p in enumerate(b['pages'], 1):
            o += [f'({i}) {p}', '']
        if b.get('vocab'):
            o.append('[낱말]')
            o += [f"- {v['word']}: {v.get('meaning_ko','')}" for v in b['vocab']]
            o.append('')
        qs = b.get('qz') or b.get('quiz') or []
        if qs:
            o.append('[퀴즈]')
            for i, q in enumerate(qs, 1):
                t = TYPE.get(q.get('type'), q.get('type', ''))
                if q.get('type') == 'answer':
                    o.append(f"{i}. ({t}) Q. {q['question']}")
                    sent = q['parts'][0] + ''.join(f"( {j+1} ){q['parts'][j+1]}" for j in range(len(q['blanks'])))
                    o.append(f"   A. {sent}")
                    for j, bl in enumerate(q['blanks']):
                        o.append(f"   ({j+1}) " + ' / '.join(bl) + f"  → 정답 {q['key'][j]}")
                elif q.get('type') == 'ox':
                    o.append(f"{i}. ({t}) {q['s']}  → 정답 {q['options'][q['answer']]}")
                else:
                    opts = ' / '.join(f"{'①②③④⑤'[k]} {x}" for k, x in enumerate(q['options']))
                    o.append(f"{i}. ({t}) {q['question']}")
                    o.append(f"   {opts}  → 정답 {q['options'][q['answer']]}")
            o.append('')
        if b.get('think_ko'):
            o.append('[생각해 보기]')
            o += [f'- {t}' for t in b['think_ko']]
            o.append('')
        if b.get('answer'):
            o.append('[독후 활동 예시 답]')
            o += [f'- {a}' for a in b['answer']]
        name = SAFE.sub('', f"{b['id']} {b['title']}").strip() + '.txt'
        open(os.path.join(d, name), 'w', encoding='utf-8').write('\n'.join(o).rstrip() + '\n')
        total += 1
    with zipfile.ZipFile(os.path.join(out, f'L{L}-books.zip'), 'w', zipfile.ZIP_DEFLATED) as z:
        for f in sorted(os.listdir(d)):
            z.write(os.path.join(d, f), f'L{L}/{f}')
print('books', total)
