import json,re,sys,time,urllib.request,concurrent.futures as cf,os
ex={}
d=json.load(open('/home/user/english-reader/artifact-live/data/dict.json'))
miss=set(json.load(open('missing.json')))
for L in range(1,8):
  for b in json.load(open(f'/home/user/english-reader/artifact-live/data/books/level-{L}.json')):
    for p in b['pages']:
      for s in re.split(r'(?<=[.!?])\s+',p):
        for w in re.findall(r"[A-Za-z]+(?:'[A-Za-z]+)?",s):
          k=re.sub(r"'s$","",w.lower().strip("'"))
          if k in miss and k not in ex: ex[k]=s[:160]
out='gloss.json'; res=json.load(open(out)) if os.path.exists(out) else {}
todo=[w for w in sorted(miss) if w not in res]
print('todo',len(todo))
MODEL=sys.argv[1] if len(sys.argv)>1 else 'gemini-flash-latest'
P='''You make a tiny English-Korean glossary for Korean elementary school children reading English books.
For each English word, give its Korean meaning AS USED in the example sentence.
Rules: very short (1-4 Korean words), simple everyday Korean. Past-tense verbs end in "~했다/~었다" style (e.g. ran → 달렸다). -ing forms: "~하는, ~하기" style. Plural nouns: same as the noun (e.g. apples → 사과들 or 사과). Adjectives end in "~한/~은". Contractions: expand meaning (you're → 너는 ~이다). Foreign/cultural words: short Korean explanation (e.g. yukata → 유카타(일본 여름 옷)).
Return ONLY a JSON object mapping each word exactly as given to its Korean meaning.

'''
def call(batch):
  body={'contents':[{'parts':[{'text':P+'\n'.join(f'{w}\t{ex.get(w,"")}' for w in batch)}]}],
        'generationConfig':{'responseMimeType':'application/json','temperature':0.2}}
  for t in range(5):
    try:
      r=urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent',data=json.dumps(body).encode(),headers={'Content-Type':'application/json','x-goog-api-key':'placeholder'})
      j=json.load(urllib.request.urlopen(r,timeout=180))
      txt=j['candidates'][0]['content']['parts'][-1]['text']
      return json.loads(txt)
    except Exception as e:
      msg=getattr(e,'read',lambda:b'')()[:200]; print('retry',t,e,msg,flush=True); time.sleep(10*(t+1))
  return {}
B=[todo[i:i+300] for i in range(0,len(todo),300)]
if len(sys.argv)>2: B=B[:int(sys.argv[2])]
with cf.ThreadPoolExecutor(2) as x:
  for g in x.map(call,B):
    for k,v in g.items():
      if k in miss and isinstance(v,str) and v.strip(): res[k]=v.strip()
    json.dump(res,open(out,'w'),ensure_ascii=False,indent=0); print('have',len(res),flush=True)
