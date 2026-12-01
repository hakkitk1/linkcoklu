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
