from pathlib import Path
import json,hashlib,re
r=Path('public-snapshot')
files=list(r.rglob('index.html'))
assert len(files)==387
n=0
for f in files:
 s=f.read_text()
 assert s.count('id="dt-privacy-options"')==1 and '<script async src="https://www.googletagmanager.com' not in s,f
 assert 'if(granted && !loaded)' in s and 'dt-privacy-options' in s
 assert '/#website"' in s
 assert 'rel="canonical" href="https://dtmehmettas.com.tr/'+str(f.relative_to(r))[:-10]+'"' in s,f
 assert not re.search(r'\bnatro\b',s,re.I)
 for j in re.findall('application/ld\\+json">(.*?)</script>',s,re.S):json.loads(j)
 if f.parent.name=='acil-dis-agrisinda-ilk-24-saat':
  assert '112' in s,f
  n+=1
assert n==9
m=json.load(open('snapshot-manifest.json'))
for path,h in m.items():assert hashlib.sha256((r/path).read_bytes()).hexdigest()==h,path
print('387 pages, 9 emergency guides,',len(m),'checksums verified')
