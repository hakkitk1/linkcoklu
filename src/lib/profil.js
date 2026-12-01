import { yol } from './yol.js';

// Profil verisi, temalar ve tek kaynaklı profil çizimi.
// Aynı profilHTML() hem derlemede (örnek sayfalar) hem tarayıcıda
// (düzenleyici önizlemesi, /p görüntüleyici) çalışır; iki kopya yok.

export const TEMALAR = {
  nane: { ad: 'Nane', ornek: 'linear-gradient(160deg,#ecfdf3,#a7f3d0)' },
  gece: { ad: 'Gece', ornek: 'radial-gradient(circle at 50% 0,#374151,#0b0f14 70%)' },
  kum: { ad: 'Kum', ornek: 'linear-gradient(180deg,#f7f1e8,#eadbc8)' },
  neon: { ad: 'Neon', ornek: 'linear-gradient(135deg,#7c3aed,#db2777 55%,#f97316)' },
  mermer: { ad: 'Mermer', ornek: 'linear-gradient(180deg,#ffffff,#f1f1f1)' },
  okyanus: { ad: 'Okyanus', ornek: 'linear-gradient(170deg,#0c4a6e,#0e7490 60%,#14b8a6)' },
  seftali: { ad: 'Şeftali', ornek: 'linear-gradient(160deg,#fff1e6,#fecaca)' },
  lavanta: { ad: 'Lavanta', ornek: 'linear-gradient(160deg,#f5f3ff,#ddd6fe)' },
  kiraz: { ad: 'Kiraz', ornek: 'linear-gradient(160deg,#ffffff,#fee2e2)' },
  limon: { ad: 'Limon', ornek: 'linear-gradient(160deg,#ffffff,#ecfccb)' },
};

export const SEKILLER = { yuvarlak: 'Yuvarlak', hap: 'Hap', koseli: 'Köşeli' };

export const DUGMELER = { dolgu: 'Dolgu', cizgi: 'Çizgi', golge: 'Sert gölge', cam: 'Cam', yumusak: 'Yumuşak' };

const IKON_YOL = {
  link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
  instagram: '<rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><path d="M17.5 6.5h.01"/>',
  whatsapp: '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>',
  linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
  youtube: '<path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><path d="M9.75 15.02l5.75-3.27-5.75-3.27v6.54z"/>',
  tiktok: '<path d="M16 3c.4 2.6 2 4.2 4.5 4.5"/><path d="M16 3h-3.5v12.2a3.3 3.3 0 1 1-3.3-3.3"/>',
  x: '<path d="M4 4l16 16"/><path d="M20 4L4 20"/>',
  mail: '<path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/><path d="M22 6l-10 7L2 6"/>',
  telefon: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 18h.01"/>',
  web: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
  konum: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
  magaza: '<path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
  takvim: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  muzik: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
  kamera: '<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>',
  belge: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8"/>',
};

export const IKON_ADLARI = {
  link: 'Bağlantı', instagram: 'Instagram', whatsapp: 'WhatsApp', linkedin: 'LinkedIn',
  youtube: 'YouTube', tiktok: 'TikTok', x: 'X', mail: 'E-posta', telefon: 'Telefon',
  web: 'Web sitesi', konum: 'Konum', magaza: 'Mağaza', takvim: 'Takvim / randevu',
  muzik: 'Müzik', kamera: 'Portfolyo', belge: 'Menü / belge',
};

export function ikon(ad, boyut = 20) {
  const yol = IKON_YOL[ad] || IKON_YOL.link;
  return `<svg width="${boyut}" height="${boyut}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${yol}</svg>`;
}

// URL'den simge tahmini; kullanıcı düzenleyicide elle de seçebilir.
export function ikonTahmin(url = '') {
  const u = url.toLowerCase();
  const kurallar = [
    ['instagram', /instagram\.com|instagr\.am/], ['whatsapp', /wa\.me|whatsapp/],
    ['linkedin', /linkedin\.com/], ['youtube', /youtube\.com|youtu\.be/],
    ['tiktok', /tiktok\.com/], ['x', /(^|\/\/|\.)(x|twitter)\.com/],
    ['mail', /^mailto:|@/], ['telefon', /^tel:/], ['konum', /maps\.|goo\.gl\/maps|konum/],
    ['muzik', /spotify|music\.apple|soundcloud/], ['takvim', /calendly|randevu|takvim/],
    ['magaza', /shop|trendyol|hepsiburada|etsy|magaza/],
  ];
  for (const [ad, desen] of kurallar) if (desen.test(u)) return ad;
  return 'link';
}

const kac = (s = '') =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

// Paylaşılan bağlantı herkesçe üretilebildiği için javascript: gibi şemalar
// burada düşer; yalnızca http(s), mailto ve tel geçer.
export function guvenliUrl(url = '') {
  const u = String(url).trim();
  if (!u) return '#';
  if (/^(https?:|mailto:|tel:)/i.test(u)) return u;
  if (/^[\w.+-]+@[\w-]+\.[\w.]+$/.test(u)) return 'mailto:' + u;
  if (/^\+?[\d\s()-]{7,}$/.test(u)) return 'tel:' + u.replace(/[^\d+]/g, '');
  if (/^[a-z][\w+.-]*:/i.test(u)) return '#';
  return 'https://' + u;
}

// Site içi yol (/avatar/x.webp) yalnızca resim uzantısıyla kabul edilir.
// Ölçüldü: "//baska.site/x.webp" ilk desene uyuyordu; tarayıcı bunu başka
// alan adından yükler. (?!\/) ile ikinci eğik çizgi reddedilir.
const guvenliResim = (src = '') =>
  /^(https:\/\/|data:image\/(png|jpeg|webp);base64,)/i.test(src) || /^\/(?!\/)[\w/.-]+\.(webp|png|jpe?g)$/i.test(src) ? src : '';

