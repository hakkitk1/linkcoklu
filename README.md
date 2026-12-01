# nfcmatik — çoklu bağlantı sayfası

Tüm bağlantıları tek sayfada toplayan, karekodlu ve NFC karta yazılabilen
profil sayfası oluşturucu. Astro ile derlenir; çıktı düz HTML + JS'dir,
sunucu ve veritabanı gerekmez.

## Sayfalar

| Yol | İş |
|---|---|
| `/` | Tanıtım sayfası |
| `/olustur` | Düzenleyici: içerik, tema, düğme şekli, canlı önizleme, karekod, kart indirme |
| `/p#…` | Paylaşılan profil (veri bağlantının `#` kısmında, sıkıştırılmış) |
| `/ornekler`, `/ornek/<ad>` | Kurgusal örnek sayfalar (6 tema) |

## Kendi reklamını yapan döngü

Her profil sayfasının altında “nfcmatik ile sen de ücretsiz sayfanı oluştur”
rozeti, indirilen karekod kartının altında da “nfcmatik ile oluşturuldu”
satırı vardır. Kartı okutan ziyaretçi profile, profildeki rozet de
oluşturucuya gelir.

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
