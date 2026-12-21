"""Validate every language and sitemap without contacting production."""
from pathlib import Path
import re
import xml.etree.ElementTree as ET
from urllib.parse import urljoin, urlsplit
import json, posixpath

root = Path('public-snapshot')
base = 'https://dtmehmettas.com.tr'
langs = set('tr en de ru ar fr fa pl bg'.split())
def locations(file):
    return [n.text for n in ET.parse(root / file).findall('.//{*}loc')]

assert set(locations('sitemap.xml')) == {base + '/sitemap-' + lang + '.xml' for lang in langs}
manifest = json.loads(Path('snapshot-manifest.json').read_text())
assert set(manifest) == {str(p.relative_to(root)) for p in root.rglob('*') if p.is_file()}
for lang in sorted(langs):
    prefix = base if lang == 'tr' else base + '/' + lang
    pages = locations('sitemap-' + lang + '.xml')
    assert len(set(pages)) == len(pages) == 43
    for url in pages:
        assert url.startswith(prefix + '/') and url.endswith('/'), url
        doc = (root / url.removeprefix(base + '/') / 'index.html').read_text()
        assert f'<html lang="{lang}"' in doc and len(re.findall(r'<h1[ >]',doc)) == 1, url
        links = dict(re.findall('hreflang="(.*?)" href="(.*?)"', doc))
        for target in langs | {'x-default'}:
            pre = base if target in {'tr','x-default'} else base + '/' + target
            assert links.get(target) == pre + url[len(prefix):], (url,target)
        for src in re.findall(r'<img\b[^>]*?\bsrc="([^"]+)"',doc):
            full = urljoin(url, src)
            if full.startswith(base + '/'):
                assert posixpath.normpath(urlsplit(full).path)[1:] in manifest, (url,src)
        assert 'application/ld+json' in doc
        if '/sayfa/kvkk-aydinlatma-metni/' in url:
            assert 'Gmail' in doc and 'Cloudflare' in doc
print('All sitemap URLs, language links and image sources passed')
