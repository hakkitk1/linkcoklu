// node --test : paylaşım bağlantısı gidiş-dönüşü ve güvenlik.
// Paylaşılan bağlantıyı herkes üretebilir; bu yüzden asıl risk görüntüleyicide
// HTML/JS enjeksiyonu. Ölçüldü: guvenliUrl'deki şema kontrolü kaldırılınca
// "javascript: düşer" testi kırılıyor.
import test from 'node:test';
import assert from 'node:assert/strict';
import { kodla, coz, profilHTML, guvenliUrl, ikonTahmin } from '../src/lib/profil.js';

const profil = {
  ad: 'Ayşe Kaya', bio: 'Pilates · Antalya', avatar: '', tema: 'gece', sekil: 'hap',
  linkler: [
    { baslik: '<img src=x onerror=alert(1)>', url: 'javascript:alert(1)', ikon: 'oto' },
    { baslik: 'Instagram', url: 'instagram.com/ornek', ikon: 'oto' },
  ],
};

test('profil bağlantıya kodlanıp aynen geri çözülür', async () => {
  const geri = await coz(await kodla(profil));
  assert.equal(geri.ad, 'Ayşe Kaya');
  assert.equal(geri.linkler.length, 2);
  assert.equal(geri.linkler[1].url, 'instagram.com/ornek');
});

test('bozuk bağlantı sessizce boş profil vermez, hata fırlatır', async () => {
  await assert.rejects(() => coz('bozukveri'));
});

test('başlık kaçışlanır, javascript: bağlantısı düşer', () => {
  const html = profilHTML(profil);
  assert.ok(!html.includes('<img src=x'), 'başlık HTML olarak basıldı');
  assert.ok(html.includes('&lt;img src=x'));
  assert.ok(!html.includes('javascript:'), 'javascript: bağlantısı geçti');
});

test('adres düzeltme', () => {
  assert.equal(guvenliUrl('instagram.com/x'), 'https://instagram.com/x');
  assert.equal(guvenliUrl('ad@ornek.com'), 'mailto:ad@ornek.com');
  assert.equal(guvenliUrl('+90 555 000 00 00'), 'tel:+905550000000');
  assert.equal(guvenliUrl('data:text/html,x'), '#');
  assert.equal(ikonTahmin('https://wa.me/90555'), 'whatsapp');
});

test('geçersiz tema/şekil beyaz listeye düşer', () => {
  const html = profilHTML({ ...profil, tema: '"><script>', sekil: 'x' });
  assert.match(html, /data-tema="nane" data-sekil="yuvarlak"/);
});

test('3D avatar yalnızca güvenli kaynaktan basılır', () => {
  const html = (src) => profilHTML({ ...profil, avatar3d: src });
  assert.match(html('/linkcoklu/avatar/berber-avatar.webp'), /class="pf-3d" src="\/linkcoklu\/avatar\/berber-avatar\.webp"/);
  assert.doesNotMatch(html('javascript:alert(1)'), /pf-3d/);
  assert.doesNotMatch(html('//kotu.example/x.webp'), /pf-3d/);
  assert.doesNotMatch(html('/x.svg'), /pf-3d/);
});

test('arka plan görseli yalnızca güvenli kaynaktan, <img> olarak basılır', () => {
  const html = (src) => profilHTML({ ...profil, arkaplan: src });
  assert.match(html('/arka/kafe.webp'), /class="pf pf-arkali"[^>]*>\s*<img class="pf-arka" src="\/arka\/kafe\.webp"/);
  for (const kotu of ['javascript:alert(1)', '//kotu.example/x.webp', '/x.svg', 'x.webp") ; background:url(//kotu']) {
    assert.doesNotMatch(html(kotu), /pf-arka/, kotu);
  }
  assert.doesNotMatch(html(''), /pf-arka/);
});

test('kullanıcı adı temizlenir, düğme stili beyaz listeye düşer', async () => {
  const { kullaniciTemizle } = await import('../src/lib/profil.js');
  assert.equal(kullaniciTemizle('@Şükrü Öz!'), 'sukruoz');
  assert.match(profilHTML({ ...profil, dugme: '"><b>' }), /data-dugme="dolgu"/);
});

test('her sektör örneği geçerli ve benzersiz', async () => {
  const { SEKTORLER } = await import('../src/lib/sektorler.js');
  const slug = new Set(SEKTORLER.map((s) => s.slug));
  assert.equal(slug.size, SEKTORLER.length);
  assert.equal(SEKTORLER.filter((s) => s.profil.avatar3d).length, 5);
  const { existsSync } = await import('node:fs');
  for (const s of SEKTORLER) {
    assert.ok(s.profil.linkler.length >= 3, s.slug + ' az bağlantı');
    // Eksik dosya sayfada sessizce boş arka plan olarak görünürdü; diskte olduğu burada ölçülür.
    assert.ok(existsSync(new URL(`../public/arka/${s.slug}.webp`, import.meta.url)), s.slug + ' arka plan görseli yok');
  }
});

test('Stripe ödeme bağlantısına kullanıcı adı eklenir', async () => {
  const { odemeAdresi } = await import('../src/lib/ayarlar.js');
  assert.equal(odemeAdresi('https://buy.stripe.com/test_abc', 'ayse.kaya'), 'https://buy.stripe.com/test_abc?client_reference_id=ayse_kaya');
  assert.equal(odemeAdresi('https://buy.stripe.com/test_abc', ''), 'https://buy.stripe.com/test_abc');
  assert.throws(() => odemeAdresi('javascript:alert(1)', 'x'));
});
