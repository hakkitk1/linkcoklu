// /agac sayfaları: her sektörden bir kurgusal örnek. İşletme ve kişiler
// uydurmadır, sayfada "Örnek sayfa" etiketiyle basılır. Bağlantılar /agac
// içinde rastgele başka bir örneğe yönlendirir (bkz. agac/[slug].astro).
import { yol } from './yol.js';

const ORNEK_URL = {
  instagram: 'https://www.instagram.com/', whatsapp: 'https://wa.me/', linkedin: 'https://www.linkedin.com/',
  youtube: 'https://www.youtube.com/', tiktok: 'https://www.tiktok.com/', x: 'https://x.com/',
  mail: 'mailto:merhaba@example.com', telefon: 'tel:+900000000000', konum: 'https://maps.google.com/',
  muzik: 'https://open.spotify.com/',
};
const L = ([baslik, ikon]) => ({ baslik, ikon, url: ORNEK_URL[ikon] || 'https://example.com/' });

// [slug, sektör, kategori, ad, kullanıcı, bio, tema, şekil, düğme, bağlantılar, avatar?]
const HAM = [
  // --- Avatarlı 5 örnek (önce/sonra görselleriyle)
  ['berber', 'Berber', 'Güzellik & Bakım', 'Mert Usta', 'mertusta', 'Fade, sakal tasarımı ve sıcak havlu tıraş. Randevusuz bekleme yok.', 'kiraz', 'koseli', 'golge',
    [['Online randevu al', 'takvim'], ['Fiyat listesi', 'belge'], ['Kesim örnekleri', 'instagram'], ['WhatsApp’tan yaz', 'whatsapp'], ['Dükkân konumu', 'konum']], 'berber'],
  ['fitness-kocu', 'Fitness koçu', 'Sağlık & Spor', 'Selin Koç', 'selinfit', 'Kişisel antrenman ve online program. Kendi temponla, adım adım.', 'limon', 'hap', 'dolgu',
    [['Ücretsiz tanışma görüşmesi', 'takvim'], ['Online program paketleri', 'magaza'], ['Antrenman videoları', 'youtube'], ['Instagram', 'instagram'], ['WhatsApp destek hattı', 'whatsapp']], 'fitness'],
  ['pastaci', 'Pastacı', 'Yeme & İçme', 'Zeynep’in Fırını', 'zeynepinfirini', 'Butik pasta, ekşi maya ve günlük tatlılar. Siparişler 2 gün önceden.', 'seftali', 'yuvarlak', 'yumusak',
    [['Özel pasta siparişi', 'whatsapp'], ['Günün vitrini', 'instagram'], ['Menü ve fiyatlar', 'belge'], ['Atölye: ekşi maya dersi', 'takvim'], ['Bizi bul', 'konum']], 'pastaci'],
  ['yazilimci', 'Yazılım geliştirici', 'Teknoloji', 'Emre Kaya', 'emrekod', 'Web ve mobil uygulama geliştiricisi. Serbest projelere açığım.', 'gece', 'koseli', 'cizgi',
    [['Portfolyo', 'web'], ['GitHub projelerim', 'link'], ['LinkedIn', 'linkedin'], ['Teknik blog', 'belge'], ['Proje teklifi gönder', 'mail']], 'yazilimci'],
  ['icerik-ureticisi', 'Gezi içerik üreticisi', 'Yaratıcı', 'Deniz Yol', 'denizyolda', 'Küçük kasabalar, sokak lezzetleri, uygun bütçeli rotalar.', 'okyanus', 'hap', 'cam',
    [['Yeni vlog: Ege kıyı rotası', 'youtube'], ['Instagram', 'instagram'], ['TikTok', 'tiktok'], ['Rota rehberlerim', 'belge'], ['İş birlikleri için', 'mail']], 'gezgin'],

  // --- Güzellik & Bakım
  ['kuafor', 'Kuaför', 'Güzellik & Bakım', 'Saç Atölyesi Nil', 'sacatolyesinil', 'Renklendirme, kesim ve gelin saçı. Salı – Pazar açığız.', 'seftali', 'hap', 'dolgu',
    [['Randevu al', 'takvim'], ['Renk çalışmalarımız', 'instagram'], ['Hizmet ve fiyatlar', 'belge'], ['WhatsApp', 'whatsapp'], ['Salon konumu', 'konum']]],
  ['tirnak-studyosu', 'Tırnak stüdyosu', 'Güzellik & Bakım', 'Lila Nail Bar', 'lilanailbar', 'Protez tırnak, kalıcı oje ve nail art.', 'lavanta', 'hap', 'cam',
    [['Randevu oluştur', 'takvim'], ['Nail art galerisi', 'instagram'], ['Fiyat listesi', 'belge'], ['WhatsApp', 'whatsapp']]],
  ['cilt-bakim', 'Cilt bakım merkezi', 'Güzellik & Bakım', 'Pure Skin Studio', 'pureskin', 'Cilt analizi, bakım ritüelleri ve evde bakım önerileri.', 'mermer', 'koseli', 'dolgu',
    [['Cilt analizi randevusu', 'takvim'], ['Bakım paketleri', 'belge'], ['Instagram', 'instagram'], ['Bize ulaşın', 'telefon']]],
  ['dovme-studyosu', 'Dövme stüdyosu', 'Güzellik & Bakım', 'Mürekkep 34', 'murekkep34', 'Fine line, blackwork ve kapatma çalışmaları.', 'gece', 'koseli', 'golge',
    [['Portfolyo', 'instagram'], ['Tasarım talebi gönder', 'whatsapp'], ['Bakım rehberi', 'belge'], ['Stüdyo konumu', 'konum']]],
  ['spa-masaj', 'Spa & masaj', 'Güzellik & Bakım', 'Sakin Spa', 'sakinspa', 'Aromaterapi, sıcak taş ve çift masajı.', 'kum', 'yuvarlak', 'yumusak',
    [['Seans rezervasyonu', 'takvim'], ['Hediye çeki', 'magaza'], ['Masaj menüsü', 'belge'], ['Yol tarifi', 'konum']]],
  ['terzi', 'Terzi', 'Güzellik & Bakım', 'Usta Terzi Hasan', 'terzihasan', 'Tadilat, kişiye özel dikim ve damatlık.', 'kum', 'koseli', 'cizgi',
    [['Ölçü randevusu', 'takvim'], ['Fiyatlar', 'belge'], ['Hemen ara', 'telefon'], ['Dükkân', 'konum']]],

  // --- Sağlık & Spor
  ['diyetisyen', 'Diyetisyen', 'Sağlık & Spor', 'Dyt. Ayşe Demir', 'dytaysedemir', 'Kişiye özel beslenme planı, online ve yüz yüze.', 'nane', 'hap', 'yumusak',
    [['Online görüşme planla', 'takvim'], ['Tarifler', 'instagram'], ['Danışan rehberi', 'belge'], ['WhatsApp', 'whatsapp']]],
  ['psikolojik-danisman', 'Psikolojik danışman', 'Sağlık & Spor', 'Uzm. Psk. Dan. Can Arslan', 'canarslan', 'Bireysel ve çift danışmanlığı. Online seans imkânı.', 'lavanta', 'yuvarlak', 'dolgu',
    [['Ön görüşme randevusu', 'takvim'], ['Yazılarım', 'belge'], ['LinkedIn', 'linkedin'], ['E-posta', 'mail']]],
  ['fizyoterapist', 'Fizyoterapist', 'Sağlık & Spor', 'Fzt. Elif Şahin', 'fzt.elif', 'Spor yaralanmaları ve duruş bozukluklarında rehabilitasyon.', 'okyanus', 'yuvarlak', 'dolgu',
    [['Randevu al', 'takvim'], ['Egzersiz videoları', 'youtube'], ['Klinik konumu', 'konum'], ['Ara', 'telefon']]],
  ['yoga-studyosu', 'Yoga stüdyosu', 'Sağlık & Spor', 'Nefes Yoga', 'nefesyoga', 'Hatha, vinyasa ve yeni başlayanlar için temel sınıflar.', 'seftali', 'hap', 'cam',
    [['Ders programı', 'takvim'], ['İlk ders ücretsiz', 'magaza'], ['Instagram', 'instagram'], ['Stüdyo', 'konum']]],
  ['pilates', 'Pilates stüdyosu', 'Sağlık & Spor', 'Core Reformer', 'corereformer', 'Reformer ve mat pilates. Küçük gruplar, birebir ilgi.', 'mermer', 'hap', 'cizgi',
    [['Seans rezervasyonu', 'takvim'], ['Paketler', 'belge'], ['Instagram', 'instagram'], ['WhatsApp', 'whatsapp']]],
  ['veteriner', 'Veteriner kliniği', 'Sağlık & Spor', 'Pati Veteriner', 'pativet', 'Muayene, aşı takvimi ve 7/24 acil hat.', 'nane', 'yuvarlak', 'dolgu',
    [['Acil hat', 'telefon'], ['Muayene randevusu', 'takvim'], ['Aşı takvimi', 'belge'], ['Klinik konumu', 'konum']]],
  ['kosu-kulubu', 'Koşu kulübü', 'Sağlık & Spor', 'Sahil Koşucuları', 'sahilkosu', 'Her cumartesi 08.00, her seviyeye açık ücretsiz grup koşusu.', 'limon', 'hap', 'golge',
    [['Haftalık koşu planı', 'takvim'], ['Strava grubumuz', 'link'], ['WhatsApp topluluğu', 'whatsapp'], ['Buluşma noktası', 'konum']]],

  // --- Yeme & İçme
  ['kafe', 'Kafe', 'Yeme & İçme', 'Köşe Kahve', 'kosekahve', 'Filtre kahve, ev yapımı kurabiye ve sessiz çalışma köşesi.', 'kum', 'yuvarlak', 'dolgu',
    [['Menü', 'belge'], ['Instagram', 'instagram'], ['Paket sipariş', 'whatsapp'], ['Yol tarifi', 'konum']]],
  ['restoran', 'Restoran', 'Yeme & İçme', 'Ocakbaşı Kırk', 'ocakbasikirk', 'Közde pişen mevsim sebzeleri ve ocakbaşı lezzetleri.', 'gece', 'yuvarlak', 'dolgu',
    [['Masa rezervasyonu', 'takvim'], ['Menü', 'belge'], ['Paket servis', 'magaza'], ['Konum', 'konum'], ['Ara', 'telefon']]],
  ['burgerci', 'Burgerci', 'Yeme & İçme', 'Smash Kardeşler', 'smashkardesler', 'Smash burger, el kesimi patates, ev yapımı soslar.', 'kiraz', 'hap', 'golge',
    [['Online sipariş', 'magaza'], ['Menü', 'belge'], ['Instagram', 'instagram'], ['Şubeler', 'konum']]],
  ['kahve-kavurucu', 'Kahve kavurucu', 'Yeme & İçme', 'Kavrulmuş Çekirdek Co.', 'kavrulmus', 'Tek köken çekirdekler, haftalık taze kavrum.', 'kum', 'koseli', 'cizgi',
    [['Online mağaza', 'magaza'], ['Abonelik kutusu', 'belge'], ['Demleme rehberi', 'youtube'], ['Instagram', 'instagram']]],
  ['ev-yemekleri', 'Ev yemekleri', 'Yeme & İçme', 'Annemin Mutfağı', 'anneminmutfagi', 'Her gün değişen ev yemeği menüsü, ofislere teslim.', 'seftali', 'yuvarlak', 'yumusak',
    [['Bugünün menüsü', 'belge'], ['WhatsApp’tan sipariş', 'whatsapp'], ['Ofis aboneliği', 'takvim'], ['Instagram', 'instagram']]],
  ['catering', 'Catering', 'Yeme & İçme', 'Sofra Catering', 'sofracatering', 'Kurumsal etkinlik, düğün ve davetler için ikram.', 'mermer', 'koseli', 'dolgu',
    [['Teklif iste', 'mail'], ['Menü seçenekleri', 'belge'], ['Etkinlik galerisi', 'instagram'], ['Ara', 'telefon']]],

  // --- Yaratıcı
  ['fotografci', 'Fotoğrafçı', 'Yaratıcı', 'Işık Kadraj', 'isikkadraj', 'Düğün, nişan ve dış çekim. Doğal ışık, samimi kareler.', 'gece', 'hap', 'cam',
    [['Portfolyo', 'kamera'], ['Paketler', 'belge'], ['Tarih sorgula', 'takvim'], ['Instagram', 'instagram']]],
  ['dj', 'DJ', 'Yaratıcı', 'DJ Rüzgar', 'djruzgar', 'House, disco ve düğün setleri. Ses sistemi dahil.', 'neon', 'hap', 'cam',
    [['Son set kaydı', 'muzik'], ['Etkinlik takvimi', 'takvim'], ['Booking', 'mail'], ['Instagram', 'instagram']]],
  ['muzisyen', 'Müzisyen', 'Yaratıcı', 'Gri Kedi Orkestrası', 'grikedi', 'Yeni albüm “Pazar Sabahı” yayında.', 'neon', 'yuvarlak', 'golge',
    [['Albümü dinle', 'muzik'], ['Klip', 'youtube'], ['Konser takvimi', 'takvim'], ['Grup mağazası', 'magaza']]],
  ['grafik-tasarimci', 'Grafik tasarımcı', 'Yaratıcı', 'Nehir Studio', 'nehirstudio', 'Marka kimliği, ambalaj ve sosyal medya tasarımı.', 'limon', 'koseli', 'cizgi',
    [['Behance portfolyo', 'kamera'], ['Hizmetler', 'belge'], ['Proje başlat', 'mail'], ['Instagram', 'instagram']]],
  ['illustrator', 'İllüstratör', 'Yaratıcı', 'Pembe Mürekkep', 'pembemurekkep', 'Çocuk kitabı ve editoryal illüstrasyon.', 'seftali', 'hap', 'golge',
    [['Portfolyo', 'kamera'], ['Baskı mağazası', 'magaza'], ['Çizim süreçleri', 'tiktok'], ['Sipariş için', 'mail']]],
  ['podcast', 'Podcast', 'Yaratıcı', 'Yarım Saat Sohbet', 'yarimsaatsohbet', 'Her pazartesi yeni bölüm: girişimcilik ve günlük hayat.', 'lavanta', 'hap', 'dolgu',
    [['Spotify’da dinle', 'muzik'], ['YouTube', 'youtube'], ['Konuk başvurusu', 'belge'], ['Destek ol', 'magaza']]],
  ['yazar', 'Yazar', 'Yaratıcı', 'Ece Aydın', 'eceaydinyazar', 'Romancı. Yeni kitabım “Rüzgârın Altı” raflarda.', 'kum', 'yuvarlak', 'cizgi',
    [['Yeni kitap', 'magaza'], ['İmza günleri', 'takvim'], ['Bülten', 'mail'], ['Instagram', 'instagram']]],
  ['oyun-yayincisi', 'Oyun yayıncısı', 'Teknoloji', 'PixelEfe', 'pixelefe', 'Strateji oyunları ve haftalık turnuvalar. Hafta içi 21.00 canlı.', 'neon', 'koseli', 'golge',
    [['Canlı yayın', 'youtube'], ['Discord sunucusu', 'link'], ['TikTok kesitler', 'tiktok'], ['Destek ol', 'magaza']]],

  // --- Eğitim
  ['ozel-ders', 'Özel ders öğretmeni', 'Eğitim', 'Matematik Öğretmeni Burak', 'matburak', 'LGS ve YKS matematik, birebir ve küçük grup.', 'okyanus', 'koseli', 'golge',
    [['Deneme dersi planla', 'takvim'], ['Konu anlatım videoları', 'youtube'], ['Ders ücretleri', 'belge'], ['WhatsApp', 'whatsapp']]],
  ['dil-ogretmeni', 'Dil öğretmeni', 'Eğitim', 'English with Duru', 'englishwithduru', 'Konuşma odaklı İngilizce, online birebir dersler.', 'lavanta', 'hap', 'yumusak',
    [['Seviye testi', 'belge'], ['Ders planla', 'takvim'], ['Günlük kelime', 'instagram'], ['YouTube', 'youtube']]],
  ['muzik-ogretmeni', 'Müzik öğretmeni', 'Eğitim', 'Gitar Atölyesi', 'gitaratolyesi', 'Klasik ve akustik gitar, her yaşa.', 'kum', 'yuvarlak', 'dolgu',
    [['Ders kaydı', 'takvim'], ['Öğrenci performansları', 'youtube'], ['Nota arşivi', 'belge'], ['Ara', 'telefon']]],
  ['surucu-kursu', 'Sürücü kursu', 'Eğitim', 'Yeşil Işık Sürücü Kursu', 'yesilisik', 'B sınıfı ehliyet, hafta sonu ve akşam grupları.', 'nane', 'koseli', 'dolgu',
    [['Kayıt formu', 'belge'], ['Sınav takvimi', 'takvim'], ['Ara', 'telefon'], ['Kurs konumu', 'konum']]],
  ['anaokulu', 'Anaokulu', 'Eğitim', 'Minik Adımlar Anaokulu', 'minikadimlar', 'Oyun temelli eğitim, 3 – 6 yaş.', 'seftali', 'yuvarlak', 'yumusak',
    [['Tanışma ziyareti', 'takvim'], ['Günlük program', 'belge'], ['Veli iletişim', 'whatsapp'], ['Okul konumu', 'konum']]],

  // --- Profesyonel hizmet
  ['avukat', 'Avukat', 'Profesyonel hizmet', 'Av. Selim Yurt', 'avselimyurt', 'İş hukuku ve sözleşmeler. Ön görüşme için randevu alın.', 'mermer', 'koseli', 'cizgi',
    [['Randevu talebi', 'takvim'], ['Makaleler', 'belge'], ['LinkedIn', 'linkedin'], ['Büro konumu', 'konum']]],
  ['mali-musavir', 'Mali müşavir', 'Profesyonel hizmet', 'Yıldız Mali Müşavirlik', 'yildizmm', 'Şahıs ve limited şirket muhasebesi, e-dönüşüm.', 'okyanus', 'koseli', 'dolgu',
    [['Teklif al', 'mail'], ['Beyanname takvimi', 'takvim'], ['Belge listesi', 'belge'], ['Ara', 'telefon']]],
  ['emlak', 'Emlak danışmanı', 'Profesyonel hizmet', 'Ece Yılmaz', 'eceyilmazemlak', 'Konut ve ticari portföy, ekspertiz desteği.', 'mermer', 'koseli', 'golge',
    [['Güncel portföy', 'web'], ['Evimi değerle', 'belge'], ['WhatsApp', 'whatsapp'], ['Ofis', 'konum']]],
  ['sigorta', 'Sigorta acentesi', 'Profesyonel hizmet', 'Güven Sigorta Aracılık', 'guvensigorta', 'Kasko, konut ve sağlık sigortası karşılaştırması.', 'okyanus', 'yuvarlak', 'yumusak',
    [['Teklif iste', 'whatsapp'], ['Hasar bildirimi', 'telefon'], ['Poliçe türleri', 'belge'], ['Ofis', 'konum']]],
  ['ik-danismani', 'İK danışmanı', 'Profesyonel hizmet', 'Kariyer Pusulası', 'kariyerpusulasi', 'CV, mülakat hazırlığı ve kariyer koçluğu.', 'lavanta', 'hap', 'cizgi',
    [['Ücretsiz CV kontrolü', 'belge'], ['Koçluk seansı', 'takvim'], ['LinkedIn', 'linkedin'], ['Bülten', 'mail']]],
  ['mimar', 'İç mimar', 'Profesyonel hizmet', 'Kare Mimarlık', 'karemimarlik', 'Konut ve ofis iç mekân tasarımı, uygulama dahil.', 'kum', 'koseli', 'cizgi',
    [['Projeler', 'kamera'], ['Keşif randevusu', 'takvim'], ['Instagram', 'instagram'], ['İletişim', 'mail']]],

  // --- Ev & usta
  ['tesisatci', 'Tesisatçı', 'Ev & usta', 'Hızlı Tesisat', 'hizlitesisat', 'Su kaçağı tespiti, kombi ve petek bakımı.', 'okyanus', 'koseli', 'golge',
    [['Hemen ara', 'telefon'], ['WhatsApp’tan fotoğraf gönder', 'whatsapp'], ['Hizmet bölgeleri', 'konum'], ['Fiyat bilgisi', 'belge']]],
  ['elektrikci', 'Elektrikçi', 'Ev & usta', 'Volt Elektrik', 'voltelektrik', 'Arıza, tesisat yenileme ve aydınlatma montajı.', 'limon', 'koseli', 'golge',
    [['Acil arıza hattı', 'telefon'], ['Keşif iste', 'whatsapp'], ['Yaptığımız işler', 'instagram'], ['Hizmet bölgeleri', 'konum']]],
  ['temizlik', 'Temizlik şirketi', 'Ev & usta', 'Pırıl Ev Temizlik', 'pirilev', 'Ev, ofis ve inşaat sonrası temizlik.', 'nane', 'hap', 'dolgu',
    [['Fiyat hesapla', 'belge'], ['Randevu al', 'takvim'], ['WhatsApp', 'whatsapp'], ['Hizmet bölgeleri', 'konum']]],
  ['nakliyat', 'Nakliyat', 'Ev & usta', 'Kolay Taşı Nakliyat', 'kolaytasi', 'Sigortalı evden eve taşımacılık ve depolama.', 'kiraz', 'koseli', 'dolgu',
    [['Ücretsiz ekspertiz', 'takvim'], ['Teklif al', 'whatsapp'], ['Taşınma kontrol listesi', 'belge'], ['Ara', 'telefon']]],
  ['peyzaj', 'Peyzaj & bahçe', 'Ev & usta', 'Yeşil Avlu Peyzaj', 'yesilavlu', 'Bahçe tasarımı, çim serimi ve periyodik bakım.', 'nane', 'yuvarlak', 'yumusak',
    [['Projeler', 'kamera'], ['Bakım paketleri', 'belge'], ['Keşif randevusu', 'takvim'], ['WhatsApp', 'whatsapp']]],
  ['oto-yikama', 'Oto yıkama', 'Ev & usta', 'Köpük Oto Kuaför', 'kopukoto', 'İç-dış detaylı temizlik, seramik kaplama.', 'okyanus', 'hap', 'cam',
    [['Randevu al', 'takvim'], ['Paketler', 'belge'], ['Önce / sonra', 'instagram'], ['Konum', 'konum']]],
  ['telefon-tamir', 'Telefon tamiri', 'Teknoloji', 'Tamir Noktası', 'tamirnoktasi', 'Ekran, batarya ve anakart onarımı, aynı gün teslim.', 'gece', 'koseli', 'golge',
    [['Fiyat sorgula', 'whatsapp'], ['Servis takibi', 'belge'], ['Dükkân', 'konum'], ['Ara', 'telefon']]],
  ['web-ajansi', 'Web ajansı', 'Teknoloji', 'Piksel Ajans', 'pikselajans', 'Web sitesi, e-ticaret ve dijital reklam yönetimi.', 'kiraz', 'koseli', 'golge',
    [['Projelerimiz', 'web'], ['Teklif al', 'mail'], ['LinkedIn', 'linkedin'], ['Instagram', 'instagram']]],

  // --- Perakende
  ['cicekci', 'Çiçekçi', 'Perakende', 'Lale Çiçek Evi', 'lalecicek', 'Aynı gün teslim buketler ve saksı bitkileri.', 'seftali', 'yuvarlak', 'dolgu',
    [['Online sipariş', 'magaza'], ['Günün buketi', 'instagram'], ['WhatsApp sipariş', 'whatsapp'], ['Mağaza', 'konum']]],
  ['butik-giyim', 'Butik giyim', 'Perakende', 'Mavi Askı Butik', 'maviaski', 'Haftalık yeni sezon, beden danışmanlığı.', 'lavanta', 'hap', 'cam',
    [['Yeni gelenler', 'magaza'], ['Instagram', 'instagram'], ['Beden tablosu', 'belge'], ['WhatsApp', 'whatsapp']]],
  ['kitapci', 'Kitapçı', 'Perakende', 'Sayfa Sahaf & Kitap', 'sayfasahaf', 'İkinci el ve nadir kitaplar, okuma kulübü.', 'kum', 'koseli', 'cizgi',
    [['Okuma kulübü takvimi', 'takvim'], ['Online raf', 'magaza'], ['Instagram', 'instagram'], ['Dükkân', 'konum']]],
  ['taki-tasarim', 'Takı tasarımcısı', 'Perakende', 'İnce Zincir Atölye', 'incezincir', 'El yapımı gümüş takılar, isim kolye.', 'mermer', 'hap', 'cizgi',
    [['Koleksiyon', 'magaza'], ['Kişiye özel sipariş', 'whatsapp'], ['Bakım önerileri', 'belge'], ['Instagram', 'instagram']]],
  ['bisiklet', 'Bisiklet dükkânı', 'Perakende', 'Pedal Atölye', 'pedalatolye', 'Satış, servis ve hafta sonu grup turları.', 'limon', 'hap', 'golge',
    [['Servis randevusu', 'takvim'], ['Bisikletler', 'magaza'], ['Grup turları', 'whatsapp'], ['Dükkân', 'konum']]],
  ['oto-galeri', 'Oto galeri', 'Perakende', 'Güneş Otomotiv', 'gunesoto', 'Ekspertizli ikinci el araçlar, takas imkânı.', 'gece', 'koseli', 'dolgu',
    [['Araç listesi', 'web'], ['Ekspertiz raporları', 'belge'], ['WhatsApp', 'whatsapp'], ['Galeri', 'konum']]],

  // --- Turizm & etkinlik
  ['butik-otel', 'Butik otel', 'Turizm & etkinlik', 'Taş Ev Butik Otel', 'tasevotel', 'Taş avlulu 8 oda, ev yapımı kahvaltı.', 'kum', 'yuvarlak', 'yumusak',
    [['Rezervasyon', 'takvim'], ['Odalar', 'kamera'], ['Kahvaltı menüsü', 'belge'], ['Yol tarifi', 'konum']]],
  ['tur-rehberi', 'Tur rehberi', 'Turizm & etkinlik', 'Rehber Kaan', 'rehberkaan', 'Tarihi yarımada yürüyüşleri, TR/EN.', 'okyanus', 'hap', 'cam',
    [['Tur takvimi', 'takvim'], ['Rezervasyon', 'whatsapp'], ['Rota haritaları', 'konum'], ['Yorumlar', 'link']]],
  ['kamp-alani', 'Kamp alanı', 'Turizm & etkinlik', 'Çam Gölgesi Kamp', 'camgolgesi', 'Çadır, karavan ve bungalov. Denize 200 m.', 'nane', 'yuvarlak', 'dolgu',
    [['Yer ayırt', 'takvim'], ['Fiyatlar', 'belge'], ['Kamp kuralları', 'belge'], ['Konum', 'konum']]],
  ['arac-kiralama', 'Araç kiralama', 'Turizm & etkinlik', 'Yol Arkadaşı Rent', 'yolarkadasi', 'Havalimanı teslim, günlük ve aylık kiralama.', 'kiraz', 'hap', 'dolgu',
    [['Araç seç', 'web'], ['WhatsApp rezervasyon', 'whatsapp'], ['Kiralama koşulları', 'belge'], ['Ofis', 'konum']]],
  ['dugun-organizasyon', 'Düğün organizasyonu', 'Turizm & etkinlik', 'Beyaz Masal Organizasyon', 'beyazmasal', 'Kır düğünü, nişan ve kına konsepti.', 'seftali', 'hap', 'yumusak',
    [['Konseptler', 'kamera'], ['Tarih sorgula', 'takvim'], ['Paketler', 'belge'], ['WhatsApp', 'whatsapp']]],
  ['cocuk-partisi', 'Çocuk partisi', 'Turizm & etkinlik', 'Balon Kafa Parti', 'balonkafa', 'Animatör, balon süsleme ve temalı doğum günleri.', 'neon', 'hap', 'golge',
    [['Tema seç', 'kamera'], ['Teklif al', 'whatsapp'], ['Etkinlik takvimi', 'takvim'], ['Instagram', 'instagram']]],

  // --- Müzik & uyku sesleri (koyu "gece" teması: gece dinlenen içerik)
  ['ninni-kanali', 'Ninni kanalı', 'Müzik & uyku sesleri', 'Mışıl Mışıl Ninniler', 'misilmisil', 'Bebekler için yumuşak ninniler ve kesintisiz uyku müzikleri. Her akşam yeni liste.', 'gece', 'hap', 'cam',
    [['Bu geceki ninni listesi', 'muzik'], ['10 saatlik uyku müziği', 'youtube'], ['Ninni sözleri', 'belge'], ['Uyku rutini rehberi', 'belge'], ['Instagram', 'instagram']]],
  ['beyaz-gurultu', 'Beyaz gürültü', 'Müzik & uyku sesleri', 'Fısıltı Beyaz Gürültü', 'fisiltisesleri', 'Beyaz, pembe ve kahverengi gürültü. Odaklanmak ve derin uyku için.', 'gece', 'koseli', 'cizgi',
    [['Spotify çalma listesi', 'muzik'], ['8 saat kahverengi gürültü', 'youtube'], ['Ses seçme rehberi', 'belge'], ['Uygulamayı indir', 'magaza']]],
  ['yagmur-sesleri', 'Doğa & yağmur sesleri', 'Müzik & uyku sesleri', 'Çatıda Yağmur', 'catidayagmur', 'Teneke çatıda yağmur, şömine çıtırtısı, gece orman sesleri. Kendi kayıtlarımız.', 'gece', 'yuvarlak', 'yumusak',
    [['Yağmur — 10 saat', 'youtube'], ['Şömine ve fırtına', 'youtube'], ['Kayıt yerlerimiz', 'konum'], ['Spotify', 'muzik'], ['Destek ol', 'magaza']]],
  ['lofi-radyo', 'Lo-fi radyo', 'Müzik & uyku sesleri', 'Gece Vardiyası FM', 'gecevardiyasifm', '7/24 lo-fi: ders çalışırken, kod yazarken, uykuya dalarken.', 'gece', 'hap', 'golge',
    [['Canlı yayını aç', 'youtube'], ['Haftalık çalma listesi', 'muzik'], ['Discord dinleyici odası', 'link'], ['Sanatçı başvurusu', 'mail']]],
  ['meditasyon', 'Meditasyon & nefes', 'Müzik & uyku sesleri', 'Sessiz Liman', 'sessizliman', 'Uyku öncesi rehberli meditasyon ve 4-7-8 nefes egzersizi.', 'gece', 'hap', 'cam',
    [['Uyku meditasyonu (20 dk)', 'muzik'], ['Nefes egzersizi videosu', 'youtube'], ['Canlı grup seansı', 'takvim'], ['Bülten', 'mail']]],
  ['piyano-besteci', 'Piyano bestecisi', 'Müzik & uyku sesleri', 'Ada Gece Piyano', 'adagecepiyano', 'Yavaş, sakin solo piyano besteleri. Yeni albüm “Ay Işığı Odası”.', 'gece', 'koseli', 'cizgi',
    [['Albümü dinle', 'muzik'], ['Canlı kayıt', 'youtube'], ['Nota satışı', 'magaza'], ['Konser takvimi', 'takvim']]],
  ['asmr', 'ASMR içerik üreticisi', 'Müzik & uyku sesleri', 'Usulca ASMR', 'usulcaasmr', 'Fısıltı, sayfa çevirme ve yağmur ASMR’ı. Her cuma yeni video.', 'gece', 'yuvarlak', 'yumusak',
    [['Yeni video', 'youtube'], ['TikTok kesitler', 'tiktok'], ['Özel istek gönder', 'mail'], ['Destek ol', 'magaza']]],
  ['uyku-hikayeleri', 'Uyku hikâyeleri podcast', 'Müzik & uyku sesleri', 'Masal Saati Podcast', 'masalsaati', 'Çocuklar ve büyükler için yatmadan önce sesli masallar.', 'gece', 'hap', 'golge',
    [['Son bölüm', 'muzik'], ['Masal arşivi', 'belge'], ['YouTube', 'youtube'], ['Masal öner', 'mail']]],

  // --- Topluluk
  ['dernek', 'Dernek / gönüllü', 'Topluluk', 'Patiler İçin Gönüllüler', 'patilericin', 'Sokak hayvanları için mama, tedavi ve sahiplendirme.', 'nane', 'yuvarlak', 'dolgu',
    [['Bağış yap', 'magaza'], ['Sahiplendirme ilanları', 'instagram'], ['Gönüllü ol', 'belge'], ['İletişim', 'mail']]],
  ['spor-kulubu', 'Amatör spor kulübü', 'Topluluk', 'Mahalle Gücü SK', 'mahallegucu', 'U10 – U16 futbol altyapısı, deneme antrenmanları.', 'kiraz', 'koseli', 'golge',
    [['Antrenman programı', 'takvim'], ['Kayıt formu', 'belge'], ['Maç özetleri', 'youtube'], ['Saha konumu', 'konum']]],
];

export const SEKTORLER = HAM.map(([slug, sektor, kategori, ad, kullanici, bio, tema, sekil, dugme, linkler, avatar]) => ({
  slug,
  sektor,
  kategori,
  avatarAdi: avatar || null,
  profil: {
    kullanici, ad, bio, tema, sekil, dugme, avatar: '',
    avatar3d: avatar ? yol(`/avatar/${avatar}-avatar.webp`) : '',
    arkaplan: yol(`/arka/${slug}.webp`),
    linkler: linkler.map(L),
  },
  once: avatar ? yol(`/avatar/${avatar}-once.webp`) : null,
}));

export const KATEGORILER = [...new Set(SEKTORLER.map((s) => s.kategori))];
