from pathlib import Path
import json
import re

root=Path("public-snapshot")
authors=profiles=guides=contacts=0
for f in root.rglob("index.html"):
    doc=f.read_text()
    graph=json.loads(re.search(r'application/ld\+json">(.*?)</script>',doc,re.S)[1])["@graph"]
    person=next(x for x in graph if x["@type"]=="Person")
    clinic=next(x for x in graph if x.get("@id","").endswith("#klinik"))
    assert person["workLocation"]["@id"]==clinic["@id"], f
    assert "Diş Hekimi Mehmet Taş" in person["alternateName"], f
    assert not set(person["sameAs"]).intersection(clinic["sameAs"]), f
    maps = "https://maps.google.com/?cid=11001605164961898691"
    assert maps in person["sameAs"] and clinic.get("hasMap") != maps, f
    if f == root/"hakkimda/index.html":
        assert 'href="' + maps + '"' in doc, f
    lang=re.search(r'<html lang="([^"]+)"',doc)[1]
    prefix="/" if lang=="tr" else "/"+lang+"/"
    if 'id="blog-yazar"' in doc:
        assert 'href="'+prefix+'hakkimda/" rel="author"' in doc,f
        authors+=1
    if f.parent.name=="hakkimda":
        assert any(i["@type"]=="ProfilePage" and i["mainEntity"]["@id"]==person["@id"] for i in graph),f
        profiles+=1
    if f.parent.name=="iletisim":
        assert not re.search(r'18:00|16:00|۱۸:۰۰|۱۶:۰۰|18h00|16h00',doc),f
        assert [(x["opens"],x["closes"]) for x in clinic["openingHoursSpecification"]]==[("09:00","22:00"),("09:00","20:00")],f
        contacts+=1
    if f.parent.name=="eksik-dis-icin-3-secenek":
        assert 'href="'+prefix+'dental-implant-tedavisi/"' in doc,f
        assert 'href="'+prefix+'ilk-dis-muayenesi-tedavi-planlamasi/"' in doc,f
        guides+=1
print(authors,profiles,guides,contacts)
assert (authors,profiles,guides,contacts)==(225,9,9,9)

