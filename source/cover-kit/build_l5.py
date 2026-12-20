"""Level 5 (80 books, 47-671 words, US grade 2): check the book files l5_*.py and write level-5.json.
usage: python3 build_l5.py [--write]"""
import json, re, sys, os, statistics as st, importlib
from collections import Counter
from pathlib import Path
KIT = Path(__file__).resolve().parent; sys.path.insert(0, str(KIT))
DATA = KIT.parent / 'artifact-live' / 'data'
MODS = [importlib.import_module(f'l5_{c}') for c in 'abcdefghi' if (KIT / f'l5_{c}.py').exists()]
html = (KIT.parent.parent / 'index.html').read_text()
MOTIFS = set(re.findall(r'^\s{4}(\w+): \([ce]?\) =>', html[html.rfind('<script type="module">'):], re.M))
TOPICS = {'School & Friends','Everyday Life','Seasons & Weather','Cooking & Food','Fun Adventures','Health & Body','Animals','Classic Tales','Biography','World & Culture','Family and Me','Machines & Tools'}
RANGE = {'DRA 18': (47, 195), 'DRA 20': (170, 365), 'DRA 24': (330, 671)}
FKR = {'DRA 18': (-1.5, 3.4), 'DRA 20': (0.5, 3.8), 'DRA 24': (1.0, 4.3)}
PAGEMAX = {'DRA 18': 24, 'DRA 20': 32, 'DRA 24': 40}
def words(t): return re.findall(r"[A-Za-z][A-Za-z'-]*", t)
DICTW = set(json.load(open(DATA / 'dict.json')))
IRREG = {'went','came','saw','said','took','made','ran','sat','got','gave','found','thought','told','felt','knew','began','fell','flew','held','kept','left','stood','swam','threw','wrote','ate','drank','broke','caught','brought','bought','heard','hid','slid','spun','dove','woke','grew','drew','rode','shook','hung','crept','sang','won','lost','meant','sent','spent','built','dug'}
def compounds(ws):
    out = []
    for w in ws:
        if len(w) < 7 or not w.isalpha(): continue
        for k in range(3, len(w) - 2):
            a, b = w[:k], w[k:]
            if a in DICTW and b in DICTW and len(b) >= 3 and a not in ('the','for','and','out','one','any','some','her','his') or (a in ('sun','rain','snow','back','book','foot','tooth','bed','day','birth','lunch','pop','fire','sea','up','down','every','some','any','no') and b in DICTW and len(b) >= 3):
                out.append(w); break
    return out
def focus(text):
    ws = [w.lower() for w in words(text)]
    eds = [w for w in dict.fromkeys(ws) if re.fullmatch(r"[a-z]{3,}ed", w) and w not in ('need','seed','feed','bed','red','shed','speed','hundred','sled')]
    irr = [w for w in dict.fromkeys(ws) if w in IRREG]
    cps = list(dict.fromkeys(compounds(ws)))
    talk = len(re.findall(r'"[^"]+"', text))
    parts = []
    if eds or irr: parts.append('과거형 -ed : ' + ', '.join((eds[:3] + irr[:2])[:4]))
    if cps: parts.append('복합어 : ' + ', '.join(cps[:3]))
    if talk >= 3: parts.append(f'대화문 {talk}곳')
    return ' · '.join(parts)
def syl(w):
    w = w.lower().strip("'"); v = re.findall(r'[aeiouy]+', w); n = len(v)
    if w.endswith('e') and not w.endswith(('le','ee')) and n > 1: n -= 1
    return max(1, n)
def fk(pages):
    t = ' '.join(pages); ws = words(t); ns = len(re.findall(r'[.!?]+["”]?(?=\s|$)', re.sub(r'\bM(r|rs|s)\.', 'M', t)))
    return 0.39 * len(ws) / max(1, ns) + 11.8 * sum(syl(w) for w in ws) / len(ws) - 15.59

allb = [(m.BAND, b) for m in MODS for b in m.BOOKS]
MERGE = {'DRA 18': 0, 'DRA 20': 22, 'DRA 24': 30}
def nsent(pg): return len(re.findall(r'[.!?]+["”]?(?=\s|$)', re.sub(r'\bM(r|rs|s)\.', 'M', pg)))
def merge(pages, cap):
    """Join short neighbouring pages (at most cap words and three sentences) so long books are not too many pages."""
    out = []
    for pg in pages:
        if out and cap and len(words(out[-1] + ' ' + pg)) <= cap and nsent(out[-1] + ' ' + pg) <= 3:
            out[-1] += ' ' + pg
        else: out.append(pg)
    return out
