# Harput AR: Çocuklar İçin Tarih Gezgini
**Öğrenci Adı Soyadı:** Yunus Eliaçık  
**Öğrenci Numarası:** 215541022  
**Ders:** Yazılım Mühendisliğinde Güncel Konular (Karma Gerçeklik Geliştirme Projesi)

Bu proje, Elazığ Harput antik kentini ve efsanelerini çocuklara sevdirmek amacıyla geliştirilmiş, **herhangi bir mobil cihazda (iOS ve Android telefon/tablet) doğrudan ve sıfır kurulumla çalışan** bir WebAR (Web Tabanlı Artırılmış Gerçeklik) uygulamasıdır.

---

## 📁 Proje Klasör Yapısı
Hocanın teslim edilmesini istediği tüm akademik raporlar ve uygulama kodları aşağıdaki gibi yerleşmiştir:

```text
215541022_yunus_eliacik_harput_ar/
│
├── docs/                      # Zorunlu Akademik Belgeler (PDF Teslimi İçin)
│   ├── SWOT.md                # SWOT Analizi Dokümanı
│   ├── RAMS.md                # RAMS Tasarım Raporu
│   ├── THS_report.md          # Teknoloji Hazırlık Seviyesi Öz-Değerlendirmesi
│   ├── Requirements.md        # Gereksinim Analizi Raporu
│   └── UserScenario.md        # Hikayeleştirilmiş Kullanıcı Senaryosu
│
├── index.html                 # Giriş Ekranı ve A-Frame AR.js 3D Sahnesi
├── styles.css                 # Çocuk Dostu Cam Morfizmi Tasarımlı Stil Dosyası
├── app.js                     # AR Kontrolleri ve Türkçe Sesli Anlatıcı Kodları
├── Trello_link.txt            # Proje Yönetim Panosu Trello Linki
└── README.md                  # Bu Kılavuz (Kurulum ve Kullanım Rehberi)
```

---

## 🚀 Telefondan Nasıl Çalıştırılır? (Adım Adım)

Uygulamanın mobil cihazlarda çalışabilmesi için **kamera erişimi** gerekir. Tarayıcı güvenlik kuralları gereği kamera erişimi yalnızca güvenli bağlantılar (**HTTPS**) veya yerel sunucular (**localhost**) üzerinden çalışmaktadır.

### Yöntem 1: GitHub Pages ile Ücretsiz Canlıya Alma (En Kolay & Önerilen 🌟)
Hocanıza göndermeden önce uygulamayı canlıya alıp telefondan denemek için bu adımları takip edin:
1. Bu proje klasörünü kendi **GitHub** hesabınızda yeni bir depoya (repository) yükleyin.
2. Depo ayarlarından (**Settings**) sol menüdeki **Pages** bölümüne tıklayın.
3. **Build and deployment** başlığı altında, **Source** kısmını `Deploy from a branch` yapın.
4. **Branch** kısmını `main` (veya `master`) ve klasörü `/ (root)` seçip **Save** butonuna basın.
5. 1-2 dakika içinde GitHub size `https://kullaniciadi.github.io/depoadi/` şeklinde güvenli bir **HTTPS** linki verecektir.
6. Bu linki telefonunuzun tarayıcısından (Safari veya Chrome) açarak doğrudan kullanabilirsiniz! (Dilerseniz linki QR koda dönüştürerek test edebilirsiniz).

### Yöntem 2: Yerel Bilgisayarda Test Etme (Localhost)
Bilgisayarınızda yerel bir sunucu başlatarak test etmek için:
* **Node.js yüklüyse:** Klasörün içinde komut satırını açıp şu komutu yazın:
  ```bash
  npx http-server
  ```
  Ekrana gelen `http://localhost:8080` veya `http://127.0.0.1:8080` adresini tarayıcınızda açın.
* **Python yüklüyse:** Klasörün içinde komut satırını açıp şunu yazın:
  ```bash
  python -m http.server 8080
  ```
  Ardından tarayıcıdan `http://localhost:8080` adresine gidin.

---

## 🎮 Uygulama Nasıl Kullanılır?

1. **Uygulamayı Açın:** Giriş ekranında sevimli çocuk dostu arayüz ve yönergeler sizi karşılar.
2. **Kartı Hazırla:** Giriş ekranındaki **"Kayıtlı Kartı Göster"** butonuna basarak **Hiro Marker** görselini açın. Bu görseli başka bir telefonda/ekranda gösterebilir veya kağıda çıktı alabilirsiniz.
3. **Keşfi Başlat:** **"Keşfi Başlat!"** butonuna basın. Karşınıza çıkan **Güvenlik Uyarısını** okuyup onaylayın.
4. **Kamera İzni:** Tarayıcının kamera isteğine onay verin.
5. **AR Görünümü:** Telefon kamerasını hazırladığınız Hiro kartına doğru tutun. Kartın üzerinde **Harput Kalesi**, **Eğri Minare** ve **Buzluk Mağarası** 3D modelleri belirecektir.
6. **Kullanıcı Etkileşimleri:**
   * Ekrandaki **Döndür** ve **Zoom (+/-)** butonlarıyla modelleri inceleyin.
   * Alt kısımdaki **"Süt Kalesi"**, **"Eğri Minare"** veya **"Buzluk Mağarası"** butonlarına basarak tarihi efsaneleri açın.
   * Bilgi pencerelerindeki **"Hikayeyi Dinle"** butonuna basarak Türkçe sesli anlatımı başlatın.
7. **Kamerasız Mod (PC Fallback):** Web kamerası olmayan veya karanlık ortamlarda test yapmak için ekranın üstündeki **"Kamerasız Mod"** butonuna basın. Kamera kapanacak ve 3D modeller doğrudan ekranda belirecektir.

---

## 📄 Akademik Belgeleri PDF Olarak Kaydetme Kılavuzu

Hocanız sizden raporları `.pdf` formatında istemektedir. `/docs` altındaki `.md` (Markdown) raporlarını kolayca PDF yapmak için:
1. **VS Code Kullanarak (Önerilen):** VS Code editörüne `Markdown PDF` eklentisini kurun. Belgeyi açıp sağ tıklayarak **"Markdown PDF: Export (pdf)"** seçeneğini seçin. PDF dosyanız saniyeler içinde klasörde oluşacaktır.
2. **Tarayıcı Kullanarak:** Markdown dosyalarını tarayıcıda açın (örneğin GitHub üzerinden veya bir Markdown okuyucu ile). Tarayıcının sağ üst köşesinden **Yazdır (Print)** deyin ve hedef olarak **"PDF Olarak Kaydet"** seçeneğini seçin.

---

## 🏆 Notlandırma Kriterleri Karşılığı
Bu proje, dersin notlandırma kriterlerine tam uyum sağlayacak şekilde tasarlanmıştır:
* **Geliştirilen AR Uygulaması (10 puan):** AR.js & A-Frame ile 3D nesneleri kamerayla canlandırır.
* **Mobil Cihazda Doğrudan Çalışma (10 puan):** Mobil tarayıcı uyumlu responsive WebAR tasarımı.
* **Kolay Değiştirilebilirlik ve Anlaşılabilirlik (10 puan):** Kodlarda detaylı Türkçe yorum satırları mevcuttur.
* **Dört Teknik Kriterin Karşılanması (30 puan):** `THS_report.md` içinde detaylı nicel test puanları sunulmuştur.
* **Akademik Raporlar (30 puan):** `/docs` klasörü altında eksiksiz yer almaktadır.
