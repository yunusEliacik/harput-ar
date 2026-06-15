# SWOT Analizi: Harput AR Çocuklar İçin Tarih Gezgini
**Hazırlayan:** Yunus Eliaçık (215541022)  
**Ders:** Yazılım Mühendisliğinde Güncel Konular  
**Konu:** Harput Antik Şehri'ni Artırılmış Gerçeklik ile Çocuklar İçin Eğlenceli Hale Getirme ve Öğretme Projesi

Bu belge, Elazığ Harput antik kentini çocuklara sevdirmek ve öğretmek amacıyla geliştirilen mobil uyumlu Artırılmış Gerçeklik (WebAR) uygulamasının stratejik analizini içermektedir. Analiz, uygulamanın teknik ve pedagojik yönlerini ele alacak şekilde yapılandırılmıştır.

---

## 1. SWOT Matrisi

| GÜÇLÜ YÖNLER (Strengths) | ZAYIF YÖNLER (Weaknesses) |
| :--- | :--- |
| **S1.** **Sıfır Kurulum & WebAR Teknolojisi:** Uygulamanın çalışması için telefonlara APK veya IPA yüklemeye gerek yoktur. Sadece tarayıcı üzerinden kamerayla çalışır.<br>**S2.** **Çocuk Dostu Görsel Dil (Low-Poly):** Ağır 3D modeller yerine çocukların seveceği renkli, stilize low-poly geometrik çizimler kullanılmıştır.<br>**S3.** **Efsane ve Hikayeleştirme Entegrasyonu:** Süt Kalesi efsanesi gibi tarihi bilgilerin çocukların ilgisini çekecek etkileşimli oyunsu ögelerle (süt havuzu animasyonu vb.) sunulması.<br>**S4.** **Yüksek Performans (60 FPS):** Modellerin hafif olması sayesinde eski model mobil telefonlarda dahi donmadan, akıcı bir şekilde çalışabilmesi. | **W1.** **Işık ve Çevre Koşullarına Bağımlılık:** AR.js görüntü işleme algoritmasının, yetersiz ışık veya aşırı güneşli açık hava ortamlarında belirteci (marker) algılamada zorlanması.<br>**W2.** **Tarayıcı ve Kamera İzinleri:** Kullanıcıların ilk açılışta kamera izinlerini onaylamama eğilimleri veya tarayıcı kısıtlamaları.<br>**W3.** **İnternet Bağlantısı Gereksinimi:** Uygulamanın ve kütüphanelerin ilk yükleme aşamasında internet bağlantısına ihtiyaç duyması (Harput'un bazı tarihi mağaralarında internetin çekmemesi). |
| **FIRSATLAR (Opportunities)** | **TEHDİTLER (Threats)** |
| **O1.** **Eğitimde Dijitalleşme Trendi:** İlkokul ve ortaokul sosyal bilgiler derslerinde yerel tarih konularının bu tür interaktif araçlarla zenginleştirilmesi fırsatı.<br>**O2.** **Elazığ Turizm Potansiyeli:** Harput Kalesi, Ulu Cami ve Buzluk Mağarası gibi turizm noktalarında çocuklu ailelerin ve okul gezilerinin kullanımına sunulması.<br>**O3.** **PWA (Progressive Web App) Desteği:** İlerleyen aşamalarda uygulamanın telefona kısayol olarak eklenip tamamen çevrimdışı (offline) çalıştırılabilmesi imkanı. | **T1.** **Fiziksel Güvenlik Riskleri:** Çocukların ellerinde telefonla AR sahnesine odaklanmışken Harput'un engebeli arazilerinde, sur kenarlarında düşme veya çarpma riski.<br>**T2.** **Hızlı Teknoloji Tüketimi:** Çocukların basit AR etkileşimlerinden hızlıca sıkılarak daha karmaşık 3D oyunlara yönelmesi.<br>**T3.** **Ekran Süresi ve Sağlık:** Velilerin çocukların mobil ekran başında geçirdiği süreye karşı gösterdiği hassasiyet ve tepkiler. |

---

## 2. Stratejik Değerlendirme ve Eylemler

### Güçlü Yönler - Fırsatlar (SO) Stratejileri
* **S1, S3 -> O1, O2:** Web tabanlı olmanın verdiği hız avantajıyla, Harput müzesinde ve tarihi mekanların girişlerinde yer alacak panolara QR kodlar yerleştirilerek çocukların ve ailelerin anında uygulamaya erişmesi sağlanacaktır. Çocuklar her istasyonda (Kale, Cami, Mağara) farklı bir efsaneyi AR üzerinde deneyimleyerek öğrenecektir.
* **S2 -> O1:** Sosyal Bilgiler ders müfredatına uygun olarak çocukların sınıfta sırasının üzerinde Harput maketini canlandırabilmesi için öğretmenlere basılabilir A4 boyutunda Hiro Marker şablonları dağıtılacaktır.

### Güçlü Yönler - Tehditler (ST) Stratejileri
* **S1, S4 -> T1:** Çocukların fiziksel güvenliğini korumak amacıyla uygulama açılırken ekrana cam morfizmi stilinde büyük, çocuksu bir uyarı paneli çıkarılacaktır: **"Maceracı! Harika tarihi keşfetmeye hazır mısın? Ama unutma, yürürken kameraya değil önüne bakmalı ve yanındaki yetişkinin sözünü dinlemelisin!"**
* **S3 -> T2:** Sadece görsel model sunmakla kalınmayacak; "Eğri Minareyi Düzelt" veya "Süt Kalesine Süt Dök" gibi basit etkileşimli butonlarla çocukların ilgisinin sürekli taze kalması sağlanacaktır.

### Zayıf Yönler - Fırsatlar (WO) Stratejileri
* **W3 -> O3:** İnternet erişim problemlerini çözmek için projenin varlıkları (A-Frame ve AR.js kütüphaneleri dahil) yerel olarak önbelleğe alınacak (Service Worker altyapısı ile PWA entegrasyonu), böylece internetin çekmediği mağara içlerinde bile çocukların AR deneyimi kesintiye uğramayacaktır.
* **W2 -> O1:** Kamera izinlerinin sorunsuz verilebilmesi için giriş ekranında çocuklara sevimli bir kılavuz karakter eşliğinde kameranın neden açılması gerektiği adım adım, basit görsellerle anlatılacaktır.

### Zayıf Yönler - Tehditler (WT) Stratejileri
* **W1 -> T1:** Eğer çevre ışığı yetersizse ya da çocuk kamerayı marker'a tutmakta zorlanıyorsa, sistem otomatik olarak bir süre sonra **"Kamera Yerine Ekranda Keşfet!"** seçeneği sunacaktır. Bu seçeneğe tıklandığında kamera kapanacak ve çocuk 3D modelleri parmağıyla döndürerek doğrudan ekranda (3D Viewer modunda) inceleyebilecektir. Bu hem fiziksel güvenliği artıracak hem de marker algılama hatalarını tolere edecektir.
