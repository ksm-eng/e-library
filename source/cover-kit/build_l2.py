import json, re, sys, statistics as st
from collections import Counter
sys.path.insert(0, '.')
import l2_a, l2_b, l2_c, l2_d
app = open('/home/user/english-reader/artifact-live/assets/app-v31.js').read()
MOTIFS = set(re.findall(r'^\s{4}(\w+): \([ce]?\) =>', app, re.M))
RANGE = {'DRA 2': (22, 47), 'DRA 3': (40, 66), 'DRA 4': (58, 92), 'DRA 6': (84, 123)}
PATS = ['sh','ch','th','wh','ck','ng','bl','cl','fl','gl','pl','sl','br','cr','dr','fr','gr','tr','sk','sn','sp','st','sw','tw','nd','nk','mp','nt']
def words(t): return re.findall(r"[A-Za-z][A-Za-z'-]*", t)
def focus(text):
    ws = [w for w in words(text) if w.islower()]
    STOP = {'the','then','them','this','that','they','there','these','those','with','and','than','thing','things','think','what','when','where','which','who','why','she','sing'}
    hits = {}
    for p in PATS:
        END = p in ('nd','nk','mp','nt','ng','ck')
        ex = [w for w in dict.fromkeys(ws) if w not in STOP and "'" not in w and len(w) > 2 and (w.rstrip('s').endswith(p) if END else w.startswith(p))]
        if ex: hits[p] = ex
    top = sorted(hits, key=lambda p: -len(hits[p]))[:4]
    top = [p for p in PATS if p in top]
    exs = list(dict.fromkeys(e for p in top for e in hits[p][:2]))[:6]
    return ' · '.join(top) + ' : ' + ', '.join(exs)
out, bad = [], []
allb = []
for mod in (l2_a, l2_b, l2_c, l2_d):
    for b in mod.BOOKS: allb.append((mod.BAND, b))
order = {'DRA 2': 0, 'DRA 3': 1, 'DRA 4': 2, 'DRA 6': 3}
allb.sort(key=lambda x: (order[x[0]], len(words(' '.join(x[1]['p'])))))
titles = Counter(b['t'] for _, b in allb)
for t, c in titles.items():
    if c > 1: bad.append(f'dup title {t}')
for i, (band, b) in enumerate(allb):
    bid = f"L2-{i:03d}"; text = ' '.join(b['p']); n = len(words(text))
    lo, hi = RANGE[band]
    if not lo <= n <= hi: bad.append(f"{bid} {band} {b['t']}: {n} words")
    low = ' ' + ' '.join(w.lower() for w in words(text)) + ' '
    for w, _ in b['v']:
        if f' {w.lower()} ' not in low: bad.append(f"{bid} {b['t']} vocab not in text: {w}")
    if b['m'] not in MOTIFS: bad.append(f"{bid} motif {b['m']}")
    if len(b['a']) != 9 or len(b['q']) != 3 or len(b['th']) != 2: bad.append(f'{bid} field counts')
    for pg in b['p']:
        ns = len(re.findall(r'[.!?]+["”]?(?=\s|$)', re.sub(r'\bMrs?\.', 'Mr', pg)))
        if ns > 2 and not re.search(r'"[^"]*[.!?]"', pg): bad.append(f'{bid} page with {ns} sentences: {pg}')
    quiz = []
    for j, (qq, right, w1, w2) in enumerate(b['q']):
        opts = [right, w1, w2]; r = (i + j) % 3
        opts = opts[1:r+1] + [right] + opts[r+1:]
        quiz.append({"type": "comprehension", "question": qq, "options": opts, "answer": opts.index(right)})
    meanings = [k for _, k in b['v']]
    for j, (w, k) in enumerate(b['v'][-3:] if i % 2 else b['v'][:3]):
        others = [m for m in meanings if m != k]
        d1, d2 = others[(j * 3 + i) % len(others)], others[(j * 3 + 1 + i) % len(others)]
        if d1 == d2: d2 = others[(j * 3 + 2 + i) % len(others)]
        opts = [k, d1, d2]; r = (i + j + 1) % 3
        opts = opts[1:r+1] + [k] + opts[r+1:]
        quiz.append({"type": "vocabulary", "question": f"'{w}'의 뜻은?", "options": opts, "answer": opts.index(k)})
    out.append({"id": bid, "level": 2, "title": b['t'], "motif": b['m'], "genre": "fiction" if b['g'] == 'f' else "nonfiction",
                "focus": focus(text), "summary_ko": b['s'], "pages": b['p'], "vocab": [{"word": w, "meaning_ko": k} for w, k in b['v']],
                "quiz": quiz, "think_ko": b['th'], "words": n, "answer": b['a'], "topic": b['tp'], "band": band})
for bb in order:
    xs = [o for o in out if o['band'] == bb]
    wc = [o['words'] for o in xs]
    sl = [len(words(s)) for o in xs for pg in o['pages'] for s in re.findall(r'[^.!?]+[.!?]+["”]?', pg) if words(s)]
    print(f"{bb}: books {len(xs)}, words {min(wc)}-{max(wc)} (avg {st.mean(wc):.0f}), pages {min(len(o['pages']) for o in xs)}-{max(len(o['pages']) for o in xs)}, mean sentence {st.mean(sl):.1f}")
print(len(out), Counter(o['topic'] for o in out)); print(Counter(o['genre'] for o in out))
print('\n'.join(bad) or 'checks ok')
json.dump(out, open('/tmp/claude-0/s/989123543415/scratchpad/level-2.new.json', 'w'), ensure_ascii=False, indent=1)
