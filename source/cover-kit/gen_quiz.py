# Builds the picture quiz ("qz") for Level 2-5 books.
# L2: word x3 + O/X x3 · L3: word x2 + O/X x2 + phrase blank x3 · L4, L5: word x2 + O/X x2 + phrase blank x2 + grammar x2
import json, re, hashlib, sys
import os
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'artifact-live', 'data', 'books') + '/'
PLAN = {2: [('word', 3), ('ox', 3)], 3: [('word', 2), ('ox', 2), ('chunk', 3)], 4: [('word', 2), ('ox', 2), ('chunk', 2), ('gram', 2)], 5: [('word', 2), ('ox', 2), ('chunk', 2), ('gram', 2)]}
H = lambda s: int(hashlib.md5(s.encode()).hexdigest()[:8], 16)
TOK = re.compile(r"[A-Za-z][A-Za-z'-]*")
CORPUS = set()
for n in range(1, 8):
    for b in json.load(open(f'{D}level-{n}.json')):
        CORPUS |= {w.lower() for w in TOK.findall(' '.join(b['pages']))}
ANT = {}
for a, b in [('big','small'),('hot','cold'),('happy','sad'),('day','night'),('old','new'),('fast','slow'),
             ('left','right'),('wet','dry'),('black','white'),('long','short'),('loud','quiet'),('empty','full'),('summer','winter'),
             ('boy','girl'),('morning','night'),('tall','short'),('open','closed'),('young','old'),('dark','bright'),('early','late'),('heavy','light'),
             ('top','bottom'),('front','back'),('sun','moon'),('warm','cold'),('soft','hard'),('cat','dog'),('mom','dad'),('red','blue'),
             ('green','yellow'),('pink','purple'),('orange','gray'),('brown','white'),('cow','pig'),('hen','duck'),('fish','bird'),('happy','scared'),('brother','sister'),('grandma','grandpa'),('happy','angry'),('north','south'),('east','west'),
             ('hungry','full'),('clean','dirty'),('high','low'),('rich','poor'),('strong','weak'),('thick','thin'),('spring','fall')]:
    ANT.setdefault(a, []).append(b); ANT.setdefault(b, []).append(a)
GENDER = {'boy','girl','mom','dad','brother','sister','grandma','grandpa'}
NUM = ['one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve']
for i, a in enumerate(NUM):
    if i: ANT.setdefault(a, []).extend([NUM[j] for j in (i - 1, i + 1) if 1 <= j < len(NUM)])
DET = {'the','a','an','his','her','their','my','our','your','its','this','that','some','every','each','two','three'}
PREP = {'in','on','at','to','into','onto','from','with','under','over','by','for','through','across','behind','near','around','after','before','inside','beside','past','along','toward','towards'}
BARE = {'home','school','bed','night','town','work','lunch','dinner','breakfast','church','space','water','land','sea'}
STOPN = {'and','but','or','so','when','because','then','to','that','who','which','while','until','as','if'}
NAMES = ['Tom','Lily','Max','Rosa','Ben','Nina','Sam','Kate','Leo','Ivy','Omar','Zoe','Finn','Mia','Raj','Lucy']
COLL = {'family','team','class','group','crowd','herd','flock','pack','band','crew','troop','staff','couple','everyone','everybody'}

def norm(t): return ' '.join(re.sub(r"[^a-z' ]", ' ', t.lower()).split())
def form(w):
    w = w.lower()
    return 'g' if w.endswith('ing') else 'd' if w.endswith('ed') else 's' if w.endswith('s') and not w.endswith('ss') else 'l' if w.endswith('ly') else '0'
def cap(src, w): return w[0].upper() + w[1:] if src[0].isupper() else w

TAGV = re.compile(r"^\W*(\w+\W+){0,3}?(said|asked|called|shouted|cried|whispered|replied|yelled|laughed|added|explained|told|answered|sighed|groaned|mumbled|begged|thought)\b", re.I)
def sentences(b):
    out = []
    for pi, pg in enumerate(b['pages']):
        ps = []
        for m in re.finditer(r'[^.!?]+[.!?]+["”’]?|[^.!?]+$', pg):
            s = m.group().strip()
            if not s: continue
            if ps and (re.search(r'\b(Mr|Mrs|Ms|Dr|St)\.$', ps[-1]) or (re.search(r'[?!,]["”]$', ps[-1]) and (s[0].islower() or TAGV.search(s)))):
                ps[-1] += ' ' + s
            else: ps.append(s)
        out += [(pi, s) for s in ps if re.search('[A-Za-z]', s)]
    return out

