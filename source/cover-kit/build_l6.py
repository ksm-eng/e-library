import json, re, sys, statistics as st
from collections import Counter
sys.path.insert(0, '.')
import importlib
MODS = [importlib.import_module(m) for m in ('l6_a','l6_b','l6_c','l6_d','l6_e','l6_f','l6_g','l6_h') if __import__('os').path.exists(m+'.py')]
app = open('/home/user/english-reader/artifact-live/assets/app-v34.js').read()
MOTIFS = set(re.findall(r'^\s{4}(\w+): \([ce]?\) =>', app, re.M))
RANGE = {'DRA 26': (180, 290), 'DRA 28': (260, 370), 'DRA 30': (340, 460), 'DRA 34': (430, 580)}
def words(t): return re.findall(r"[A-Za-z][A-Za-z'-]*", t)
DICTW = set(json.load(open('/home/user/english-reader/artifact-live/data/dict.json')))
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
out, bad = [], []
allb = []
for mod in MODS:
    for b in mod.BOOKS: allb.append((mod.BAND, b))
print('books', len(allb))
order = {'DRA 26': 0, 'DRA 28': 1, 'DRA 30': 2, 'DRA 34': 3}
allb.sort(key=lambda x: (order[x[0]], len(words(' '.join(x[1]['p'])))))
titles = Counter(b['t'] for _, b in allb)
old = {x['title'].lower() for x in json.load(open('/home/user/english-reader/artifact-live/data/books/index.json')) if x['level'] in (1, 2, 3, 4, 5, 7)}
for _, b in allb:
    if b['t'].lower() in old: bad.append(f"title used in other level: {b['t']}")
for t, c in titles.items():
    if c > 1: bad.append(f'dup title {t}')
for i, (band, b) in enumerate(allb):
    bid = f"L6-{i:03d}"; text = ' '.join(b['p']); n = len(words(text))
    lo, hi = RANGE[band]
    if not lo <= n <= hi: bad.append(f"{bid} {band} {b['t']}: {n} words")
    low = ' ' + ' '.join(w.lower() for w in words(text)) + ' '
    for w, _ in b['v']:
        if f' {w.lower()} ' not in low: bad.append(f"{bid} {b['t']} vocab not in text: {w}")
    if b['m'] not in MOTIFS: bad.append(f"{bid} motif {b['m']}")
    if len(b['a']) != 9 or len(b['q']) != 5 or len(b['th']) != 2: bad.append(f'{bid} field counts')
    for pg in b['p']:
        ns = len(re.findall(r'[.!?]+["”]?(?=\s|$)', re.sub(r'\bM(r|rs|s)\.', 'M', pg)))
        nw = len(words(pg))
        if nw > 62: bad.append(f'{bid} page with {nw} words: {pg[:50]}')
        if ns > 4 and not re.search(r'"[^"]*[.!?]"', pg): bad.append(f'{bid} page with {ns} sentences: {pg}')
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
                "quiz": quiz, "think_ko": b['th'], "words": n, "answer": b['a'], "topic": b['tp'], "band": band})
for bb in [b for b in order if any(o['band'] == b for o in out)]:
    xs = [o for o in out if o['band'] == bb]
    wc = [o['words'] for o in xs]
    sl = [len(words(s)) for o in xs for pg in o['pages'] for s in re.findall(r'[^.!?]+[.!?]+["”]?', pg) if words(s)]
    print(f"{bb}: books {len(xs)}, words {min(wc)}-{max(wc)} (avg {st.mean(wc):.0f}), pages {min(len(o['pages']) for o in xs)}-{max(len(o['pages']) for o in xs)}, mean sentence {st.mean(sl):.1f}")
def syl(w):
    w = w.lower().strip("'"); v = re.findall(r'[aeiouy]+', w); n = len(v)
    if w.endswith('e') and not w.endswith(('le','ee')) and n > 1: n -= 1
    return max(1, n)
def fk(o):
    t = ' '.join(o['pages']); ws = words(t); ns = len(re.findall(r'[.!?]+["”]?(?=\s|$)', re.sub(r'\bM(r|rs|s)\.', 'M', t)))
    return 0.39 * len(ws) / ns + 11.8 * sum(syl(w) for w in ws) / len(ws) - 15.59
for o in out:
    g = fk(o); o['_fk'] = g
    lo_fk = {'DRA 26': 1.8, 'DRA 28': 2.1, 'DRA 30': 2.4, 'DRA 34': 2.5}[o['band']]
    hi_fk = {'DRA 26': 5.2, 'DRA 28': 5.2, 'DRA 30': 5.6, 'DRA 34': 5.8}[o['band']]
    if not lo_fk <= g <= hi_fk: bad.append(f"{o['id']} {o['title']}: FK grade {g:.1f}")
for bb in [b for b in order if any(o['band'] == b for o in out)]:
    gs = [o['_fk'] for o in out if o['band'] == bb]; print(f"  {bb} FK grade {min(gs):.1f}-{max(gs):.1f} avg {st.mean(gs):.1f}")
for o in out: del o['_fk']
print(len(out), Counter(o['topic'] for o in out)); print(Counter(o['genre'] for o in out))
print('\n'.join(bad) or 'checks ok')
json.dump(out, open('/tmp/claude-0/s/989123543415/scratchpad/level-6.new.json', 'w'), ensure_ascii=False, indent=1)
