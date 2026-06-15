# RAMS Tasarım Raporu: Harput AR Çocuklar İçin Tarih Gezgini
**Hazırlayan:** Yunus Eliaçık (215541022)  
**Ders:** Yazılım Mühendisliğinde Güncel Konular  
**Konu:** Harput Antik Şehri'ni Artırılmış Gerçeklik ile Çocuklar İçin Eğlenceli Hale Getirme ve Öğretme Projesi

Bu rapor, "Harput AR" projesinin sistem mühendisliği ve yazılım kalitesi açısından kritik olan **RAMS** (Reliability - Güvenilirlik, Availability - Erişilebilirlik, Maintainability - Bakım Kolaylığı, Safety - Güvenlik/Emniyet) ilkelerine uygunluğunu detaylandırmak amacıyla hazırlanmıştır.

---

## 1. Reliability (Güvenilirlik)
Uygulamanın beklenmeyen durumlarda kararlı çalışması ve çökmelerin önlenmesi için aşağıdaki mimari kararlar alınmıştır:
* **Hafif Geometrik Varlıklar (Primitifler):** Harici büyük `.gltf` veya `.obj` model dosyaları yerine A-Frame'in yerleşik geometrik nesneleri (Box, Cylinder, Cone) kullanılmıştır. Bu yaklaşım, ağ bağlantı hataları veya dosya bozulmaları nedeniyle modellerin yüklenememesi (siyah ekran hatası) riskini sıfıra indirir.
* **Kamera ve Tarayıcı Hata Yönetimi (Error Handling):** Tarayıcının WebRTC kamera API'sinin hata durumları yakalanır. Kamera açılmadığında veya kullanıcı izin vermediğinde uygulama kilitlenmek yerine, kullanıcıya anlaşılır bir hata penceresi göstererek "Kamerasız 3D Mod" seçeneğine yönlendirir.
* **Tarayıcı Uyumluluk Koruması:** WebAR yapısı, A-Frame 1.3.0 ve AR.js'in kararlı sürümleriyle (CDN üzerinden) kilitlenmiştir. Dinamik kütüphane güncellemelerinin uygulamayı bozması engellenmiştir.

---

## 2. Availability (Erişilebilirlik)
Uygulamanın, hedef kitle olan çocukların ve velilerin sahip olduğu her türlü cihazda sorunsuz ve hızlı açılması hedeflenmiştir:
* **Sıfır Kurulum (Zero-Install):** Herhangi bir uygulama mağazasına (Google Play veya App Store) gitmeden, telefonların varsayılan tarayıcılarından (Chrome, Safari, Samsung Internet) doğrudan erişilebilir.
* **Düşük Dosya Boyutu ve Hızlı Yüklenme:** Toplam web varlıklarının (HTML, CSS, JS ve görseller) boyutu 1.5 MB'ın altındadır. Bu sayede 3G mobil internet bağlantılarında dahi uygulama 2 saniyenin altında yüklenerek yüksek erişilebilirlik sunar.
* **Responsive (Duyarlı) Arayüz Tasarımı:** Mobil dikey/yatay modlar, tabletler ve bilgisayar ekranları için tam CSS Grid ve Flexbox esnekliği kullanılmıştır.
* **Sunucu Altyapısı (GitHub Pages):** Kodlar GitHub Pages üzerinde barındırılarak %99.9 sunucu çalışma süresi (uptime) ve dünya genelinde hızlı CDN erişimi sağlanmıştır.

---

## 3. Maintainability (Bakım Kolaylığı)
Yazılımın gelecekte başka öğrenciler veya geliştiriciler tarafından kolayca anlaşılabilmesi ve geliştirilebilmesi için uygulanan prensipler:
* **Modüler Kod Yapısı:** HTML (arayüz), CSS (stil) ve JS (etkileşim) kodları tamamen birbirinden ayrılmış, tek bir dosyaya yığılmamıştır.
* **Türkçe ve Açıklayıcı Yorum Satırları:** `app.js` içerisindeki her fonksiyonun (örneğin buton tıklamaları, model döndürme, ses çalma simülasyonu) işlevi detaylı Türkçe yorum satırları ile belgelenmiştir.
* **CSS Değişkenleri (Variables):** Renkler, yazı boyutları ve cam morfizmi efektleri CSS'in en başında değişken (`--primary-color`, `--glass-bg` vb.) olarak tanımlanmıştır. Bu sayede uygulamanın tüm renk paleti tek bir satır değiştirilerek güncellenebilir.
* **Sürüm Kontrolü:** Proje adımları mantıksal commit'lerle GitHub üzerinden yönetilmektedir.

---

## 4. Safety (Emniyet ve Güvenlik)
Uygulama hem veri güvenliği (Security) hem de çocuk kullanıcının fiziksel güvenliği (Safety) açısından tasarlanmıştır:
* **Kişisel Verilerin Korunması:** Web kamerasından alınan görüntüler tamamen kullanıcının cihazında (yerel/istemci tarafında) işlenir. Hiçbir sunucuya veri, fotoğraf veya video aktarımı yapılmaz. Uygulama tamamen veritabanı dışı ve anonim çalışır.
* **Güvenli Bağlantı (HTTPS):** Uygulama yalnızca SSL sertifikalı güvenli bağlantılar (`https://`) üzerinden çalıştırılabilir. Bu, tarayıcının kamera izin şartıdır ve araya girme (Man-in-the-Middle) saldırılarını engeller.
* **Çocukların Fiziksel Güvenliği (Physical Safety):** AR deneyimi esnasında çocukların çevrelerindeki tehlikeleri (çukurlar, sur kenarları, taşlar) fark edememe riskine karşı:
  1. Giriş ekranında zorunlu onay gerektiren sevimli bir "Fiziksel Güvenlik ve Ebeveyn Uyarısı" gösterilir.
  2. Ekrandaki AR kontrol arayüzü, çocuğun sürekli yürümesini gerektirmeyecek şekilde sabit marker tabanlı tasarlanmıştır; çocuk yerinde durarak sadece elindeki belirteci (kartı) döndürerek Harput'u keşfedebilir.
