"""Archive the public output of the active site, excluding all private data."""
from pathlib import Path
import concurrent.futures as cf,subprocess,re,urllib.parse as url,json,hashlib,collections
base='https://dtmehmettas.com.tr'
root=Path('public-snapshot')
root.mkdir(exist_ok=True)
pool=cf.ThreadPoolExecutor(5)
def get(p):
 assert p.startswith('/') and not p.startswith('//') and '..' not in p
 f=root/(p[1:]+('index.html' if p.endswith('/') else ''))
 assert f.resolve().is_relative_to(root.resolve())
 if not f.exists():
  data=subprocess.check_output(['curl','--retry','2','--max-time','20','-fsS',base+p])
  assert data and not data.startswith(b'Redirecting')
  f.parent.mkdir(parents=True,exist_ok=True)
  f.write_bytes(data)
 return f.read_bytes()
def loc(p):return [x.removeprefix(base) for x in re.findall('<loc>(.*?)</loc>',get(p).decode())]
pages=sum(pool.map(loc,loc('/sitemap.xml')),[])
assert len(set(pages))==387
assets={'/favicon.ico','/robots.txt'}
for p,b in zip(pages,pool.map(get,pages)):
 s=b.decode()
 assert 'rel="canonical" href="'+base+p+'"' in s
 assert 'data-cfemail=' not in s and 'cf-chl-' not in s
 for path in re.findall(r'/assets/[\w./-]+\.(?:ico|svg|png|webp|jpeg|jpg|css|js|woff2?|mp4|pdf)',s):
  assets.add(url.urlsplit(url.urljoin(base,path)).path)
for p in list(assets):
 if p.endswith('.css'):
  for h in re.findall(r"""url\(['"]?([^'")]+)""",get(p).decode()):
   u=url.urlsplit(url.urljoin(base+p,h))
   if u.hostname=='dtmehmettas.com.tr' and u.path.startswith('/assets/'):assets.add(u.path)
def check(p):
 try:get(p)
 except Exception: return p
failed=list(filter(None,pool.map(check,sorted(assets))))
manifest={str(f.relative_to(root)):hashlib.sha256(f.read_bytes()).hexdigest() for f in root.rglob('*') if f.is_file()}
Path('snapshot-manifest.json').write_text(json.dumps(manifest,indent=2,sort_keys=True))
print(len(pages),len(assets),len(manifest),'missing',failed)
