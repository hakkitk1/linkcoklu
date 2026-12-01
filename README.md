# nfcmatik — çoklu bağlantı sayfası

Tüm bağlantıları tek sayfada toplayan, karekodlu ve NFC karta yazılabilen
profil sayfası oluşturucu. Astro ile derlenir; çıktı düz HTML + JS'dir,
sunucu ve veritabanı gerekmez.

## Sayfalar

| Yol | İş |
|---|---|
| `/` | Tanıtım sayfası |
| `/basla` | Adım adım kayıt: kullanıcı adı → ad & bio → kategorili bağlantılar → 3D avatar paketi (1$/ay) → tema + paylaşım |
| `/agac`, `/agac/<sektör>` | Her sektörden bir örnek (73 sayfa); örnek bağlantılar rastgele başka bir sektöre gider |
| `/agac/rastgele` | Rastgele bir örneğe yönlendirir |
| `/olustur` | Düzenleyici: içerik, tema, düğme şekli, canlı önizleme, karekod, kart indirme |
| `/p#…` | Paylaşılan profil (veri bağlantının `#` kısmında, sıkıştırılmış) |
| `/ornekler`, `/ornek/<ad>` | Kurgusal örnek sayfalar (6 tema) |

## Kendi reklamını yapan döngü

Her profil sayfasının altında “nfcmatik ile sen de ücretsiz sayfanı oluştur”
rozeti, indirilen karekod kartının altında da “nfcmatik ile oluşturuldu”
satırı vardır. Kartı okutan ziyaretçi profile, profildeki rozet de
oluşturucuya gelir.

## 3D avatar paketi (1$/ay)

Örnek avatarlar Figma'nın gpt-image modeliyle üretildi (`public/avatar/`:
her biri için orijinal fotoğraf + avatar; kişiler kurgusal).
Satış statik sitede dış bağlantıyla yürür; `src/lib/ayarlar.js` içinde:

- `odemeUrl`: Stripe Payment Link (1 USD, aylık yinelenen). Kurulum adımları dosyanın başında; kullanıcı adı `client_reference_id` olarak eklenir, ödeme sonrası `/basla/?odeme=tamam#avatar` adresine dönülür
- `teslimWhatsapp`: ödeme sonrası fotoğrafın gönderileceği hat

İkisi boşken sayfa "ödeme henüz bağlanmadı" der, satın alındı gibi davranmaz.
Kullanıcının fotoğrafından otomatik avatar üretimi için görsel API anahtarını
tutan bir sunucu ucu gerekir; şu an teslim elle (Figma'da üretim) yapılır.

## Çalıştırma

```
npm install
npm run dev      # geliştirme
npm run build    # dist/ klasörüne statik çıktı
npm test         # paylaşım bağlantısı + güvenlik testleri
```

Canlı: https://hakkitk1.github.io/linkcoklu/ (main dalına her push GitHub Actions ile yayınlanır).

`dist/` klasörü herhangi bir statik barındırmaya (Natro, Hostinger,
GitHub Pages, Netlify) olduğu gibi yüklenebilir.

## Bilinçli sınırlar

- Profil bağlantının içinde taşındığı için kısa adres (`site/ayse`),
  ziyaret istatistiği ve sonradan düzenlenen tek bağlantı yok. Bunlar için
  sunucu + veritabanı gerekir.
- Profil fotoğrafı bağlantıya gömülür (80 px); karekodu sıklaştırır,
  düzenleyici bunu uyarıyla gösterir.
