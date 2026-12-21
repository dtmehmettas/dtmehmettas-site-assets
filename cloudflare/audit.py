import subprocess,concurrent.futures as cf,re,collections
base="https://dtmehmettas.com.tr"
def get(p):return subprocess.run(["curl","--max-time","14","-sS",base+p],capture_output=True).stdout.decode(errors='replace')
pool=cf.ThreadPoolExecutor(6)
paths=sum(list(pool.map(lambda l:[x.replace(base,'') for x in re.findall('<loc>(.*?)</loc>',get('/sitemap-'+l+'.xml'))],'tr en de ru ar fr fa pl bg'.split())),[])
c=collections.Counter()
for p,s in zip(paths,pool.map(get,paths)):
 c['canonical']+=('rel="canonical" href="'+base+p+'"') in s
 for f in re.findall('<form.*?</form>',s,re.S):
  c['forms']+=1
  if 'name="kvkk" value="1"' not in f:c['bad']+=1;print(p)
 import json
 for k,b in [('natro','natro' in s.lower().replace('natron','')),('dimensions',len([i for i in re.findall(r'<img\b[^>]*>',s) if 'width=' not in i or 'height=' not in i])),('privacy','Gmail' in s and 'kvkk-aydinlatma-metni/' in p),('animation','id="home-hero-description"' in s and 'text-underline-offset:3px' in s),('web','"#website"' in s or '/#website"' in s),('dates','21.09.2026' in re.sub('<!--.*?-->','',s,flags=re.S))]:c[k]+=b
 for j in re.findall('application/ld\\+json">(.*?)</script>',s,re.S):
  json.loads(j);c['schema']+=1
 if 'natro' in s.lower().replace('natron','') or '/#website"' not in s:print(p)
 c['warn']+='data-dt-warning' in s
 c['tel']+='tel: ' in s
 c['wa']+='wa.me/+' in s
 c['redirects']+=sum(h.replace(base,'')+'/' in paths for h in re.findall('href="([^"#?]+)',s))
print(len(paths),c)
assert len(paths)==c['canonical']==387
assert not any(c[k] for k in ['bad','tel','wa','redirects'])
assert c['warn']==18 and c['web']==c['schema']==387 and c['privacy']==9 and c['animation']==9
