import json, re, sys, statistics as st
sys.path.insert(0, '.')
from l1_books_a import BOOKS_A
from l1_books_b import BOOKS_B
def _wc(b): return len(re.findall(r"[A-Za-z][A-Za-z'-]*", ' '.join(b['p'])))
LV = {1: 0, 2: 1, 4: 1, 3: 2, 5: 2}
BOOKS = sorted(BOOKS_A + BOOKS_B, key=lambda b: (LV[b['band']], _wc(b)))
assert len(BOOKS) == 60, len(BOOKS)
BAND = {1: 'DRA A', 2: 'DRA 1', 3: 'DRA 2', 4: 'DRA 1', 5: 'DRA 2'}
out, bad = [], []
def words(t): return re.findall(r"[A-Za-z][A-Za-z'-]*", t)
for i, b in enumerate(BOOKS):
    bid = f"L1-{i:03d}"
    text = ' '.join(b['p'])
    low = ' ' + ' '.join(w.lower() for w in words(text)) + ' '
    for w, _ in b['v']:
        if f' {w.lower()} ' not in low: bad.append(f"{bid} vocab not in text: {w}")
    assert len(b['a']) == 9, bid
    # app-style picture quiz candidates (sentences >=3 words with a vocab word once)
    voc = [w.lower() for w, _ in b['v']]
    cand = set()
    for pg in b['p']:
        for s in re.findall(r'[^.!?]+[.!?]+["”’]?|[^.!?]+$', pg):
            ws = [x.lower() for x in words(s)]
            if len(ws) >= 3:
                for w in ws:
                    if w in voc and ws.count(w) == 1: cand.add(w)
    if len(cand) < 4: bad.append(f"{bid} only {len(cand)} quiz words: {sorted(cand)}")
    meanings = [k for _, k in b['v']]
    quiz = []
    for j, (w, k) in enumerate(b['v'][:6]):
        others = [m for m in meanings if m != k]
        d1, d2 = others[(j * 3) % len(others)], others[(j * 3 + 1) % len(others)]
        opts = [k, d1, d2]; r = j % 3; opts = opts[1:r+1] + [k] + opts[r+1:] if r else opts
        quiz.append({"type": "vocabulary", "question": f"'{w}'의 뜻은?", "options": opts, "answer": opts.index(k)})
    n = len(words(text))
    if not 15 <= n <= 61: bad.append(f"{bid} {b['t']}: {n} words (15-61)")
    out.append({"id": bid, "level": 1, "title": b['t'], "motif": b['m'], "genre": "fiction" if b['g'] == 'f' else "nonfiction",
                "focus": b['fo'], "summary_ko": b['s'], "pages": b['p'], "vocab": [{"word": w, "meaning_ko": k} for w, k in b['v']],
                "quiz": quiz, "think_ko": b['th'], "words": n, "answer": b['a'], "topic": b['tp'], "band": BAND[b['band']]})
for bb in ['DRA A', 'DRA 1', 'DRA 2']:
    xs = [o for o in out if o['band'] == bb]
    wc = [o['words'] for o in xs]
    sl = [len(words(s)) for o in xs for pg in o['pages'] for s in re.findall(r'[^.!?]+[.!?]+["”’]?', pg) if words(s)]
    print(f"band {bb}: books {len(xs)}, words {min(wc)}-{max(wc)} (avg {st.mean(wc):.0f}), pages {min(len(o['pages']) for o in xs)}-{max(len(o['pages']) for o in xs)}, mean sentence {st.mean(sl):.1f} words")
from collections import Counter
print(Counter(o['topic'] for o in out)); print(Counter(o['genre'] for o in out))
print('\n'.join(bad) or 'checks ok')
json.dump(out, open('/tmp/claude-0/s/989123543415/scratchpad/level-1.new.json', 'w'), ensure_ascii=False, indent=1)