export function basHarfler(ad = '') {
  return ad.trim().split(/\s+/).slice(0, 2).map((p) => p[0] || '').join('').toLocaleUpperCase('tr-TR') || '?';
}

// Kullanıcı adı adres çubuğuna benzer biçimde tutulur: küçük harf, rakam, . _ -
export const kullaniciTemizle = (s = '') =>
  s.toLocaleLowerCase('tr-TR').replace(/^[@/]+/, '')
    .replace(/[çğıöşü]/g, (c) => ({ ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u' })[c])
    .replace(/[^a-z0-9._-]/g, '').slice(0, 30);

export const BOS_PROFIL = {
  kullanici: '',
  ad: '',
  bio: '',
  avatar: '',
  avatar3d: '',
  arkaplan: '',
  tema: 'nane',
  sekil: 'yuvarlak',
  dugme: 'dolgu',
  linkler: [],
};

export function profilHTML(p, { ornek = false, reklamUrl = yol('/olustur/') } = {}) {
  const tema = TEMALAR[p.tema] ? p.tema : 'nane';
  const sekil = SEKILLER[p.sekil] ? p.sekil : 'yuvarlak';
  const dugme = DUGMELER[p.dugme] ? p.dugme : 'dolgu';
  const resim = guvenliResim(p.avatar);
  const resim3d = guvenliResim(p.avatar3d);
  // Arka plan CSS url() yerine <img> olarak basılır: url() içine giren tırnak/parantez
  // stil enjeksiyonuna kapı açar, src niteliği ise kac() ile kapanır.
  const arka = guvenliResim(p.arkaplan);
  const kullanici = kullaniciTemizle(p.kullanici);
  const ust = resim3d
    ? `<div class="pf-sahne">
      <img class="pf-3d" src="${kac(resim3d)}" alt="${kac(p.ad || '')} avatarı">
      <div class="pf-sahne-yazi">
        ${kullanici ? `<span class="pf-kullanici">@${kac(kullanici)}</span>` : ''}
        <h1 class="pf-ad">${kac(p.ad || 'Adın')}</h1>
      </div>
    </div>
    ${p.bio ? `<p class="pf-bio">${kac(p.bio)}</p>` : ''}`
    : `${resim ? `<img class="pf-avatar" src="${kac(resim)}" alt="">` : `<div class="pf-avatar pf-harf">${kac(basHarfler(p.ad))}</div>`}
    <h1 class="pf-ad">${kac(p.ad || 'Adın')}</h1>
    ${kullanici ? `<span class="pf-kullanici">@${kac(kullanici)}</span>` : ''}
    ${p.bio ? `<p class="pf-bio">${kac(p.bio)}</p>` : ''}`;
  const linkler = (p.linkler || [])
    .filter((l) => l.baslik || l.url)
    .map((l) => {
      const ik = l.ikon && l.ikon !== 'oto' ? l.ikon : ikonTahmin(l.url);
      return `<li><a class="pf-link" href="${kac(guvenliUrl(l.url))}" target="_blank" rel="noopener nofollow">
        <span class="pf-ikon">${ikon(ik)}</span><span class="pf-baslik">${kac(l.baslik || l.url)}</span>
        <span class="pf-ok" aria-hidden="true">${ikon('link', 14)}</span></a></li>`;
    })
    .join('');
  return `<div class="pf${resim3d ? ' pf-3dli' : ''}${arka ? ' pf-arkali' : ''}" data-tema="${tema}" data-sekil="${sekil}" data-dugme="${dugme}">
  ${arka ? `<img class="pf-arka" src="${kac(arka)}" alt="" aria-hidden="true" loading="lazy" decoding="async">` : ''}
  ${ornek ? '<div class="pf-ornek">Örnek sayfa</div>' : ''}
  <div class="pf-ic">
    ${ust}
    <ul class="pf-linkler">${linkler || '<li class="pf-bos">Henüz bağlantı yok</li>'}</ul>
    <button type="button" class="pf-qr-ac">${ikon('kamera', 16)} Karekodu göster</button>
    <a class="pf-reklam" href="${kac(reklamUrl)}"><span class="pf-reklam-nokta"></span>nfcmatik ile sen de ücretsiz sayfanı oluştur</a>
  </div>
</div>`;
}

// --- Paylaşım: profil, sunucusuz çalışsın diye bağlantının # kısmında taşınır.
// ponytail: veri URL'de; sayfa sayısı/istatistik ve kısa adres için sunucu + DB gerekir.
const b64url = (bytes) => {
  let s = '';
  bytes.forEach((b) => (s += String.fromCharCode(b)));
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};
const b64urlCoz = (s) => {
  const t = atob(s.replace(/-/g, '+').replace(/_/g, '/'));
  return Uint8Array.from(t, (c) => c.charCodeAt(0));
};

async function akisla(bytes, akis) {
  const yanit = new Response(new Blob([bytes]).stream().pipeThrough(akis));
  return new Uint8Array(await yanit.arrayBuffer());
}

export async function kodla(p) {
  const temiz = { ...p, linkler: (p.linkler || []).filter((l) => l.baslik || l.url) };
  const ham = new TextEncoder().encode(JSON.stringify(temiz));
  return b64url(await akisla(ham, new CompressionStream('deflate-raw')));
}

export async function coz(kod) {
  const ham = await akisla(b64urlCoz(kod), new DecompressionStream('deflate-raw'));
  const p = JSON.parse(new TextDecoder().decode(ham));
  if (!p || typeof p !== 'object' || !Array.isArray(p.linkler)) throw new Error('Geçersiz profil');
  return { ...BOS_PROFIL, ...p };
}
