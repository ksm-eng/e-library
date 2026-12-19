"""Write books-text/index.html: a book list with All / L1..L7 tabs.
usage: python3 make_booklist.py <data/books dir> <books-text dir>"""
import json, os, re, sys, html
src, out = sys.argv[1], sys.argv[2]
SAFE = re.compile(r'[\\/:*?"<>|]')
rows = []
for L in range(1, 8):
    p = os.path.join(src, f'level-{L}.json')
    if not os.path.exists(p): continue
    for b in json.load(open(p, encoding='utf-8')):
        rows.append({'id': b['id'], 'L': L, 't': b['title'], 'band': b.get('band', ''),
                     'g': b.get('genre', ''), 'tp': b.get('topic', ''), 'w': b.get('words', 0),
                     'p': len(b['pages']), 's': b.get('summary_ko', ''),
                     'f': f"L{L}/" + SAFE.sub('', f"{b['id']} {b['title']}").strip() + '.txt'})
data = json.dumps(rows, ensure_ascii=False).replace('<', '\\u003c')
page = r'''<!doctype html>
<html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>전체 책 목록</title>
<style>
:root{--bg:#faf8f4;--card:#fff;--ink:#1f2328;--soft:#6b6f76;--line:#e6e1d8;--acc:#d9622b;--chip:#f3efe8}
@media (prefers-color-scheme:dark){:root{--bg:#17181a;--card:#202225;--ink:#ecebe8;--soft:#a3a5a9;--line:#34363a;--acc:#f08a55;--chip:#2a2c30}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:15px/1.55 system-ui,-apple-system,"Apple SD Gothic Neo","Malgun Gothic",sans-serif}
main{max-width:1100px;margin:0 auto;padding:24px 16px 48px}
h1{font-size:26px;margin:0 0 4px}.sub{color:var(--soft);margin:0 0 18px}
.tabs{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px}
.tabs button{border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:999px;padding:7px 14px;font:inherit;cursor:pointer}
.tabs button[aria-selected=true]{background:var(--acc);border-color:var(--acc);color:#fff}
.bar{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-bottom:12px}
.bar input{flex:1;min-width:200px;padding:9px 12px;border:1px solid var(--line);border-radius:8px;background:var(--card);color:var(--ink);font:inherit}
.bar select{padding:9px;border:1px solid var(--line);border-radius:8px;background:var(--card);color:var(--ink);font:inherit}
.stats{color:var(--soft);font-size:14px}
.sum{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px;margin-bottom:16px}
.sum div{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:10px 12px;font-size:13px;color:var(--soft)}
.sum b{display:block;color:var(--ink);font-size:16px}
.wrap{overflow-x:auto;background:var(--card);border:1px solid var(--line);border-radius:12px}
table{width:100%;border-collapse:collapse;min-width:760px}
th,td{text-align:left;padding:9px 10px;border-bottom:1px solid var(--line);vertical-align:top}
th{white-space:nowrap;font-size:13px;color:var(--soft);font-weight:600;position:sticky;top:0;background:var(--card)}
td.n{font-variant-numeric:tabular-nums;white-space:nowrap}
td a{color:var(--acc);font-weight:600;text-decoration:none}td a:hover{text-decoration:underline}
.s{color:var(--soft);font-size:13px;margin-top:2px}
.chip{display:inline-block;background:var(--chip);border-radius:6px;padding:1px 7px;font-size:12px;white-space:nowrap}
tr:last-child td{border-bottom:0}
@media print{.tabs,.bar{display:none}.wrap{border:0;overflow:visible}body{background:#fff;color:#000}th{position:static}}
</style></head><body><main>
<h1>전체 책 목록</h1><p class="sub">레벨 1~7 · 제목을 누르면 책 내용(본문·낱말·퀴즈) 파일이 열려요.</p>
<div class="tabs" role="tablist" id="tabs"></div>
<div class="sum" id="sum"></div>
<div class="bar"><input id="q" type="search" placeholder="제목, 주제, 줄거리 검색"><select id="g"><option value="">장르 전체</option><option value="fiction">fiction</option><option value="nonfiction">nonfiction</option></select><span class="stats" id="st"></span></div>
<div class="wrap"><table><thead><tr><th>번호</th><th>제목 · 줄거리</th><th>레벨</th><th>수준</th><th>장르</th><th>주제</th><th>단어</th><th>쪽</th></tr></thead><tbody id="tb"></tbody></table></div>
</main>
<script>
const B=__DATA__;let cur=0;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tabs=document.getElementById('tabs');
const levels=[...new Set(B.map(b=>b.L))];
[0,...levels].forEach(L=>{const t=document.createElement('button');t.role='tab';t.textContent=L?`Level ${L} (${B.filter(b=>b.L==L).length})`:`전체 (${B.length})`;t.onclick=()=>{cur=L;draw()};t.dataset.l=L;tabs.appendChild(t)});
function draw(){
  const q=document.getElementById('q').value.trim().toLowerCase(),g=document.getElementById('g').value;
  tabs.querySelectorAll('button').forEach(t=>t.setAttribute('aria-selected',t.dataset.l==cur));
  const inL=B.filter(b=>!cur||b.L==cur);
  const list=inL.filter(b=>(!g||b.g==g)&&(!q||(b.t+' '+b.tp+' '+b.s+' '+b.id).toLowerCase().includes(q)));
  const w=inL.map(b=>b.w),bands=[...new Set(inL.map(b=>b.band).filter(Boolean))];
  const fic=inL.filter(b=>b.g=='fiction').length;
  document.getElementById('sum').innerHTML=[['책 수',inL.length+'권'],['수준',!bands.length?'—':bands.length>4?bands[0]+' ~ '+bands[bands.length-1]:bands.join(', ')],['단어 수',Math.min(...w)+' ~ '+Math.max(...w)],['fiction / nonfiction',fic+' / '+(inL.length-fic)]].map(([a,b])=>`<div>${a}<b>${esc(b)}</b></div>`).join('');
  document.getElementById('st').textContent=`${list.length}권 표시`;
  document.getElementById('tb').innerHTML=list.map(b=>`<tr><td class="n">${esc(b.id)}</td><td><a href="${encodeURI(b.f)}" target="_blank" rel="noopener">${esc(b.t)}</a><div class="s">${esc(b.s)}</div></td><td class="n">L${b.L}</td><td>${b.band?`<span class="chip">${esc(b.band)}</span>`:'—'}</td><td>${esc(b.g)}</td><td>${esc(b.tp)}</td><td class="n">${b.w}</td><td class="n">${b.p}</td></tr>`).join('');
}
document.getElementById('q').oninput=draw;document.getElementById('g').onchange=draw;draw();
</script></body></html>'''
open(os.path.join(out, 'index.html'), 'w', encoding='utf-8').write(page.replace('__DATA__', data))
print('rows', len(rows))
