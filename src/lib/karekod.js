// Tarayıcı tarafı: karekod çizimi, karekod penceresi ve indirilebilir kart.
// Kartın altındaki marka satırı sistemin kendi reklamıdır: basılan her kart
// okutulduğunda profile, profil altındaki rozet de oluşturucuya götürür.
import QRCode from 'qrcode';

const KART_RENK = {
  nane: ['#22c55e', '#15803d'],
  gece: ['#1f2937', '#030712'],
  kum: ['#d6b48c', '#9a6b43'],
  neon: ['#7c3aed', '#f97316'],
  mermer: ['#3f3f46', '#09090b'],
  okyanus: ['#0e7490', '#0f766e'],
};

// Çok uzun bağlantı (ör. profil fotoğrafı gömülü) okunması zor, sık bir
// karekod üretir; sessizce basmak yerine kullanıcıya söylenir.
export const KAREKOD_UYARI_SINIRI = 1200;

export async function karekodCiz(canvas, metin, genislik = 260) {
  await QRCode.toCanvas(canvas, metin, {
    width: genislik,
    margin: 1,
    errorCorrectionLevel: metin.length > 600 ? 'L' : 'M',
    color: { dark: '#0b0f14', light: '#ffffff' },
  });
}

function yuvarlakDortgen(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
}

function satirlaraBol(ctx, metin, enFazla) {
  const kelimeler = metin.split(/\s+/);
  const satirlar = [];
  let satir = '';
  for (const k of kelimeler) {
    const deneme = satir ? satir + ' ' + k : k;
    if (ctx.measureText(deneme).width > enFazla && satir) {
      satirlar.push(satir);
      satir = k;
    } else satir = deneme;
  }
  if (satir) satirlar.push(satir);
  return satirlar.slice(0, 2);
}

export async function kartOlustur(profil, url) {
  await document.fonts.ready;
  const W = 1080, H = 1350;
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const ctx = c.getContext('2d');
  const [r1, r2] = KART_RENK[profil.tema] || KART_RENK.nane;
  const g = ctx.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, r1); g.addColorStop(1, r2);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = '#ffffff';
  yuvarlakDortgen(ctx, 90, 110, 900, 1080, 56);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#0b0f14';
  ctx.font = '700 64px Poppins, system-ui, sans-serif';
  satirlaraBol(ctx, profil.ad || 'Profilim', 780).forEach((s, i) => ctx.fillText(s, W / 2, 245 + i * 74));
  if (profil.bio) {
    ctx.fillStyle = '#6b7280';
    ctx.font = '400 30px Poppins, system-ui, sans-serif';
    satirlaraBol(ctx, profil.bio, 760).forEach((s, i) => ctx.fillText(s, W / 2, 330 + i * 42));
  }

  const qr = document.createElement('canvas');
  await karekodCiz(qr, url, 600);
  ctx.drawImage(qr, (W - 600) / 2, 430, 600, 600);

  ctx.fillStyle = '#111827';
  ctx.font = '600 34px Poppins, system-ui, sans-serif';
  ctx.fillText('Telefon kamerasıyla okut', W / 2, 1100);

  ctx.fillStyle = 'rgba(255,255,255,.92)';
  ctx.font = '500 30px Poppins, system-ui, sans-serif';
  ctx.fillText(`nfcmatik ile oluşturuldu · ${location.host || 'nfcmatik'}`, W / 2, 1270);
  return c;
}

export async function kartIndir(profil, url) {
  const c = await kartOlustur(profil, url);
  const a = document.createElement('a');
  a.download = `${(profil.ad || 'profil').toLocaleLowerCase('tr-TR').replace(/[^\p{L}\d]+/gu, '-')}-karekod.png`;
  a.href = c.toDataURL('image/png');
  a.click();
}

// Profil sayfalarındaki "Karekodu göster" düğmesi için tek pencere.
export function karekodPenceresiBagla(profilAl) {
  const dlg = document.createElement('dialog');
  dlg.className = 'qr-pencere';
  dlg.innerHTML = `<form method="dialog" class="qr-kapat-f"><button class="qr-kapat" aria-label="Kapat">×</button></form>
    <p class="qr-ust">Bu sayfanın karekodu</p>
    <canvas class="qr-tuval"></canvas>
    <p class="qr-hata" hidden></p>
    <div class="qr-dugmeler">
      <button type="button" class="dugme dugme-ana qr-indir">Kartı indir (PNG)</button>
      <button type="button" class="dugme dugme-cizgi qr-kopyala">Bağlantıyı kopyala</button>
    </div>`;
  document.body.appendChild(dlg);
  const hata = dlg.querySelector('.qr-hata');

  document.addEventListener('click', async (e) => {
    if (!e.target.closest('.pf-qr-ac')) return;
    e.preventDefault();
    hata.hidden = true;
    try {
      await karekodCiz(dlg.querySelector('.qr-tuval'), location.href, 260);
    } catch (err) {
      hata.textContent = 'Karekod üretilemedi: bağlantı çok uzun. Fotoğrafı kaldırıp tekrar dene.';
      hata.hidden = false;
    }
    dlg.showModal();
  });
  dlg.querySelector('.qr-indir').addEventListener('click', () => kartIndir(profilAl(), location.href));
  dlg.querySelector('.qr-kopyala').addEventListener('click', async (e) => {
    try {
      await navigator.clipboard.writeText(location.href);
      e.target.textContent = 'Kopyalandı ✓';
    } catch {
      e.target.textContent = 'Kopyalanamadı — adres çubuğundan kopyala';
    }
  });
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
}
