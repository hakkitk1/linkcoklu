// Tasarım gösterimi için kurgusal örnek profiller. Sayfada "Örnek sayfa"
// etiketiyle basılır; bağlantılar gerçek bir hesaba değil, sitelerin ana
// sayfasına gider.
export const ORNEKLER = [
  {
    slug: 'kafe',
    etiket: 'Kafe & restoran',
    profil: {
      ad: 'Limon Kahve Evi',
      bio: 'Kadıköy’de üçüncü dalga kahve, ev yapımı tatlılar. Her gün 08.00 – 22.00',
      avatar: '',
      tema: 'kum',
      sekil: 'yuvarlak',
      linkler: [
        { baslik: 'Menüyü incele', url: 'https://example.com/menu', ikon: 'belge' },
        { baslik: 'Masa rezervasyonu', url: 'https://example.com/rezervasyon', ikon: 'takvim' },
        { baslik: 'WhatsApp’tan sipariş ver', url: 'https://wa.me/', ikon: 'whatsapp' },
        { baslik: 'Instagram', url: 'https://www.instagram.com/', ikon: 'instagram' },
        { baslik: 'Yol tarifi al', url: 'https://maps.google.com/', ikon: 'konum' },
      ],
    },
  },
  {
    slug: 'fotografci',
    etiket: 'Fotoğrafçı',
    profil: {
      ad: 'Deniz Aksoy',
      bio: 'Düğün, portre ve marka fotoğrafçılığı. İstanbul · İzmir',
      avatar: '',
      tema: 'gece',
      sekil: 'hap',
      linkler: [
        { baslik: 'Portfolyo', url: 'https://example.com/portfolyo', ikon: 'kamera' },
        { baslik: '2027 paket ve fiyatlar', url: 'https://example.com/fiyat', ikon: 'belge' },
        { baslik: 'Çekim randevusu al', url: 'https://example.com/randevu', ikon: 'takvim' },
        { baslik: 'Instagram', url: 'https://www.instagram.com/', ikon: 'instagram' },
        { baslik: 'E-posta gönder', url: 'mailto:merhaba@example.com', ikon: 'mail' },
      ],
    },
  },
  {
    slug: 'muzisyen',
    etiket: 'Müzisyen',
    profil: {
      ad: 'Mavi Yaka Stüdyo',
      bio: 'Yeni tekli “Gece Treni” tüm platformlarda.',
      avatar: '',
      tema: 'neon',
      sekil: 'hap',
      linkler: [
        { baslik: 'Yeni tekliyi dinle', url: 'https://open.spotify.com/', ikon: 'muzik' },
        { baslik: 'Klibi izle', url: 'https://www.youtube.com/', ikon: 'youtube' },
        { baslik: 'Konser takvimi', url: 'https://example.com/konserler', ikon: 'takvim' },
        { baslik: 'TikTok', url: 'https://www.tiktok.com/', ikon: 'tiktok' },
        { baslik: 'Grup mağazası', url: 'https://example.com/magaza', ikon: 'magaza' },
      ],
    },
  },
  {
    slug: 'emlak',
    etiket: 'Emlak danışmanı',
    profil: {
      ad: 'Ece Yılmaz',
      bio: 'Gayrimenkul danışmanı · Konut ve ticari portföy',
      avatar: '',
      tema: 'mermer',
      sekil: 'koseli',
      linkler: [
        { baslik: 'Güncel portföy', url: 'https://example.com/portfoy', ikon: 'web' },
        { baslik: 'WhatsApp ile yaz', url: 'https://wa.me/', ikon: 'whatsapp' },
        { baslik: 'Hemen ara', url: 'tel:+900000000000', ikon: 'telefon' },
        { baslik: 'LinkedIn', url: 'https://www.linkedin.com/', ikon: 'linkedin' },
        { baslik: 'Ofis konumu', url: 'https://maps.google.com/', ikon: 'konum' },
      ],
    },
  },
  {
    slug: 'butik',
    etiket: 'Butik & e-ticaret',
    profil: {
      ad: 'Dalga Atölye',
      bio: 'El yapımı seramik ve ev objeleri. Her cuma yeni koleksiyon.',
      avatar: '',
      tema: 'okyanus',
      sekil: 'yuvarlak',
      linkler: [
        { baslik: 'Online mağaza', url: 'https://example.com/magaza', ikon: 'magaza' },
        { baslik: 'Yeni koleksiyon', url: 'https://example.com/koleksiyon', ikon: 'kamera' },
        { baslik: 'Atölye dersleri', url: 'https://example.com/dersler', ikon: 'takvim' },
        { baslik: 'Instagram', url: 'https://www.instagram.com/', ikon: 'instagram' },
        { baslik: 'Bize yazın', url: 'mailto:atolye@example.com', ikon: 'mail' },
      ],
    },
  },
  {
    slug: 'nfcmatik',
    etiket: 'Kişisel kart',
    profil: {
      ad: 'Kerem Demir',
      bio: 'Ürün tasarımcısı · Tek dokunuşla tüm bağlantılarım',
      avatar: '',
      tema: 'nane',
      sekil: 'yuvarlak',
      linkler: [
        { baslik: 'Web sitem', url: 'https://example.com', ikon: 'web' },
        { baslik: 'LinkedIn', url: 'https://www.linkedin.com/', ikon: 'linkedin' },
        { baslik: 'Instagram', url: 'https://www.instagram.com/', ikon: 'instagram' },
        { baslik: 'Toplantı ayarla', url: 'https://example.com/takvim', ikon: 'takvim' },
        { baslik: 'E-posta', url: 'mailto:kerem@example.com', ikon: 'mail' },
      ],
    },
  },
];
