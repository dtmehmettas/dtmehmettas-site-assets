var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// src/index.js
import { EmailMessage } from "cloudflare:email";
var SITELER = {
  "dtmehmettas.com.tr": {
    yol: "/Index/Contact",
    yanitTuru: "yonlendir",
    varsayilanSayfa: "/iletisim/",
    baglama: "MAIL_DTMEHMETTAS",
    gonderenAdi: "dtmehmettas.com.tr ileti\u015Fim",
    alanlar: [["fullname", 80], ["phone", 24], ["email", 120], ["message", 1500]],
    adAlani: "fullname",
    telAlani: "phone",
    epostaAlani: "email",
    minTelHane: 7,
    spamKontrolu: true,
    baslik: /* @__PURE__ */ __name((f) => "dtmehmettas.com.tr ileti\u015Fim", "baslik"),
    govde: /* @__PURE__ */ __name((f, ek) => `dtmehmettas.com.tr \u2014 ileti\u015Fim formu

Ad Soyad : ${f.fullname}
Telefon  : ${f.phone}
E-posta  : ${f.email}
Mesaj    : ${f.message}

Sayfa    : ${ek.sayfa}
Tarih    : ${ek.tarih}
`, "govde")
  },

};
var json = /* @__PURE__ */ __name((o, status = 200) => new Response(JSON.stringify(o), { status, headers: { "content-type": "application/json; charset=utf-8" } }), "json");
var tekSatir = /* @__PURE__ */ __name((s) => String(s).replace(/[\r\n]+/g, " ").trim(), "tekSatir");
var b64 = /* @__PURE__ */ __name((str) => {
  const bytes = new TextEncoder().encode(str);
  let bin = "";
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin);
}, "b64");
var kodluBaslik = /* @__PURE__ */ __name((s) => "=?UTF-8?B?" + b64(tekSatir(s)) + "?=", "kodluBaslik");
var gecerliEposta = /* @__PURE__ */ __name((s) => /^[^\s@<>"']{1,64}@[^\s@<>"']{1,190}\.[a-z]{2,}$/i.test(s), "gecerliEposta");
var temizle = /* @__PURE__ */ __name((s, max) => String(s ?? "").replace(/<[^>]*>/g, "").trim().slice(0, max), "temizle");
function mime({ gonderen, gonderenAdi, alici, konu, metin, yanit, alanAdi }) {
  const h = [
    `From: ${kodluBaslik(gonderenAdi)} <${gonderen}>`,
    `To: <${alici}>`,
    `Subject: ${kodluBaslik(konu)}`,
    `Message-ID: <${crypto.randomUUID()}@${alanAdi}>`,
    `Date: ${(/* @__PURE__ */ new Date()).toUTCString()}`,
    "MIME-Version: 1.0",
    "Content-Type: text/plain; charset=UTF-8",
    "Content-Transfer-Encoding: base64"
  ];
  if (yanit) h.push(`Reply-To: <${yanit}>`);
  return h.join("\r\n") + "\r\n\r\n" + b64(metin).replace(/.{1,76}/g, "$&\r\n");
}
__name(mime, "mime");
function spamNedeni(f) {
  const metin = [f.ad, f.fullname, f.ulke, f.konu, f.hekim, f.not, f.message].join(" ");
  if (/\b[a-z0-9-]+\.(xyz|top|click|pro|shop|online|site|club|icu|live)\b/i.test(metin)) return "baglanti";
  if (/\.(xyz|top|click|icu|tk|ml|ga|cf|gq)$/i.test(f.eposta || "")) return "eposta-uzantisi";
  if (/(search index|backlink|seo (services|expert)|indexregister|submit .{0,40} to google|google's search)/i.test(metin)) return "spam-ifadesi";
  return null;
}
__name(spamNedeni, "spamNedeni");
var trTarih = /* @__PURE__ */ __name(() => (/* @__PURE__ */ new Date()).toLocaleString("tr-TR", { timeZone: "Europe/Istanbul", dateStyle: "short", timeStyle: "short" }), "trTarih");
var index_default = {
  async fetch(request, env) {
    const url = new URL(request.url);
    const alanAdi = url.hostname.replace(/^www\./, "");
    const cfg = SITELER[alanAdi];
    const s = cfg && {...cfg,gonderen:env.FORM_FROM,alici:env.FORM_TO};
    if (!s || url.pathname.replace(/\/$/, "").toLowerCase() !== s.yol.toLowerCase()) return json({ ok: false }, 404);
    if (!s.gonderen || !s.alici) return json({ok:false},503);
    const geriSayfa = (() => {
      try {
        const r = new URL(request.headers.get("referer") || "");
        if (r.hostname.replace(/^www\./, "") === alanAdi) return r.pathname;
      } catch {
      }
      return s.varsayilanSayfa || "/";
    })();
    const yanit = /* @__PURE__ */ __name((o, status = 200) => {
      if (s.yanitTuru !== "yonlendir") return json(o, status);
      const hedef = new URL(`https://${alanAdi}${geriSayfa}`);
      hedef.searchParams.set(o.ok ? "gonderildi" : "hata", "1");
      return Response.redirect(hedef.toString(), 303);
    }, "yanit");
    if (request.method !== "POST") return s.yanitTuru === "yonlendir" ? Response.redirect(`https://${alanAdi}${s.varsayilanSayfa}`, 303) : json({ ok: false }, 405);
    const kaynak = request.headers.get("origin") || "";
    if (kaynak && !new RegExp(`^https://(www\\.)?${alanAdi.replace(/\./g, "\\.")}$`).test(kaynak)) return yanit({ ok: false }, 403);
    if (Number(request.headers.get("content-length") || 0) > 64 * 1024) return yanit({ ok: false }, 413);
    let veri;
    try {
      veri = await request.formData();
    } catch {
      return yanit({ ok: false }, 400);
    }
    if (veri.get("kvkk") !== "1") return yanit({ ok: false });
    const f = {};
    for (const [ad2, max] of s.alanlar) f[ad2] = temizle(veri.get(ad2), max);
    if (temizle(veri.get("site"), 200)) return yanit({ ok: true });
    if (s.zamanKontrolu) {
      const gecen = Number.parseInt(veri.get("gecen") ?? "-1", 10);
      if (!(gecen >= 0)) return yanit({ ok: false });
      if (gecen < 4e3) {
        console.log(JSON.stringify({ site: alanAdi, spam: "cok-hizli" }));
        return yanit({ ok: true });
      }
    }
    if (s.spamKontrolu) {
      const neden = spamNedeni(f);
      if (neden) {
        console.log(JSON.stringify({ site: alanAdi, spam: neden }));
        return yanit({ ok: true });
      }
    }
    const ad = f[s.adAlani || "ad"];
    const tel = f[s.telAlani || "telefon"] || "";
    const eposta = f[s.epostaAlani || "eposta"];
    if (!ad || tel.replace(/\D/g, "").length < s.minTelHane) return yanit({ ok: false });
    const ham = mime({
      gonderen: s.gonderen,
      gonderenAdi: s.gonderenAdi,
      alici: s.alici,
      konu: s.baslik(f),
      metin: s.govde(f, { tarih: trTarih(), sayfa: geriSayfa }),
      yanit: eposta && gecerliEposta(eposta) ? tekSatir(eposta) : null,
      alanAdi
    });
    let gitti = true;
    try {
      await env[s.baglama].send(new EmailMessage(s.gonderen, s.alici, ham));
    } catch (e) {
      gitti = false;
      console.error(JSON.stringify({ site: alanAdi, hata: "delivery" }));
    }
    console.log(JSON.stringify({ site: alanAdi, mail: gitti ? "ok" : "fail" }));
    return yanit({ ok: gitti, mail: gitti });
  }
};
export {
  index_default as default
};

