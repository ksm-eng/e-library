"""Level 6 (80 books, 326-1,034 words, US grade 2-3): check the book files l6_*.py and write level-6.json.
usage: python3 build_l6.py [--write]"""
import json, re, sys, statistics as st, importlib
from collections import Counter
from pathlib import Path
KIT = Path(__file__).resolve().parent; sys.path.insert(0, str(KIT))
DATA = KIT.parent / 'artifact-live' / 'data'
MODS = [importlib.import_module(p.stem) for p in sorted(KIT.glob('l6_*.py'))]
html = (KIT.parent.parent / 'index.html').read_text()
MOTIFS = set(re.findall(r'^\s{4}(\w+): \([ce]?\) =>', html[html.rfind('<script type="module">'):], re.M))
TOPICS = {'School & Friends','Everyday Life','Seasons & Weather','Cooking & Food','Fun Adventures','Health & Body','Animals','Classic Tales','Biography','World & Culture','Family and Me','Machines & Tools'}
RANGE = {'DRA 26': (326, 1034), 'DRA 28': (326, 1034), 'DRA 30': (326, 1034), 'DRA 34': (326, 1034)}
FKR = {'DRA 26': (1.2, 4.3), 'DRA 28': (1.4, 4.5), 'DRA 30': (1.6, 4.7), 'DRA 34': (1.8, 4.9)}
PAGEMAX = 62
def words(t): return re.findall(r"[A-Za-z][A-Za-z'-]*", t)
def nsent(pg): return len(re.findall(r'[.!?]+["”]?(?=\s|$)', re.sub(r'\bM(r|rs|s)\.', 'M', pg)))
def sents(pg):
    out, cur = [], ''
    for part in re.split(r'(?:(?<=[.!?])|(?<=[.!?]"))(?<!\bMr\.)(?<!\bMs\.)(?<!\bDr\.)(?<!\bMrs\.)\s+(?=["A-Z])', pg):
        cur = (cur + ' ' + part).strip()
        if cur.count('"') % 2 == 0: out.append(cur); cur = ''
    if cur: out.append(cur)
    return out
