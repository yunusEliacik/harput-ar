# Gereksinim Analizi Raporu: Harput AR Çocuklar İçin Tarih Gezgini
**Hazırlayan:** Yunus Eliaçık (215541022)  
**Ders:** Yazılım Mühendisliğinde Güncel Konular  
**Konu:** Harput Antik Şehri'ni Artırılmış Gerçeklik ile Çocuklar İçin Eğlenceli Hale Getirme ve Öğretme Projesi

Bu belge, "Harput AR" mobil uygulamasının geliştirilmesinde temel alınan fonksiyonel (işlevsel) ve fonksiyonel olmayan (işlevsel olmayan) gereksinimleri tanımlar.

---

## 1. Fonksiyonel Gereksinimler (Functional Requirements - FR)

Fonksiyonel gereksinimler, sistemin kullanıcıya sunduğu doğrudan işlevleri ve davranışları kapsar.

### FR1: Karşılama ve Giriş Ekranı (Landing Page)
* **FR1.1:** Uygulama açıldığında kullanıcıyı karşılayan, modern bir karanlık tema arayüzü gösterilmelidir.
* **FR1.2:** Giriş ekranında çocukların ve velilerin anlayacağı dilde adım adım AR kullanım kılavuzu yer almalıdır.
* **FR1.3:** Ekranda taratılması gereken "Hiro Belirteci (Marker)" resmi net bir şekilde gösterilmeli ve çıktı alınabilmesi için yönlendirme sunulmalıdır.
* **FR1.4:** "Keşfe Başla" butonu ile AR kamera moduna geçiş sağlanmalıdır.

### FR2: Artırılmış Gerçeklik (AR) Sahnesi ve İşleme
* **FR2.1:** Sistem, mobil cihazın arka kamerasına erişim talep etmelidir.
* **FR2.2:** Kamera görüntüsü gerçek zamanlı olarak ekrana yansıtılmalı ve görüntü işleme kütüphanesi (AR.js) arka planda çalışmalıdır.
* **FR2.3:** Kamera kadrajına standart "Hiro Belirteci" girdiğinde, sistem belirteci algılamalı ve üzerine Harput 3D haritasını render etmelidir.

### FR3: 3D Harput Yapıları ve Animasyonlar
* **FR3.1:** 3D uzayda Harput Kalesi, Ulu Cami (Eğri Minare) ve Buzluk Mağarası modelleri konumlandırılmalıdır.
* **FR3.2:** Harput Kalesi modelinin yanında efsaneyi simgeleyen dönen bir "Süt Havuzu" animasyonu yer almalıdır.
* **FR3.3:** Ulu Cami minaresi gerçek açısına uygun olarak (eğik şekilde) modellenmelidir.
* **FR3.4:** Buzluk Mağarası, şeffaf mavi kristal buz dikitleri ile temsil edilmelidir.

### FR4: Çocuk-Sistem Etkileşimi (UI/HUD)
* **FR4.1:** Kamera ekranının üzerinde (HUD katmanında) çocuk dostu cam morfizmi stilinde butonlar yer almalıdır.
* **FR4.2:** Kullanıcı "Kaledeki Sır" butonuna bastığında, Harput Kalesi'nin süt harcı efsanesini anlatan sesli/metinsel bilgi kartı açılmalıdır.
* **FR4.3:** "Neden Eğri?" butonuna basıldığında minarenin eğikliği ve tarihi hakkında eğitici bilgi kartı gösterilmelidir.
* **FR4.4:** "Dondurucu Mağara" butonu Buzluk Mağarası'nın jeolojik yapısı hakkında bilgi sunmalıdır.
* **FR4.5:** Modellerin ölçeğini büyütüp küçültmeye (Zoom In/Out) veya kendi etrafında döndürmeye yarayan AR kontrol butonları bulunmalıdır.

---

## 2. Fonksiyonel Olmayan Gereksinimler (Non-Functional Requirements - NFR)

Fonksiyonel olmayan gereksinimler, sistemin performans, kullanılabilirlik, güvenilirlik ve güvenlik gibi kalite niteliklerini tanımlar.

### NFR1: Performans ve Optimizasyon
* **NFR1.1 (Hız):** Uygulama ilk açılışta hücresel veri altında en geç 3 saniye içinde yüklenmelidir.
* **NFR1.2 (FPS):** Mobil cihazlarda AR render hızı akıcılığın korunması için **en az 45 FPS** (hedef 60 FPS) olmalıdır.
* **NFR1.3 (Pil ve Bellek):** Uygulama mobil cihazın işlemcisini aşırı yormamalı, RAM kullanımı 50 MB sınırını aşmamalıdır.

### NFR2: Kullanılabilirlik (Usability)
* **NFR2.1 (Çocuk Dostu Tasarım):** Buton boyutları çocukların dokunma ergonomisine uygun olarak en az **48px x 48px** boyutunda olmalıdır.
* **NFR2.2 (Tipografi):** Yazı boyutları mobil ekranlarda okunabilir düzeyde (en az 14px) ve yuvarlak hatlı, yumuşak font ailesinden seçilmelidir.
* **NFR2.3 (Renk Kontrastı):** Metin ve arka plan renkleri açık havada güneş ışığı altında bile okunabilecek yüksek kontrast oranına sahip olmalıdır.

### NFR3: Güvenlik ve Gizlilik (Security & Privacy)
* **NFR3.1 (Veri Gizliliği):** Kamera görüntüsü veya herhangi bir kullanıcı verisi sunucuya gönderilmemeli, tamamen yerel bellek üzerinden işlenmelidir.
* **NFR3.2 (HTTPS Zorunluluğu):** Uygulama, kamera izinlerinin tarayıcı tarafından engellenmemesi için sadece güvenli HTTPS protokolü üzerinden çalışmalıdır.

### NFR4: Taşınabilirlik ve Uyumluluk (Portability)
* **NFR4.1 (Çapraz Platform):** Uygulama hem iOS (Safari) hem de Android (Chrome, Firefox, Opera) tarayıcılarında aynı işlevsellikle çalışmalıdır.
* **NFR4.2 (Sürüm Desteği):** Son 5 yıl içinde çıkmış tüm mobil tarayıcı sürümleriyle geriye dönük uyumlu olmalıdır.
