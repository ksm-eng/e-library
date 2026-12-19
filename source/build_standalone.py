"""Build the single-file web version. Usage: python3 build_standalone.py <version>"""
import json, os, sys
v = sys.argv[1]
base = '/home/user/english-reader/artifact-live'
html = open(base + '/index.html').read()
css = open(f'{base}/assets/app-v{v}.css').read(); js = open(f'{base}/assets/app-v{v}.js').read()
data = {}
for root, _, fs in os.walk(base + '/data'):
    for f in fs:
        if f.endswith('.json'):
            p = os.path.join(root, f); data[os.path.relpath(p, base)] = json.load(open(p))
blob = json.dumps(data, ensure_ascii=False, separators=(',', ':')).replace('<', '\\u003c').replace('\u2028', '\\u2028').replace('\u2029', '\\u2029')
shim = """<script>
window.__ER_DATA=%s;
(function(){var of=window.fetch&&window.fetch.bind(window);
window.fetch=function(u,o){var s=String(u&&u.url||u).replace(/^\\.?\\//,'').split('?')[0];
if(Object.prototype.hasOwnProperty.call(window.__ER_DATA,s)){var b=JSON.stringify(window.__ER_DATA[s]);
return Promise.resolve(new Response(b,{status:200,headers:{'Content-Type':'application/json'}}));}
return of?of(u,o):Promise.reject(new Error('no fetch'));};})();
</script>""" % blob
assert '</script' not in js and '</style' not in css
html = html.replace(f'<link rel="stylesheet" href="./assets/app-v{v}.css">', '<style>' + css + '</style>\n' + shim)
html = html.replace(f'<script type="module" src="./assets/app-v{v}.js"></script>', '<script type="module">' + js + '</script>')
assert f'app-v{v}' not in html
for out in ['/home/user/english-reader/standalone/english-reader.html', '/home/user/e-library/index.html']:
    open(out, 'w').write(html)
print('built', v)
