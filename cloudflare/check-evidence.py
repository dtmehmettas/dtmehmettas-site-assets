from pathlib import Path
import re
root = Path("public-snapshot")
blogs = list(root.glob("*/blog")) + [root/"blog"]
assert len(blogs) == 9
for blog in blogs:
    implant = (blog/"implant-zararli-mi/index.html").read_text()
    card = (blog/"index.html").read_text()
    summary = re.search('<meta name="description" content="([^"]+)', implant)[1]
    assert summary in card and implant.count(summary) >= 4, blog
    assert 'www.fda.gov/medical-devices/dental-devices/' in implant, blog
    socket = next(blog.glob("dis-cekimi-sonrasi-kuru*/index.html")).read_text()
    assert 'Alveogyl' not in socket and 'sdcepdentalprescribing.nhs.scot' in socket and 'CD006968' in socket, blog
assert 'Tablodaki oranlar' in (root/'blog/eksik-dis-icin-3-secenek/index.html').read_text()
print('28 evidence and summary checks passed')
