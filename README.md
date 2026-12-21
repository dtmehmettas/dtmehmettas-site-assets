# dtmehmettas.com.tr

21 Aralık 2026 tarihli Cloudflare yayınının herkese açık çıktısı ile Worker kodları bu depoda tutuluyor. Eski PHP ve SQL dosyaları `legacy/` altında arşivlendi. Bu dizini web sunucusuna yüklemeyin.

## Güncel sürüm

- `cloudflare/public-snapshot/` altında 387 sayfa, 10 site haritası ve 273 kaynak bulunur. İçerikler Cloudflare tarafından işlenmiş çıktılardır. Mutlak bağlantılar canlı siteye gider.
- `cloudflare/pages-fixes.mjs` ana alan adındaki sayfaları düzenleyen Worker kaynağıdır. Kaynak Pages projesi dtmehmettas, sürüm 5cfcb1fc-c6dc-443d-8967-c8c811538fdf. Worker sürümü c6f8066bddd24c86acf862592ab83f50.
- `cloudflare/form.mjs` özel e-posta adresleri çıkarılmış form Worker'ıdır. Kurulum için FORM_FROM ve FORM_TO gizli değişkenlerini ve MAIL_DTMEHMETTAS send_email bağlamasını Cloudflare'da tanımlayın. Mevcut üretim Worker'ı kendi adres yapılandırmasını koruyor.
- `dtmehmettas.com.tr/Index/Contact*` form Worker'ına, `dtmehmettas.com.tr/*` genel Worker'a gider. www yönlendirmesi paylaşılan ayrı bir Worker tarafından yönetilir.

## Yerel sayfalar (21.12.2026, GEO 3. aşama)

- `cloudflare/yerel-sayfalar-worker.mjs`: Worker `dtmehmettas-yerel-sayfalar` kaynağı. Rotalar: `dtmehmettas.com.tr/beylikduzu-dis-hekimi*`, `/esenyurt-dis-hekimi*`, `/sitemap-tr.xml`, `/llms.txt`. Service binding `FIXES` → `dtmehmettas-pages-fixes`.
- Sayfalar canlı "ilk muayene" sayfasından üretilir (Pages'e dosya eklenmedi); sitemap-tr ve llms.txt'ye iki adres eklenir. Hata olursa özgün siteye düşer.
- `cloudflare/yerel-sayfalar-cikti/`: iki sayfanın 21.12.2026 tarihli canlı çıktısı (kayıt amaçlı; `public-snapshot` dışında tutuldu, `check-output.py`'yi etkilemez).
- Geri alma: Cloudflare'de bu 4 rotayı silmek yeterli; sayfalar 404'e döner, başka bir şey etkilenmez.

## Kontrol

Python 3.10+ ve Node.js 22+ ile depo kökünden çalıştırın.

```sh
cd cloudflare
python3 check-output.py
node --check pages-fixes.mjs
node test-form.mjs
```

`python3 audit.py` canlı siteyi okur. `node test-consent.cjs` için Playwright ve /usr/bin/chromium gerekir. Form testleri e-posta göndermez. `snapshot.py` mevcut dosyaları atlar. Yeni çıktı için betiği boş bir geçici dizinden çalıştırın. Kontrolü geçen çıktıyı manifest ile birlikte güncelleyin.

## Yayın ve geri dönüş

GitHub'a gönderim üretimi değiştirmez. Pages'in asıl oluşturma kaynakları ve geçmiş yönlendirme kuralları bu arşivden kurtarılamaz. Proje kökünü yayın dizini olarak seçmeyin. Bu kopyayı yeni bir Pages önizlemesine taşırken HTML üzerinde aynı düzeltmeleri ikinci kez uygulamayın. Önizlemeyi indekslemeye kapatın ve form gönderimini engelleyin. Eski yönlendirmeleri, hata sayfasını, güvenlik başlıklarını ve Worker rotalarını ayrıca doğrulayın.

Worker değişikliğinde önceki sürümü kaydedin, test edin, ardından yayınlayın. Sorun halinde Cloudflare Workers sürüm geçmişinden önceki çalışan sürüme dönün. Depoya e-posta bağlama hedefleri, API anahtarları veya hasta verileri koymayın.

## Otomatik doğrulama

GitHub Actions her master güncellemesinde ve değişiklik isteğinde sayfa, dil bağlantısı, görsel ve form kontrollerini çalıştırır. Kontrolden geçen genel dosyalar dtmehmettas-public adıyla yedi gün saklanır. Bu iş akışı üretime erişim yetkisi kullanmaz.

`cloudflare/check-identity.py` dokuz dilde hekim ve klinik ilişkisini, profil sayfalarını, iletişim saatlerini, blog yazar bağlantılarını ve eksik diş rehberinin iç bağlantılarını denetler.
