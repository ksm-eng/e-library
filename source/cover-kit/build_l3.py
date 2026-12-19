import json, re, sys, statistics as st
from collections import Counter
sys.path.insert(0, '.')
import importlib
MODS = [importlib.import_module(m) for m in ('l3_a','l3_b','l3_c','l3_d') if __import__('os').path.exists(m+'.py')]
app = open('/home/user/english-reader/artifact-live/assets/app-v31.js').read()
MOTIFS = set(re.findall(r'^\s{4}(\w+): \([ce]?\) =>', app, re.M))
RANGE = {'DRA 6': (60, 97), 'DRA 8': (95, 136), 'DRA 10': (132, 180), 'DRA 12': (175, 229)}
def words(t): return re.findall(r"[A-Za-z][A-Za-z'-]*", t)
STOP = {'have','give','live','come','some','done','gone','love','move','none','one','above','glove','gloves','were','there','where','here','are','were','sure','whose','lose','prove','eye','bye',
        'now','how','cow','cows','down','town','brown','wow','flower','flowers','power','crown','towel','owl','owls','allow','crowd','vowel','tower','shower',
        'head','bread','ready','heavy','breakfast','sweat','dead','read','instead','weather','feather','leather','spread','breath','meant','great','break','steak','idea','ocean','area','early','learn','learned','earth','heard','bear','pear','wear','tear','sweater','said','again','against','says','eyes','pleasant','threat','health','healthy','treasure','measure','sea','heart','heads','swallow','window','windows','pillow','pillows','yellow','follow','followed','knowledge','frown','frowned','garage','crowded','howl','growl','growled','shower','bowed','bow','allowed','downstairs','sweater','creature','creatures','heading','anyone','everyone','someone','comes','become','becomes','office','practice','detective','detectives','machine','machines','recipe','earn','earned','beard','plaid','lives','sew','promise','engine','favorite','police','magazine','captive','active','notice','justice','palace','twenty-one','twenty-three','nobody'}
LABELS = ['a_e','i_e','o_e','u_e','ai·ay','ee·ea','oa·ow','ue·ew']
def kind(w):
    b = w[:-1] if w.endswith('s') and not w.endswith('ss') else w
    out = []
    m = re.search(r'(^|[^aeiou])([aiou])[bcdfgklmnpstvz]e$', b)
    if m: out.append(m.group(2) + '_e')
    if re.search(r'ai|ay', w) and 'air' not in w: out.append('ai·ay')
    if re.search(r'ee|ea', w) and not re.search(r'ear$|ears$', w): out.append('ee·ea')
    if re.search(r'oa|ow', w) and not re.search(r'oar', w): out.append('oa·ow')
    if re.search(r'ue|ew', w) and not re.search(r'que|gue', w): out.append('ue·ew')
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
order = {'DRA 6': 0, 'DRA 8': 1, 'DRA 10': 2, 'DRA 12': 3}
allb.sort(key=lambda x: (order[x[0]], len(words(' '.join(x[1]['p'])))))
titles = Counter(b['t'] for _, b in allb)
old = {x['title'].lower() for x in json.load(open('/home/user/english-reader/artifact-live/data/books/index.json')) if x['level'] in (1, 2)}
for _, b in allb:
    if b['t'].lower() in old: bad.append(f"title used in L1/L2: {b['t']}")
for t, c in titles.items():
    if c > 1: bad.append(f'dup title {t}')
for i, (band, b) in enumerate(allb):
    bid = f"L3-{i:03d}"; text = ' '.join(b['p']); n = len(words(text))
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
    out.append({"id": bid, "level": 3, "title": b['t'], "motif": b['m'], "genre": "fiction" if b['g'] == 'f' else "nonfiction",
                "focus": focus(text), "summary_ko": b['s'], "pages": b['p'], "vocab": [{"word": w, "meaning_ko": k} for w, k in b['v']],
                "quiz": quiz, "think_ko": b['th'], "words": n, "answer": b['a'], "topic": b['tp'], "band": band})
for bb in [b for b in order if any(o['band'] == b for o in out)]:
    xs = [o for o in out if o['band'] == bb]
    wc = [o['words'] for o in xs]
    sl = [len(words(s)) for o in xs for pg in o['pages'] for s in re.findall(r'[^.!?]+[.!?]+["”]?', pg) if words(s)]
    print(f"{bb}: books {len(xs)}, words {min(wc)}-{max(wc)} (avg {st.mean(wc):.0f}), pages {min(len(o['pages']) for o in xs)}-{max(len(o['pages']) for o in xs)}, mean sentence {st.mean(sl):.1f}")
print(len(out), Counter(o['topic'] for o in out)); print(Counter(o['genre'] for o in out))
print('\n'.join(bad) or 'checks ok')
json.dump(out, open('/tmp/claude-0/s/989123543415/scratchpad/level-3.new.json', 'w'), ensure_ascii=False, indent=1)
