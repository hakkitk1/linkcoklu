// 3D avatar paketi. Site statik olduğu için ödeme ve teslim dış bağlantıyla
// yapılır: ödeme sağlayıcısının ödeme bağlantısı (Shopier, iyzico, Stripe
// Payment Link…) ve ödeme sonrası fotoğrafın gönderileceği WhatsApp hattı.
// İkisi boşken sayfa "ödeme henüz bağlanmadı" der; satın alındı gibi davranmaz.
export const AVATAR_PAKETI = {
  fiyat: '1$',
  donem: 'ay',
  odemeUrl: '',
  teslimWhatsapp: '', // ülke koduyla, yalnız rakam: 905xxxxxxxxx
};
