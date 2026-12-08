/* =====================================================================
   NORA STUDIOS – SİTE VERİLERİ
   ---------------------------------------------------------------------
   Siteye yeni proje eklemek için sadece bu dosyayı düzenlemen yeterli.
   PROJECTS listesine yeni bir { ... } bloğu ekle; ana sayfadaki
   "Son Eklenenler", projeler sayfası ve detay sayfası kendiliğinden
   güncellenir. En yeni tarihli proje en başta görünür.

   Alanlar:
     id          : Benzersiz kısa ad (boşluksuz, küçük harf). Adreste görünür.
     type        : "oyun" ya da "uygulama"
     title       : Projenin adı
     tagline     : Kartlarda görünen tek cümlelik tanıtım
     genre       : Tür (Aksiyon, Bulmaca, Okuma...)
     status      : "yakinda" | "yayinda" | "gelistiriliyor"
     date        : Siteye eklenme tarihi "YYYY-AA-GG"
     platform    : Örn. "Android"
     colors      : Görsel yokken kapakta kullanılacak iki renk
     cover       : Kapak görseli yolu, örn. "assets/projeler/oyun-1/kapak.jpg"
     coverPosition: (isteğe bağlı) Görsel kırpılırken hangi taraf görünsün,
                   örn. "left center" (sol), "center top" (üst)
     description : Detaylı açıklama (paragraflar arasına boş satır koy)
     story       : Konu / hikaye (oyunlar için)
     features    : Özellik listesi
     screenshots : Ekran görüntüsü yolları listesi
     video       : { youtube: "VIDEO_ID" }  ya da  { file: "assets/.../video.mp4" }
     playStore   : Play Store linki (yayına girince doldur)
     updates     : [{ date: "YYYY-AA-GG", version: "1.0", notes: "..." }]
   ===================================================================== */

window.SITE = {
  name: "NORA STUDIOS",
  slogan: "Oyunlar ve mobil uygulamalar, tutkuyla geliştiriliyor.",
  // Destek ve şikayetlerin geleceği e-posta adresi
  email: "norauygulamalar@gmail.com",
  // Doldurduğun hesaplar sitenin altında otomatik görünür
  social: {
    instagram: "",
    youtube: "",
    x: "",
    tiktok: "",
    playStore: "",
  },
};