def build(b, avoid=()):
    lv = b['level']; S = sentences(b); ALL = ' ' + norm(' '.join(b['pages'])) + ' '
    voc = [v['word'].lower() for v in b['vocab'] if ' ' not in v['word']]
    fits = lambda s: (' ' + norm(s) + ' ') in ALL
    used = set(avoid); qz = {}
    def toks(s): return [(m.group(), m.start()) for m in TOK.finditer(s)]
    names = {t for _, s in S for t, at in toks(s) if at > 0 and t[0].isupper() and t not in ('I', 'Mr', 'Mrs', 'Ms', 'Dr')}
    chars = set(TOK.findall(b['answer'][0])) if b.get('genre') == 'fiction' and b.get('answer') else set()
    def spread(cands, want, key):
        out = []
        if not cands: return out
        for q in range(want * 3):
            st = (q * len(cands)) // max(1, want * 3)
            for z in range(len(cands)):
                c = cands[(st + z) % len(cands)]
                if c['s'] not in used and key(c) not in {key(x) for x in out}:
                    out.append(c); used.add(c['s']); break
            if len(out) >= want: break
        return out
    # --- word: picture + two vocab words
    def words(want):
        cands = []
        for pi, s in S:
            ts = toks(s); lw = [t.lower() for t, _ in ts]
            if len(ts) < 3: continue
            for t, at in ts:
                l = t.lower()
                if l in voc and lw.count(l) == 1:
                    pool = [w for w in voc if w != l and w not in lw and form(w) == form(l) and not fits(s[:at] + w + s[at + len(t):])]
                    pool = pool or [w for w in voc if w != l and w not in lw and not fits(s[:at] + w + s[at + len(t):])]
                    if pool: cands.append(dict(pi=pi, s=s, w=t, at=at, d=cap(t, pool[H(b['id'] + l) % len(pool)])))
        out = spread(cands, want, lambda c: c['w'].lower())
        res = []
        for c in out:
            opts = [c['d'], c['w']] if H(b['id'] + c['s']) % 2 else [c['w'], c['d']]
            pre, post = c['s'][:c['at']], c['s'][c['at'] + len(c['w']):]
            res.append(dict(type='word', pi=c['pi'], pre=pre, post=post, options=opts, answer=opts.index(c['w']), question=f'{pre}( ___ ){post}'))
        return res
    # --- O/X: the page sentence, or the same sentence with one word changed
    def ox(want):
        cands = []
        for pi, s in S:
            ts = toks(s)
            if not (4 <= len(ts) <= 14) or re.search(r'["“”?]', s): continue
            lw = [t.lower() for t, _ in ts]; swaps = []
            for t, at in ts:
                l = t.lower()
                if lw.count(l) != 1: continue
                pw = s[:at].split()[-1].lower() if s[:at].split() else ''
                if l in ('fall', 'spring') and pw not in ('the', 'in', 'this', 'next', 'last', 'every', 'that'): continue  # only the season, not the verb
                if l in ('left', 'right', 'top', 'bottom', 'front', 'back') and pw not in ('the', 'his', 'her', 'its', 'their', 'my', 'your', 'our'): continue  # only the noun use
                if t in ('Black', 'White'): continue  # people, not colors
                nx1 = s[at + len(t):].split()[0].lower().strip('.,!?') if s[at + len(t):].split() else ''
                if l == 'long' and nx1 == 'ago': continue  # 'long ago' has no opposite
                if l in ('full', 'empty') and nx1 == 'of': continue  # 'full of' is not an adjective swap
                if l in ('open', 'closed') and (at == 0 or pw in ('to', 'will', 'can', 'could', 'would', 'please', 'did', "didn't", "don't")): continue  # verb, not adjective
                if (l, nx1) in (('happy', 'birthday'), ('empty', 'lot')) or (pw, l) in (('traffic', 'light'),): continue  # fixed phrases
                if l == 'fish' or (l == 'can' and pw in DET): continue  # plural 'fish' / the noun 'can'
                if l in GENDER and re.search(r"\b(he|him|his|she|her|hers|himself|herself)\b", s.lower()): continue  # would clash with a pronoun
                for a in ANT.get(l, []):
                    ns = s[:at] + cap(t, a) + s[at + len(t):]
                    if a not in lw and not fits(ns): swaps.append((0, ns))
                nxt = lw[lw.index(l) + 1] if lw.index(l) + 1 < len(lw) else ''
                if l in ('is', 'are', 'was', 'were', 'can', 'could', 'will') and not re.search(r"\b(not|never|no|nothing|n't)\b|n't", s.lower()) and at > 0 \
                        and nxt and s[at + len(t):at + len(t) + 1] == ' ' and nxt not in ('about','also','still','just','only','so','very','almost','all','already') and lw[0] != 'there' and len(lw) <= 11:
                    ns = s[:at] + (t + 'not' if l == 'can' else t + ' not') + s[at + len(t):]
                    if not fits(ns): swaps.append((1, ns))
            if not swaps:
                for t, at in ts:
                    pvw = s[:at].split()[-1] if s[:at].split() else ''; nxw = s[at + len(t):].split()[0] if s[at + len(t):].split() else ''
                    if at > 0 and t in names and t in chars and lw.count(t.lower()) == 1 and pvw.lower() not in DET and not pvw[:1].isupper() and not nxw[:1].isupper() and not nxw.startswith("'"):
                        pool = [nm for nm in NAMES if nm.lower() not in ALL and nm[0] != t[0]]
                        swaps.append((2, s[:at] + pool[H(b['id'] + s) % len(pool)] + s[at + len(t):])); break
            if swaps:
                x = sorted(swaps)[0][1]
                x = re.sub(r"\b([Aa])n? (?=[A-Za-z])(\w)", lambda m: m.group(1) + ('n ' if m.group(2).lower() in 'aeio' else ' ') + m.group(2), x)
                cands.append(dict(pi=pi, s=s, x=x))
        out = spread(cands, want, lambda c: c['s'])
        res = []; base = H(b['id'] + 'ox')
        for k, c in enumerate(sorted(out, key=lambda c: c['pi'])):
            true = (base + k) % 2 == 0
            res.append(dict(type='ox', pi=c['pi'], s=c['s'] if true else c['x'], options=['O', 'X'], answer=0 if true else 1, question=c['s'] if true else c['x']))
        return res
    # --- phrase blank: "in the garden" style chunks
    def chunks_of(s):
        ts = toks(s); res = []
        for i, (t, at) in enumerate(ts):
            if t.lower() not in PREP or i + 1 >= len(ts): continue
            j = i + 1; nxt = ts[j][0]
            if nxt.lower() in DET:
                j += 1
                if j >= len(ts): continue
            elif not (nxt.lower() in BARE or (nxt[0].isupper() and t.lower() != 'to')): continue
            end = None
            for k in range(j, min(len(ts), i + 4)):
                w, wat = ts[k]
                if w.lower() in STOPN or w.lower() in PREP or w.lower() == 'of': break
                rest = s[wat + len(w):]
                nx = ts[k + 1][0].lower() if k + 1 < len(ts) else ''
                if not rest.strip() or rest[:1] in '.!?;' or (rest[:1] == ',' and at == 0) or (rest[:1] == ' ' and nx in ('and', 'but', 'so', 'when', 'because', 'until', 'while')):
                    end = k; break
            if end is None: continue
            ch = s[at: ts[end][1] + len(ts[end][0])]
            if 2 <= len(ch.split()) <= 4 and not re.search(r'\b(Mr|Mrs|Ms|Dr|St)$', ch): res.append((at, ch))
        return res
    def chunk(want):
        allch = [(pi, s, at, ch) for pi, s in S if not re.search(r'["“”]', s) for at, ch in chunks_of(s)]
        cands = []
        for pi, s, at, ch in allch:
            others = []
            for _, _, _, c2 in allch:
                if c2.lower() == ch.lower() or c2.split()[-1].lower() == ch.split()[-1].lower(): continue
                if c2.split()[0].lower() == ch.split()[0].lower() or c2.lower() in s.lower(): continue
                c2 = (c2[0].upper() if at == 0 else c2[0].lower()) + c2[1:]
                if c2.lower() in [o.lower() for o in others]: continue
                if fits(s[:at] + c2 + s[at + len(ch):]): continue
                others.append(c2)
            if len(others) < 2:
                for g in ['in the box', 'on the bed', 'at the park', 'under the tree', 'by the door', 'with a friend', 'to the store', 'over the hill', 'into the pond', 'from the zoo']:
                    if len(others) >= 2: break
                    g2 = (g[0].upper() if at == 0 else g[0]) + g[1:]
                    if g.split()[0] != ch.split()[0].lower() and g.split()[0] not in [o.split()[0].lower() for o in others] and g not in ALL and not fits(s[:at] + g2 + s[at + len(ch):]):
                        others.append(g2)
            if len(others) >= 2:
                h = H(b['id'] + ch); d1 = others[h % len(others)]; rest = [o for o in others if o != d1 and o.split()[0].lower() != d1.split()[0].lower() or o != d1]
                rest = [o for o in others if o.split()[0].lower() != d1.split()[0].lower()] or [o for o in others if o != d1]; d2 = rest[(h // 7) % len(rest)]
                cands.append(dict(pi=pi, s=s, at=at, ch=ch, d=[d1, d2]))
        out = spread(cands, want, lambda c: c['ch'].lower())
        res = []
        for c in out:
            opts = [c['ch']] + c['d']; r = H(b['id'] + c['s']) % 3
            opts = opts[1:r + 1] + [c['ch']] + opts[r + 1:]
            pre, post = c['s'][:c['at']], c['s'][c['at'] + len(c['ch']):]
            res.append(dict(type='chunk', pi=c['pi'], pre=pre, post=post, options=opts, answer=opts.index(c['ch']), question=f'{pre}( ______ ){post}'))
        return res
    # --- grammar: plural after a number, past -ed after he/she/a name, was/were, is/are, a/an
    def gram(want):
        cands = []
        for pi, s in S:
            ts = toks(s)
            if len(ts) < 4: continue  # too little context
            for i, (t, at) in enumerate(ts):
                l = t.lower(); prev = ts[i - 1][0] if i else ''; nxt = ts[i + 1][0] if i + 1 < len(ts) else ''
                alt = kind = None
                if prev.lower() in NUM[1:] + ['many', 'several'] and l.endswith('s') and not l.endswith('ss') and len(l) > 3:
                    for base in ([l[:-3] + 'y'] if l.endswith('ies') else []) + [l[:-1], l[:-2]]:
                        if base in CORPUS and len(base) > 2: alt, kind = base, 'plural'; break
                elif l.endswith('ed') and len(l) > 4 and not l.endswith('eed') and (prev.lower() in ('he', 'she', 'it') or prev in names):
                    vs = ([l[:-3] + 'y'] if l.endswith('ied') else []) + ([l[:-3]] if len(l) > 5 and l[-3] == l[-4] and l[-3] not in 'lsz' else []) + [l[:-2], l[:-1]]
                    for base in vs:
                        if base in CORPUS and len(base) > 2 and not base.endswith('ed'): alt, kind = base, 'past'; break
                elif l in ('was', 'were') and prev.lower() not in COLL:
                    alt, kind = ('were' if l == 'was' else 'was'), 'be'
                elif l in ('is', 'are') and prev.lower() not in COLL and prev.lower() != 'there':
                    alt, kind = ('are' if l == 'is' else 'is'), 'be'
                elif l in ('a', 'an') and nxt:
                    n0 = nxt[0].lower()
                    if l == 'a' and n0 not in 'aeiouhy' or l == 'an' and n0 in 'aeio': alt, kind = ('an' if l == 'a' else 'a'), 'article'
                if alt:
                    cands.append(dict(pi=pi, s=s, at=at, w=t, d=cap(t, alt), kind=kind))
        res = []
        kinds = ['plural', 'past', 'be', 'article']; st = H(b['id'] + 'g') % 4
        order = kinds[st:] + kinds[:st]
        for kd in order * 2:
            if len(res) >= want: break
            cs = [c for c in cands if c['kind'] == kd and c['s'] not in used]
            if not cs or (kd in [r['_k'] for r in res] and len(res) < want and any(c['kind'] not in [r['_k'] for r in res] and c['s'] not in used for c in cands)): continue
            c = cs[H(b['id'] + kd) % len(cs)]; used.add(c['s'])
            opts = [c['d'], c['w']] if H(b['id'] + c['s'] + 'g') % 2 else [c['w'], c['d']]
            pre, post = c['s'][:c['at']], c['s'][c['at'] + len(c['w']):]
            res.append(dict(type='gram', _k=kd, pi=c['pi'], pre=pre, post=post, options=opts, answer=opts.index(c['w']), question=f'{pre}( ___ ){post}'))
        for r in res: del r['_k']
        return res
    F = dict(word=words, ox=ox, chunk=chunk, gram=gram)
    out = []; short = 0
    for t, n in PLAN[lv]:
        got = F[t](n + short) if t != 'word' else F[t](n)
        short = max(0, n + short - len(got)) if t != 'word' else n - len(got)
        out += sorted(got, key=lambda q: q['pi'])
    if short: out += words(short)
    return out

if __name__ == '__main__':
    from collections import Counter
    for lv in (2, 3, 4):
        bs = json.load(open(f'{D}level-{lv}.json')); c = Counter(); tot = Counter()
        for b in bs:
            b['qz'] = build(b); c.update(q['type'] for q in b['qz']); tot[len(b['qz'])] += 1
        print(lv, dict(c), dict(tot))
        if '--write' in sys.argv:
            for d in ('/home/user/english-reader/artifact-live/data/books/', '/home/user/english-reader/public/data/books/'):
                json.dump(bs, open(f'{d}level-{lv}.json', 'w'), ensure_ascii=False, indent=1)
        else:
            json.dump(bs, open(f'/tmp/claude-0/s/989123543415/scratchpad/qz-L{lv}.json', 'w'), ensure_ascii=False, indent=1)
