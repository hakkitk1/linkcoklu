// 3D avatar paketi — Stripe Payment Link ile, sunucusuz.
//
// Stripe panelinde bir kez kurulur:
//   1. Ürün kataloğu → Ürün ekle: "3D Avatar paketi", fiyat 1 USD, Yinelenen → Aylık
//   2. Ödeme bağlantıları → Yeni → bu ürünü seç
//   3. "Ödemeden sonra" → "Kendi sayfana yönlendir":
//        https://hakkitk1.github.io/linkcoklu/basla/?odeme=tamam#avatar
//   4. Oluşan https://buy.stripe.com/... adresini aşağıdaki odemeUrl'e yaz.
//
// Satın alan kişinin kullanıcı adı ödemeye client_reference_id olarak eklenir;
// Stripe panelinde hangi ödemenin kime ait olduğu buradan görülür.
// odemeUrl boşken sayfa "ödeme henüz bağlanmadı" der; satın alındı gibi davranmaz.
export const AVATAR_PAKETI = {
  fiyat: '1$',
  donem: 'ay',
  odemeUrl: '',
  teslimWhatsapp: '', // ödeme sonrası fotoğrafın gönderileceği hat: ülke koduyla, yalnız rakam (905xxxxxxxxx)
};

// Stripe client_reference_id yalnızca harf, rakam, - ve _ kabul eder (en çok 200).
export function odemeAdresi(odemeUrl, kullanici = '') {
  const u = new URL(odemeUrl);
  if (u.protocol !== 'https:') throw new Error('Ödeme bağlantısı https olmalı');
  const ref = String(kullanici).replace(/[^A-Za-z0-9_-]/g, '_').slice(0, 200);
  if (ref) u.searchParams.set('client_reference_id', ref);
  return u.toString();
}