window.PROJECTS = [
  {
    id: "sprited-away",
    type: "oyun",
    title: "Sprited Away",
    tagline: "Işığını kaybetme. Onu bul. Birlikte çık.",
    genre: "Platform · Hikâye",
    status: "yakinda",
    date: "2026-12-04",
    platform: "Android",
    colors: ["#7f1d1d", "#0b0b0f"],
    cover: "assets/projeler/sprited-away/kapak.webp",
    description:
      "Karanlık, gerilimli ve hikâye odaklı bir platform oyunu.\n\nRuhları bedenlerinden koparılan Lyra ve Kairo artık yalnızca birer ışık. Saldıramazlar, tek bir darbe onları dağıtabilir. Ama gardiyanların ve canavarların bedenlerine sızıp onları kontrol edebilirler.\n\nIşığını kaybetme. Onu bul. Birlikte çık.",
    story:
      "Lyra ve Kairo, gönüllü olarak bir araştırma enstitüsüne girer. Basit bir tarama olacağı söylenir. Ama kapılar kapandığında enstitünün karanlık yüzüyle tanışırlar: Doktor Veyl'in yasaklı makinesi ruhlarını bedenlerinden koparır ve ikisini yeraltı tesisinin farklı katlarına savurur.\n\nArtık ikisi de yalnızca birer ışık. Birbirlerini bulmak ve bedenlerine kavuşmak için kat kat yukarı tırmanmak, düşmanlarının bedenleriyle çıkışa ulaşmak zorundalar.\n\nPeki Doktor Veyl bütün bunları neden yaptı? Ve Baş Muhafız'ın zırhının içinde kim var?",
    features: [
      "Düşmanların bedenlerine sız ve onları kontrol et",
      "İki karakter: Lyra ve Kairo",
      "Kat kat yukarı tırmanılan yeraltı tesisi",
      "Tek darbenin her şeyi bitirebildiği gerilimli oynanış",
      "Sırlarla dolu, hikâye odaklı bir macera",
    ],
    screenshots: [
      "assets/projeler/sprited-away/ekran-1.webp",
      "assets/projeler/sprited-away/ekran-2.webp",
      "assets/projeler/sprited-away/ekran-3.webp",
      "assets/projeler/sprited-away/ekran-4.webp",
    ],
    video: null,
    playStore: "",
    updates: [{ date: "2026-12-04", version: "Duyuru", notes: "Oyun siteye eklendi. Çok yakında Google Play'de!" }],
  },
  {
    id: "oxdart",
    type: "oyun",
    title: "OXDART",
    tagline: "Deprem gecesi. 13. kat. Elinde sadece telefonun var.",
    genre: "Hayatta Kalma",
    status: "yakinda",
    date: "2026-12-04",
    platform: "Android",
    colors: ["#1e293b", "#0b0d14"],
    cover: "assets/projeler/oxdart/kapak.png",
    coverPosition: "left center",
    description:
      "Deprem gecesi, yıkılmış bir şehirde geçen gerilimli bir hayatta kalma oyunu. Saat 03:15 ve kurtarma helikopteri 06:00'da çatıda olacak.\n\nYanında kimse yok. Tek çaren elindeki telefon ve hattın öbür ucundaki en yakın arkadaşın.",
    story:
      "Karşında yıkılmış bir şehir.\n\nSaat 03:15. Kurtarma helikopteri 06:00'da çatıya gelecek.\n\nÜç kat yukarıdasın ama merdivenler, kapılar, karanlık seni bekliyor.\n\nYanında kimse yok. Tek çaren elindeki telefon. Ve hattın öbür ucundaki en yakın arkadaşın.",
    features: [
      "Zamana karşı yarış: 03:15'ten 06:00'ya kadar çatıya ulaş",
      "Tek aracın telefonun",
      "Hattın öbür ucundaki en yakın arkadaşınla birlikte yolunu bul",
      "Merdivenler, kapılar ve karanlıkla dolu yıkık bir bina",
    ],
    screenshots: [
      "assets/projeler/oxdart/ekran-1.webp",
      "assets/projeler/oxdart/ekran-2.webp",
      "assets/projeler/oxdart/ekran-3.webp",
    ],
    video: null,
    playStore: "",
    updates: [{ date: "2026-12-04", version: "Duyuru", notes: "Oyun siteye eklendi. Çok yakında Google Play'de!" }],
  },
  {
    id: "nora",
    type: "uygulama",
    title: "Nora",
    tagline: "Kitapların, gece mavisinde.",
    genre: "Kitap Okuma",
    status: "yakinda",
    date: "2026-12-04",
    platform: "Android",
    colors: ["#1e3a8a", "#0b1430"],
    cover: "assets/projeler/nora/kapak.png",
    coverPosition: "left center",
    description:
      "PDF ve EPUB kitaplarını göz yormadan oku, not al, sesli dinle.\n\nTelefonundaki PDF ve EPUB kitaplarını tek dokunuşla ekle, kendi kütüphaneni oluştur.\n\nKaldığın yerden devam etmek hiç bu kadar keyifli olmamıştı.",
    story: "",
    features: [
      "✨ Gece Mavisi, Sepya ve AMOLED Siyah gibi göz dostu temalar",
      "✍️ Vurgula, not al, yer imi ekle",
      "🔊 Kitabını sesli dinle, uyku zamanlayıcısıyla rahatla",
      "📈 Günlük okuma hedefi ve serini takip et",
      "🔒 Hesap gerekmez; kitapların ve notların yalnızca senin cihazında",
    ],
    screenshots: [
      "assets/projeler/nora/ekran-1.webp",
      "assets/projeler/nora/ekran-2.webp",
      "assets/projeler/nora/ekran-3.webp",
      "assets/projeler/nora/ekran-4.webp",
    ],
    video: null,
    playStore: "",
    updates: [{ date: "2026-12-04", version: "Duyuru", notes: "Uygulama siteye eklendi. Çok yakında Google Play'de!" }],
  },
];