def split(pg, cap=48):
    ss = sents(pg); n = len(words(pg))
    k = max(-(-nlong(pg) // 4), -(-n // cap))
    if k <= 1 or len(ss) < 2: return [pg]
    k = min(k, len(ss)); out = []; tot = n; acc = []
    for s_ in ss:
        acc.append(s_)
        if len(out) < k - 1 and (len(words(' '.join(acc))) >= tot / k * 0.9 or nlong(' '.join(acc)) >= 4):
            out.append(' '.join(acc)); acc = []
    if acc: out.append(' '.join(acc))
    return out
def nlong(pg): return sum(len(words(x)) >= 3 for x in re.split(r'(?<=[.!?])\s+', pg))
def merge(pages, cap=48):
    pages = [x for pg in pages for x in split(pg, cap)]
    """Join short neighbouring paragraphs into one page (at most cap words and four sentences)."""
    out = []
    for pg in pages:
        if out and len(words(out[-1] + ' ' + pg)) <= cap and nlong(out[-1] + ' ' + pg) <= 4:
            out[-1] += ' ' + pg
        else: out.append(pg)
    return out
def focus6(text, g):
    talk = len(re.findall(r'"[^"]+"', text))
    if g == 'f':
        p = ['이야기 : 문제 → 해결 구조', '인물의 마음 변화']
        if talk >= 3: p.append(f'대화문 {talk}곳')
    else:
        p = ['설명문 : 중심 생각과 뒷받침 내용']
        if re.search(r'\b(because|so)\b', text): p.append('원인과 결과')
        if re.search(r'\d', text): p.append('숫자·연도 읽기')
    return ' · '.join(p)
def syl(w):
    w = w.lower().strip("'"); v = re.findall(r'[aeiouy]+', w); n = len(v)
    if w.endswith('e') and not w.endswith(('le','ee')) and n > 1: n -= 1
    return max(1, n)
def fk(pages):
    t = ' '.join(pages); ws = words(t)
    return 0.39 * len(ws) / max(1, nsent(t)) + 11.8 * sum(syl(w) for w in ws) / len(ws) - 15.59

def bandof(n): return 'DRA 26' if n < 500 else 'DRA 28' if n < 680 else 'DRA 30' if n < 860 else 'DRA 34'
KEYS = {}
for m in MODS: KEYS.update(getattr(m, 'KEYS', {}))
allb = [b for m in MODS for b in m.BOOKS]
for b in allb: b['p'] = merge(b['p'])
allb = [(bandof(len(words(' '.join(b['p'])))), b) for b in allb]
order = {'DRA 26': 0, 'DRA 28': 1, 'DRA 30': 2, 'DRA 34': 3}
allb.sort(key=lambda x: (order[x[0]], len(words(' '.join(x[1]['p'])))))
bad = []
old = {x['title'].lower() for x in json.load(open(DATA / 'books' / 'index.json')) if x['level'] != 6}
for t, c in Counter(b['t'] for _, b in allb).items():
    if c > 1: bad.append(f'dup title {t}')
    if t.lower() in old: bad.append(f'title used in another level: {t}')
out = []
for i, (band, b) in enumerate(allb):
    bid = f"L6-{i:03d}"; text = ' '.join(b['p']); n = len(words(text)); tag = f"{bid} {b['t']}"
    lo, hi = RANGE[band]
    if not lo <= n <= hi: bad.append(f"{tag} {band}: {n} words")
    if b['tp'] not in TOPICS: bad.append(f"{tag} topic {b['tp']}")
    low = ' ' + ' '.join(w.lower() for w in words(text)) + ' '
    for w, _ in b['v']:
        if f' {w.lower()} ' not in low: bad.append(f"{tag} vocab not in text: {w}")
    if len({w.lower() for w, _ in b['v']}) != 12: bad.append(f'{tag} vocab count {len(b["v"])}')
    if b['m'] not in MOTIFS: bad.append(f"{tag} motif {b['m']}")
    if len(b['a']) != 9 or len(b['q']) != 5 or len(b['th']) != 2: bad.append(f'{tag} field counts')
    for qq in b['q']:
        if len(set(qq[1:])) != 3: bad.append(f'{tag} quiz options repeat: {qq[0]}')
    for pg in b['p']:
        nw = len(words(pg))
        if nw > PAGEMAX: bad.append(f'{tag} page with {nw} words: {pg[:60]}')
        if nlong(pg) > 4 and not re.search(r'"[^"]*[.!?,]"', pg): bad.append(f'{tag} page with {nlong(pg)} sentences: {pg[:60]}')
        if pg.count('"') % 2: bad.append(f'{tag} odd quotes: {pg[:60]}')
    g = fk(b['p'])
    if not FKR[band][0] <= g <= FKR[band][1]: bad.append(f"{tag}: FK grade {g:.1f}")
    ks = KEYS.get(b['t'], [])
    if len(ks) != 3: bad.append(f'{tag} needs 3 key blanks, has {len(ks)}')
    for ch, d1, d2 in ks:
        if text.count(ch) != 1: bad.append(f'{tag} key chunk found {text.count(ch)} times: {ch}')
        if len({ch.lower(), d1.lower(), d2.lower()}) != 3: bad.append(f'{tag} key options repeat: {ch}')
        for d in (d1, d2):
            if d.lower() in text.lower(): bad.append(f'{tag} key distractor is in the text: {d}')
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
    out.append({"id": bid, "level": 6, "title": b['t'], "motif": b['m'], "genre": "fiction" if b['g'] == 'f' else "nonfiction",
                "focus": focus6(text, b['g']), "summary_ko": b['s'], "pages": b['p'], "vocab": [{"word": w, "meaning_ko": k} for w, k in b['v']],
                "quiz": quiz, "_keys": ks, "think_ko": b['th'], "words": n, "answer": b['a'], "topic": b['tp'], "band": band, "_fk": g})
for bb in order:
    xs = [o for o in out if o['band'] == bb]
    if not xs: continue
    wc = [o['words'] for o in xs]; gs = [o['_fk'] for o in xs]
    print(f"{bb}: books {len(xs)}, words {min(wc)}-{max(wc)} (avg {st.mean(wc):.0f}), pages {min(len(o['pages']) for o in xs)}-{max(len(o['pages']) for o in xs)}, FK {min(gs):.1f}-{max(gs):.1f} avg {st.mean(gs):.1f}")
    print('   ', sorted(wc))
import gen_quiz
gen_quiz.PLAN[6] = [('ox', 2), ('gram', 2)]
def keyq(o):
    S = gen_quiz.sentences(o); res = []
    for k, (ch, d1, d2) in enumerate(o['_keys']):
        hit = [(pi, s_) for pi, s_ in S if ch in s_]
        if len(hit) != 1: bad.append(f"{o['id']} key chunk not inside one sentence: {ch}"); continue
        pi, s_ = hit[0]; at = s_.index(ch); opts = [ch, d1, d2]; r = gen_quiz.H(o['id'] + ch) % 3
        opts = opts[1:r + 1] + [ch] + opts[r + 1:]
        pre, post = s_[:at], s_[at + len(ch):]
        if (pre + post).count('"') % 2: pre, post = pre.replace('"', ''), post.replace('"', '')  # drop a lone quote mark
        if not pre.strip(' "') and len(post.strip(' "')) <= 2:  # the blank is the whole sentence: show the one before it
            k0 = S.index((pi, s_))
            if k0: pv = S[k0 - 1][1]; pre = (pv if pv.count('"') % 2 == 0 else pv.replace('"', '')) + ' ' + pre
        res.append(dict(type='chunk', pi=pi, pre=pre, post=post, options=opts, answer=opts.index(ch), question=f'{pre}( ______ ){post}', _s=s_))
    return res
for i, o in enumerate(out):
    ks = keyq(o)
    base = gen_quiz.build(o, {q.pop('_s') for q in ks}); ox = [q for q in base if q['type'] == 'ox']; gr = [q for q in base if q['type'] != 'ox']
    comp = [o['quiz'][j] for j in ((0, 2, 4) if i % 2 else (1, 3, 4))]
    o['qz'] = ox + sorted(ks, key=lambda q: q['pi']) + gr + comp
    if len(o['qz']) != 10 or len(ox) != 2: bad.append(f"{o['id']} qz types {[q['type'] for q in o['qz']]}")
for o in out: del o['_fk'], o['_keys']
print(len(out), 'books ·', dict(Counter(o['topic'] for o in out))); print(dict(Counter(o['genre'] for o in out)))
print('\n'.join(bad) or 'checks ok')
if '--write' in sys.argv:
    if bad: sys.exit('not written: fix the problems first')
    json.dump(out, open(DATA / 'books' / 'level-6.json', 'w'), ensure_ascii=False)
    idx = [x for x in json.load(open(DATA / 'books' / 'index.json')) if x['level'] != 6]
    idx += [{k: o[k] for k in ('id','level','title','motif','genre','topic','words')} | {'pages': len(o['pages'])} for o in out]
    idx.sort(key=lambda x: (x['level'], x['id']))
    json.dump(idx, open(DATA / 'books' / 'index.json', 'w'), ensure_ascii=False)
    print('written', len(out))
