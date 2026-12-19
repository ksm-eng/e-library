import json, re, sys, statistics as st
from collections import Counter
sys.path.insert(0, '.')
import importlib
MODS = [importlib.import_module(m) for m in ('l4_a','l4_b','l4_c','l4_d','l4_e') if __import__('os').path.exists(m+'.py')]
app = open('/home/user/english-reader/artifact-live/assets/app-v31.js').read()
MOTIFS = set(re.findall(r'^\s{4}(\w+): \([ce]?\) =>', app, re.M))
RANGE = {'DRA 12': (165, 215), 'DRA 13': (195, 245), 'DRA 14': (230, 280), 'DRA 16': (255, 310), 'DRA 18': (285, 371)}
def words(t): return re.findall(r"[A-Za-z][A-Za-z'-]*", t)
STOP = {'you','your','yours','could','would','should','four','touch','young','through','though','thought','group','soup','country','cousin','enough','tough','trouble','double','courage','four','pour','poured','course','journey',
'snow','grow','grows','know','knew','show','showed','slow','slowly','low','yellow','window','windows','follow','followed','own','bowl','blow','throw','below','tomorrow','borrow','arrow','pillow','shadow','shadows','flow','flows','glow','row','rows','crow',
'are','care','where','there','here','were','fire','tired','hire','wire','sure','pure','cure','more','before','store','short','word','words','work','works','worked','world','worm','worse','worry','worried','warm','war','water','toward','towards','quarter','reward',
'early','heard','learn','learned','earth','bear','pear','wear','near','hear','dear','year','ear','ears','clear','heart','very','every','everyone','everything','other','another','mother','brother','father','sister','after','over','under','never','ever','water','paper','her','their','there','them','then','these','very','merry','berry','berries','cherry','cherries','carry','carried','sorry','story','stories','horrible','orange','forest','around','about','out','our','hour','hours'}
STOP -= {'around','about','out','our','hour','hours','her','after','over','under','never','other','paper','sister','brother','father','mother'}
LABELS = ['ar','or','er·ir·ur','ou·ow','oi·oy']
def kind(w):
    out = []
    if re.search(r'(?<![weq])ar(?![aeiouy])', w) and not re.search(r'ear', w): out.append('ar')
    if re.search(r'(?<!w)or(?![aeiouy])|ore$', w): out.append('or')
    if re.search(r'(er|ir|ur)(?![aeiouyr])', w) and not re.search(r'ere$|ire$|ure$', w): out.append('er·ir·ur')
    if re.search(r'ou(?!gh)|ow', w): out.append('ou·ow')
    if re.search(r'oi|oy', w): out.append('oi·oy')
    return out
def focus(text):
    ws = [w for w in words(text) if w.islower() and "'" not in w and len(w) > 2 and w not in STOP]
    hits = {}
    for w in dict.fromkeys(ws):
        for k in kind(w): hits.setdefault(k, []).append(w)
    top = sorted(hits, key=lambda p: -len(hits[p]))[:3]
    top = [p for p in LABELS if p in top]
    exs = list(dict.fromkeys(e for p in top for e in hits[p][:2]))[:6]
    return ' · '.join(top) + ' : ' + ', '.join(exs)
out, bad = [], []
allb = []
for mod in MODS:
    for b in mod.BOOKS: allb.append((mod.BAND, b))
order = {'DRA 12': 0, 'DRA 13': 1, 'DRA 14': 2, 'DRA 16': 3, 'DRA 18': 4}
allb.sort(key=lambda x: (order[x[0]], len(words(' '.join(x[1]['p'])))))
titles = Counter(b['t'] for _, b in allb)
old = {x['title'].lower() for x in json.load(open('/home/user/english-reader/artifact-live/data/books/index.json')) if x['level'] in (1, 2, 3)}
for _, b in allb:
    if b['t'].lower() in old: bad.append(f"title used in L1-L3: {b['t']}")
for t, c in titles.items():
    if c > 1: bad.append(f'dup title {t}')
for i, (band, b) in enumerate(allb):
    bid = f"L4-{i:03d}"; text = ' '.join(b['p']); n = len(words(text))
    lo, hi = RANGE[band]
    if not lo <= n <= hi: bad.append(f"{bid} {band} {b['t']}: {n} words")
    low = ' ' + ' '.join(w.lower() for w in words(text)) + ' '
    for w, _ in b['v']:
        if f' {w.lower()} ' not in low: bad.append(f"{bid} {b['t']} vocab not in text: {w}")
    if b['m'] not in MOTIFS: bad.append(f"{bid} motif {b['m']}")
    if len(b['a']) != 9 or len(b['q']) != 4 or len(b['th']) != 2: bad.append(f'{bid} field counts')
    for pg in b['p']:
        ns = len(re.findall(r'[.!?]+["”]?(?=\s|$)', re.sub(r'\bMrs?\.', 'Mr', pg)))
        if ns > 3 and not re.search(r'"[^"]*[.!?]"', pg): bad.append(f'{bid} page with {ns} sentences: {pg}')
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
    out.append({"id": bid, "level": 4, "title": b['t'], "motif": b['m'], "genre": "fiction" if b['g'] == 'f' else "nonfiction",
                "focus": focus(text), "summary_ko": b['s'], "pages": b['p'], "vocab": [{"word": w, "meaning_ko": k} for w, k in b['v']],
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
    if not 1.0 <= g <= 3.6: bad.append(f"{o['id']} {o['title']}: FK grade {g:.1f}")
for bb in [b for b in order if any(o['band'] == b for o in out)]:
    gs = [o['_fk'] for o in out if o['band'] == bb]; print(f"  {bb} FK grade {min(gs):.1f}-{max(gs):.1f} avg {st.mean(gs):.1f}")
for o in out: del o['_fk']
print(len(out), Counter(o['topic'] for o in out)); print(Counter(o['genre'] for o in out))
print('\n'.join(bad) or 'checks ok')
json.dump(out, open('/tmp/claude-0/s/989123543415/scratchpad/level-4.new.json', 'w'), ensure_ascii=False, indent=1)