for band, b in allb: b['p'] = merge(b['p'], MERGE[band])
order = {'DRA 18': 0, 'DRA 20': 1, 'DRA 24': 2}
allb.sort(key=lambda x: (order[x[0]], len(words(' '.join(x[1]['p'])))))
bad = []
old = {x['title'].lower() for x in json.load(open(DATA / 'books' / 'index.json')) if x['level'] != 5}
for t, c in Counter(b['t'] for _, b in allb).items():
    if c > 1: bad.append(f'dup title {t}')
    if t.lower() in old: bad.append(f'title used in another level: {t}')
out = []
for i, (band, b) in enumerate(allb):
    bid = f"L5-{i:03d}"; text = ' '.join(b['p']); n = len(words(text)); tag = f"{bid} {b['t']}"
    lo, hi = RANGE[band]
    if not lo <= n <= hi: bad.append(f"{tag} {band}: {n} words")
    if b['tp'] not in TOPICS: bad.append(f"{tag} topic {b['tp']}")
    if b['g'] not in 'fn': bad.append(f"{tag} genre {b['g']}")
    low = ' ' + ' '.join(w.lower() for w in words(text)) + ' '
    for w, _ in b['v']:
        if f' {w.lower()} ' not in low: bad.append(f"{tag} vocab not in text: {w}")
    if len({w.lower() for w, _ in b['v']}) != 12: bad.append(f'{tag} vocab count {len(b["v"])}')
    if b['m'] not in MOTIFS: bad.append(f"{tag} motif {b['m']}")
    if len(b['a']) != 9 or len(b['q']) != 4 or len(b['th']) != 2: bad.append(f'{tag} field counts')
    for qq in b['q']:
        if len(set(qq[1:])) != 3: bad.append(f'{tag} quiz options repeat: {qq[0]}')
    for pg in b['p']:
        ns = len(re.findall(r'[.!?]+["”]?(?=\s|$)', re.sub(r'\bM(r|rs|s)\.', 'M', pg)))
        nw = len(words(pg))
        if nw > PAGEMAX[band]: bad.append(f'{tag} page with {nw} words: {pg[:60]}')
        if ns > 3 and not re.search(r'"[^"]*[.!?,]"', pg): bad.append(f'{tag} page with {ns} sentences: {pg[:60]}')
        if pg.count('"') % 2: bad.append(f'{tag} odd quotes: {pg[:60]}')
    g = fk(b['p'])
    if not FKR[band][0] <= g <= FKR[band][1]: bad.append(f"{tag}: FK grade {g:.1f}")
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
    out.append({"id": bid, "level": 5, "title": b['t'], "motif": b['m'], "genre": "fiction" if b['g'] == 'f' else "nonfiction",
                "focus": focus(text), "summary_ko": b['s'], "pages": b['p'], "vocab": [{"word": w, "meaning_ko": k} for w, k in b['v']],
                "quiz": quiz, "think_ko": b['th'], "words": n, "answer": b['a'], "topic": b['tp'], "band": band, "_fk": g})
for bb in order:
    xs = [o for o in out if o['band'] == bb]
    if not xs: continue
    wc = [o['words'] for o in xs]; gs = [o['_fk'] for o in xs]
    sl = [len(words(s)) for o in xs for pg in o['pages'] for s in re.findall(r'[^.!?]+[.!?]+["”]?', pg) if words(s)]
    print(f"{bb}: books {len(xs)}, words {min(wc)}-{max(wc)} (avg {st.mean(wc):.0f}), pages {min(len(o['pages']) for o in xs)}-{max(len(o['pages']) for o in xs)}, sentence {st.mean(sl):.1f}, FK {min(gs):.1f}-{max(gs):.1f} avg {st.mean(gs):.1f}")
for o in out: del o['_fk']
print(len(out), 'books ·', dict(Counter(o['topic'] for o in out))); print(dict(Counter(o['genre'] for o in out)))
print('\n'.join(bad) or 'checks ok')
if '--write' in sys.argv:
    if bad: sys.exit('not written: fix the problems first')
    from gen_quiz import build
    for o in out: o['qz'] = build(o)
    print('qz', Counter(tuple(q['type'] for q in o['qz']) for o in out).most_common(3))
    json.dump(out, open(DATA / 'books' / 'level-5.json', 'w'), ensure_ascii=False)
    idx = [x for x in json.load(open(DATA / 'books' / 'index.json')) if x['level'] != 5]
    idx += [{k: o[k] for k in ('id','level','title','motif','genre','topic','words')} | {'pages': len(o['pages'])} for o in out]
    idx.sort(key=lambda x: (x['level'], x['id']))
    json.dump(idx, open(DATA / 'books' / 'index.json', 'w'), ensure_ascii=False)
    print('written', len(out))
