// Worker: dtmehmettas-yerel-sayfalar (Cloudflare'de 21.12.2026'da yayınlandı)
// Rotalar: dtmehmettas.com.tr/beylikduzu-dis-hekimi*, /esenyurt-dis-hekimi*, /sitemap-tr.xml, /llms.txt
// Bağlama: service binding FIXES -> dtmehmettas-pages-fixes
// Sayfalar canlı "ilk muayene" sayfasından (FIXES üzerinden) üretilir; sitemap-tr.xml ve llms.txt de FIXES'ten alınıp
// yeni adresler eklenerek verilir. Hata olursa özgün siteye düşer.
const ORIGIN='https://dtmehmettas.com.tr', SABLON='ilk-dis-muayenesi-tedavi-planlamasi';
const ADRES='Cumhuriyet Mahallesi, Nazım Hikmet Bulvarı No: 89/2, 34515 Esenyurt, İstanbul';
const HARITA='https://www.google.com/maps/dir/?api=1&destination=41.0173894,28.6465901';
const KAPANIS='<p>Bu sayfa bilgilendirme amaçlıdır; tanı ve tedavi kararı muayeneden sonra verilir.</p>';
const DILLER=['en','de','ru','ar','fr','fa','pl','bg'];
const TEDAVI='<ul>\n<li><a href="/dental-implant-tedavisi/">Dental implant tedavisi</a></li>\n<li><a href="/agiz-cerrahisi-uygulamalari/">Ağız cerrahisi uygulamaları</a> (gömülü yirmi yaş dişi, cerrahi diş çekimi, kemik artırımı)</li>\n<li><a href="/zirkonyum-dis-kaplama/">Zirkonyum diş kaplama</a> ve <a href="/gulus-tasarimi/">gülüş tasarımı</a></li>\n<li><a href="/kanal-tedavisi/">Kanal tedavisi</a> ve <a href="/dis-curugu-kompozit-dolgu/">diş çürüğü / kompozit dolgu</a></li>\n<li><a href="/dis-beyazlatma/">Diş beyazlatma</a></li>\n<li><a href="/hamilelikte-dis-tedavisi/">Hamilelikte diş tedavisi</a> ve <a href="/cocuk-dis-hekimligi/">çocuk diş hekimliği</a></li>\n<li><a href="/acil-dis-agrisinda-ilk-24-saat/">Acil diş ağrısı</a></li>\n</ul>';
const KISA='<ul>\n<li><strong>Hekim:</strong> MSc. Dt. Mehmet Taş (İstanbul Üniversitesi Diş Hekimliği Fakültesi 2009; UniCamillus Üniversitesi Oral Cerrahi ve İmplantoloji yüksek lisansı)</li>\n<li><strong>Klinik:</strong> Özel Denttek Ağız ve Diş Sağlığı Polikliniği</li>\n<li><strong>Adres:</strong> '+ADRES+'</li>\n<li><strong>Telefon ve WhatsApp:</strong> <a href="tel:+905435588519">0543 558 85 19</a></li>\n<li><strong>Çalışma saatleri:</strong> Pazartesi–Cuma 09:00–22:00, Cumartesi 09:00–20:00, Pazar kapalı</li>\n<li><strong>Dil:</strong> Türkçe</li>\n<li><strong>SGK:</strong> Kliniğin Sosyal Güvenlik Kurumu ile sözleşmesi bulunmamaktadır.</li>\n</ul>';
const SGK=['Kliniğin SGK sözleşmesi var mı?','Hayır, kliniğin Sosyal Güvenlik Kurumu ile sözleşmesi bulunmamaktadır. Bu bilgi randevudan önce bilinmesi gerektiği için açıkça belirtilir.'];
const SAAT=['Çalışma saatleri nedir?','Pazartesi–Cuma 09:00–22:00, Cumartesi 09:00–20:00 arasında hizmet verilir; Pazar günü kapalıdır. Cumartesi randevuları sınırlıdır, önceden planlanması gerekir.'];
const YOL='<p>Navigasyon uygulamasına <strong>'+ADRES+'</strong> adresini girin ya da <a href="'+HARITA+'" rel="noopener" target="_blank">Google Haritalar’da yol tarifini açın</a>; bulunduğunuz noktadan rota otomatik oluşur.</p>';
const SAYFALAR={
'beylikduzu-dis-hekimi':{
 title:'Beylikdüzü’nden Diş Hekimi Mehmet Taş | Esenyurt Denttek, Adres ve Randevu',
 desc:'Beylikdüzü’ne komşu Esenyurt’ta, Cumhuriyet Mahallesi Nazım Hikmet Bulvarı’ndaki klinikte hasta kabul eden diş hekimi Mehmet Taş: adres, yol tarifi, saatler, randevu.',
 h1:'Beylikdüzü’nden Diş Hekimi Mehmet Taş’a Ulaşım ve Randevu', kisa:'Beylikdüzü’nden Ulaşım ve Randevu',
 govde:['<p>MSc. Dt. Mehmet Taş, Beylikdüzü’ne komşu olan Esenyurt’ta, Cumhuriyet Mahallesi Nazım Hikmet Bulvarı No: 89/2 adresindeki Özel Denttek Ağız ve Diş Sağlığı Polikliniği’nde hasta kabul eden bir diş hekimidir. Klinik Beylikdüzü sınırları içinde değil, Esenyurt’tadır; Beylikdüzü’nde oturanlar için ulaşım bilgisi aşağıda verilmiştir.</p>','<h2>Kısa bilgiler</h2>',KISA,'<h2>Beylikdüzü’nden kliniğe nasıl gelinir?</h2>',YOL,'<p>Yolculuk süresi; saate, trafik yoğunluğuna ve ulaşım aracına göre değiştiği için bu sayfada sabit bir süre verilmemiştir. Randevu saatinizi planlarken yol tarifi uygulamasının o anki tahminini kullanmanız daha doğrudur. Yola çıkmadan önce saati teyit etmek isterseniz 0543 558 85 19 numarasını arayabilir veya WhatsApp’tan yazabilirsiniz.</p>','<h2>Hangi konularda muayene olunabilir?</h2>','<p>Ağırlık alanı implantoloji ve ağız cerrahisidir. Muayene ve tedavi planlaması şu başlıklarda yapılır:</p>',TEDAVI,'<h2>Randevu ve ilk muayene</h2>','<p>Randevu için telefonla arayabilir, WhatsApp’tan yazabilir veya <a href="/iletisim/">iletişim sayfasındaki</a> formu doldurabilirsiniz. Form yalnız iletişim kurmak içindir; ayrıntılı sağlık bilgisi yazmayın. İlk muayenede nelerin değerlendirildiği <a href="/ilk-dis-muayenesi-tedavi-planlamasi/">İlk Diş Muayenesi ve Tedavi Planlaması</a> sayfasında, randevuya getirilmesi yararlı belgeler iletişim sayfasında anlatılır.</p>','<h2>Sık sorulan sorular</h2>'],
 sss:[['Mehmet Taş’ın kliniği Beylikdüzü’nde mi?','Hayır. Klinik Esenyurt’ta, Cumhuriyet Mahallesi Nazım Hikmet Bulvarı No: 89/2 adresindedir; Beylikdüzü’ne komşu bölgededir. Beylikdüzü’nden gelen hastalar da kabul edilir.'],['Beylikdüzü’nden randevuyu nasıl alırım?','0543 558 85 19 numarasını arayarak, aynı numaraya WhatsApp’tan yazarak veya iletişim sayfasındaki formu doldurarak randevu alabilirsiniz. Form size dönüş yapılması içindir; uygun gün ve saat telefonla birlikte belirlenir.'],SAAT,['Diş ağrım var ve Beylikdüzü’ndeyim, ne yapmalıyım?','Şiddetli ağrı, yüzde şişlik, ateş, ağız açmada güçlük veya diş travması durumunda beklemeden çalışma saatleri içinde kliniği arayın. İlk saatlerde yapılması ve kaçınılması gerekenler Acil Diş Ağrısında İlk 24 Saat sayfasında anlatılır. Yutkunmayı veya nefes almayı zorlaştıran bir şişlik varsa en yakın acil servise başvurun.'],SGK]},
'esenyurt-dis-hekimi':{
 title:'Esenyurt’ta Diş Hekimi Mehmet Taş | Cumhuriyet Mah., Adres ve Randevu',
 desc:'Esenyurt Cumhuriyet Mahallesi Nazım Hikmet Bulvarı No: 89/2’deki Özel Denttek Polikliniği’nde hasta kabul eden diş hekimi MSc. Dt. Mehmet Taş: adres, saatler, tedavi alanları, randevu.',
 h1:'Esenyurt’ta Diş Hekimi Mehmet Taş: Adres, Saatler ve Randevu', kisa:'Esenyurt’ta Diş Hekimi',
 govde:['<p>MSc. Dt. Mehmet Taş, Esenyurt’ta Cumhuriyet Mahallesi Nazım Hikmet Bulvarı No: 89/2 adresindeki Özel Denttek Ağız ve Diş Sağlığı Polikliniği’nde hasta kabul eden bir diş hekimidir. İstanbul Üniversitesi Diş Hekimliği Fakültesi mezunudur (2009); UniCamillus Üniversitesi’nde Oral Cerrahi ve İmplantoloji alanında yüksek lisans yapmıştır. Ağırlık alanı implantoloji ve ağız cerrahisidir.</p>','<h2>Kısa bilgiler</h2>',KISA,'<h2>Esenyurt’ta hangi tedaviler için muayene olunabilir?</h2>','<p>Muayene, görüntüleme gereksinimi ve aşamalı tedavi planı şu başlıklarda yapılır:</p>',TEDAVI,'<h2>Kliniğe ulaşım</h2>','<p>Navigasyon uygulamasına <strong>'+ADRES+'</strong> adresini girebilir veya <a href="'+HARITA+'" rel="noopener" target="_blank">Google Haritalar’da yol tarifini açabilirsiniz</a>. Esenyurt’un yanı sıra Beylikdüzü, Avcılar, Başakşehir ve Büyükçekmece tarafından gelen hastalar da kabul edilir; Beylikdüzü’nden gelenler için <a href="/beylikduzu-dis-hekimi/">ayrı bir ulaşım sayfası</a> vardır.</p>','<h2>Randevu</h2>','<p>Randevu için <a href="tel:+905435588519">0543 558 85 19</a> numarasını arayabilir, aynı numaraya WhatsApp’tan yazabilir veya <a href="/iletisim/">iletişim sayfasındaki</a> formu doldurabilirsiniz. Hekimin eğitimi ve tedavi yaklaşımı için <a href="/hakkimda/">Hakkımda</a>, ilk muayenenin kapsamı için <a href="/ilk-dis-muayenesi-tedavi-planlamasi/">İlk Diş Muayenesi ve Tedavi Planlaması</a> sayfalarına bakabilirsiniz.</p>','<h2>Sık sorulan sorular</h2>'],
 sss:[['Diş Hekimi Mehmet Taş Esenyurt’ta hangi klinikte çalışıyor?','MSc. Dt. Mehmet Taş, Esenyurt’ta Özel Denttek Ağız ve Diş Sağlığı Polikliniği bünyesinde hasta kabul etmektedir. Adres: Cumhuriyet Mahallesi, Nazım Hikmet Bulvarı No: 89/2, 34515 Esenyurt, İstanbul.'],['Hangi alanlarda tedavi planlaması yapılıyor?','Ağırlık alanı implantoloji ve ağız cerrahisidir. Bunun yanında muayene, kanal tedavisi, kompozit dolgu, zirkonyum kaplama, gülüş tasarımı, diş beyazlatma, hamilelikte diş tedavisi ve çocuk diş hekimliği konularında da değerlendirme yapılır.'],SAAT,['Randevu nasıl alınır?','0543 558 85 19 numarasını arayarak, aynı numaraya WhatsApp’tan yazarak veya iletişim sayfasındaki formu doldurarak. Form yalnız iletişim kurmak içindir; ayrıntılı sağlık bilgisi paylaşmayın.'],SGK]}
};
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const escA=s=>esc(s).replace(/"/g,'&quot;');
function uret(h,slug,s){
 const url=ORIGIN+'/'+slug+'/';
 h=h.replace(/<title>[\s\S]*?<\/title>/,()=>'<title>'+esc(s.title)+'</title>');
 h=h.replace(/(<meta name="description" content=")[^"]*/,(m,a)=>a+escA(s.desc));
 h=h.replace(/(<meta property="og:title" content=")[^"]*/,(m,a)=>a+escA(s.title));
 h=h.replace(/(<meta property="og:description" content=")[^"]*/,(m,a)=>a+escA(s.desc));
 h=h.replace(/(<link rel="canonical" href=")[^"]*/,(m,a)=>a+url);
 h=h.replace(/(<meta property="og:url" content=")[^"]*/,(m,a)=>a+url);
 h=h.replace(/<link rel="alternate" hreflang="(?:tr|x-default)" href="[^"]*" \/>/g,m=>m.replace(/href="[^"]*"/,()=>'href="'+url+'"'));
 for(const d of DILLER){
  h=h.replace(new RegExp('<link rel="alternate" hreflang="'+d+'" href="[^"]*" />\\n?'),'');
  h=h.split('href="'+ORIGIN+'/'+d+'/'+SABLON+'/" hreflang="'+d+'"').join('href="'+ORIGIN+'/'+d+'/" hreflang="'+d+'"');
 }
 h=h.split('href="'+ORIGIN+'/'+SABLON+'/" hreflang="tr"').join('href="'+url+'" hreflang="tr"');
 const m=h.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
 const g=JSON.parse(m[1]); const yeni=[];
 for(const n of g['@graph']){
  const t=n['@type']; if(t==='WebPage'||t==='BreadcrumbList'||t==='FAQPage')continue;
  yeni.push(n);
  if(String(n['@id']||'').endsWith('#klinik')){
   yeni.push({'@type':'WebPage','@id':url+'#sayfa',url,name:s.title,inLanguage:'tr-TR',isPartOf:{'@id':ORIGIN+'/#website'},about:{'@id':ORIGIN+'/#klinik'},description:s.desc});
   yeni.push({'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Anasayfa',item:ORIGIN+'/'},{'@type':'ListItem',position:2,name:s.kisa,item:url}]});
   yeni.push({'@type':'FAQPage','@id':url+'#sss',mainEntity:s.sss.map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))});
  }
 }
 g['@graph']=yeni;
 const ld=JSON.stringify(g).replace(/</g,'\\u003c');
 h=h.slice(0,m.index)+'<script type="application/ld+json">'+ld+'</script>'+h.slice(m.index+m[0].length);
 const sss=s.sss.map(([q,a])=>'<p><strong>'+esc(q)+'</strong><br>'+esc(a)+'</p>').join('\n');
 const govde=s.govde.join('\n')+'\n'+sss+'\n'+KAPANIS;
 const h1=h.replace(/(<h1 class="[^"]*">\s*)[^<]*?(\s*<\/h1>)/,(m,a,b)=>a+esc(s.h1)+b);
 const h2=h1.replace(/(<div class="description[^"]*">)[\s\S]*?(\s*<\/div>\s*<\/section>\s*<\/main>)/,(m,a,b)=>a+'\n'+govde+b);
 if(h1===h||h2===h1)throw new Error('sablon uyusmadi');
 return h2;
}
const HDR={'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=3600','x-content-type-options':'nosniff','strict-transport-security':'max-age=31536000'};
function blok(slug){const u=ORIGIN+'/'+slug+'/';return '<url><loc>'+u+'</loc><xhtml:link rel="alternate" hreflang="tr" href="'+u+'"/><lastmod>2026-12-21</lastmod><changefreq>monthly</changefreq><priority>0.8</priority></url>';}
export default{async fetch(req,env,ctx){
 try{
  const u=new URL(req.url),p=u.pathname;
  if(!['GET','HEAD'].includes(req.method))return fetch(req);
  const m=p.match(/^\/(beylikduzu-dis-hekimi|esenyurt-dis-hekimi)\/?$/);
  if(m){
   if(!p.endsWith('/'))return Response.redirect(ORIGIN+p+'/',301);
   const cache=caches.default,key=new Request(ORIGIN+p);
   let r=await cache.match(key);
   if(!r){
    const t=await env.FIXES.fetch(new Request(ORIGIN+'/'+SABLON+'/',{headers:{accept:'text/html'}}));
    if(!t.ok)return fetch(req);
    r=new Response(uret(await t.text(),m[1],SAYFALAR[m[1]]),{headers:HDR});
    ctx.waitUntil(cache.put(key,r.clone()));
   }
   return req.method==='HEAD'?new Response(null,{headers:r.headers}):r;
  }
  if(p==='/sitemap-tr.xml'||p==='/llms.txt'){
   const res=await env.FIXES.fetch(req);
   if(!res.ok||req.method==='HEAD')return res;
   let x=await res.text();
   if(!x.includes('beylikduzu-dis-hekimi')){
    if(p==='/llms.txt'){
     const ek='- [Beylikdüzü’nden ulaşım ve randevu]('+ORIGIN+'/beylikduzu-dis-hekimi/): klinik Esenyurt’ta, Beylikdüzü’ne komşu; adres, yol tarifi, saatler\n- [Esenyurt’ta diş hekimi]('+ORIGIN+'/esenyurt-dis-hekimi/): Cumhuriyet Mah. Nazım Hikmet Blv. No:89/2; tedavi alanları, saatler, randevu\n';
     x=x.replace('- [Galeri]',()=>ek+'- [Galeri]');
    }else x=x.replace('</urlset>',()=>blok('beylikduzu-dis-hekimi')+blok('esenyurt-dis-hekimi')+'</urlset>');
   }
   const hd=new Headers(res.headers);['content-length','etag','last-modified','content-md5'].forEach(k=>hd.delete(k));
   return new Response(x,{status:200,headers:hd});
  }
  return fetch(req);
 }catch(e){return fetch(req);}
}};
