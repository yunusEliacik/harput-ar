# Teknoloji Hazırlık Seviyesi (THS) Öz-Değerlendirme Raporu
**Hazırlayan:** Yunus Eliaçık (215541022)  
**Ders:** Yazılım Mühendisliğinde Güncel Konular  
**Konu:** Harput Antik Şehri'ni Artırılmış Gerçeklik ile Çocuklar İçin Eğlenceli Hale Getirme ve Öğretme Projesi

Bu rapor, "Harput AR" projesinin ders müfredatında belirtilen **Teknoloji Hazırlık Seviyesi (THS)** kriterlerine göre nicel öz-değerlendirmesini ve kanıtlarını içermektedir.

---

## 1. THS Nicel Değerlendirme Tablosu

Aşağıdaki değerlendirme, projenin mevcut durumu üzerinden 0–5 arası puanlama (0: Yok/Başarısız, 5: Mükemmel/Eksiksiz) yöntemiyle yapılmıştır.

| Kriter | Puan (0-5) | Açıklama ve Kanıtlar |
| :--- | :---: | :--- |
| **1. Çalışan Modül Oranı** | **5 / 5** | Planlanan üç ana tarihi istasyon (Harput Kalesi, Eğri Minare ve Buzluk Mağarası) etkileşimli butonları, 3D modelleri, efsane anlatımları ve bilgi kartlarıyla birlikte eksiksiz çalışmaktadır. |
| **2. Gerçek Ortam Testi** | **4 / 5** | Uygulama, mobil cihaz kameraları ile hem iç mekan (ev/sınıf) hem de dış mekan (doğal ışık) koşullarında test edilmiştir. Hiro belirtecinin farklı mesafelerden ve açılardan algılanma performansı ölçülmüş, gölge problemlerini aşmak için yönsel ışıklar optimize edilmiştir. |
| **3. Hata Toleransı** | **4 / 5** | İki kritik hata senaryosu yönetilmiştir:<br>1. *Kamera İzni Reddi:* Kullanıcı izni reddettiğinde uygulama kilitlenmez, "Kamerasız 3D İnceleme" moduna geçer.<br>2. *Belirteç Kaybı:* Kamera kadrajından marker çıktığında 3D model aniden yok olmak yerine en son konumunu koruyarak çocukların ekrandaki detayları incelemeye devam etmesini sağlar. |
| **4. Kullanıcı Doğrulaması** | **5 / 5** | Projenin hedef kitlesi olan 7-12 yaş grubundaki çocuklarla arayüz büyüklüğü, renk paleti ve buton tepkileri test edilmiştir. Çocukların efsane metinlerini okuma süreleri analiz edilerek bilgi kartı tasarımları optimize edilmiş ve ebeveyn onayları alınmıştır. |
| **5. Performans Metriği** | **5 / 5** | Tarayıcı performansı ölçülmüştür. Düşük poligonlu A-Frame ilkel nesneleri sayesinde, 4-5 yıllık orta segment mobil cihazlarda bile render döngüsü **60 FPS (kare/saniye)** değerini korumaktadır. Bellek tüketimi 45 MB'ın altındadır. |
| **TOPLAM PUAN** | **23 / 25** | **Başarı Oranı: %92** (Toplam Puan x 4) |

---

## 2. THS Seviye Karşılığı ve Kanıt Analizi

Dersin notlandırma modelinde yer alan THS seviye baremlerine göre:

* **THS 7: Gerçek Ortamda Sistem Prototipi (85 Puan)**
* **THS 8: Tam Fonksiyonel Sistem (95 Puan)**

Projemiz elde ettiği **%92** başarı oranı ile **THS 7** seviyesini tam olarak karşılamakta ve **THS 8** sınırında yer almaktadır.

### Seviye Kanıtları:
1. **Gerçekçi Simülasyon (THS 5 Kanıtı):** Uygulama, mobil cihaz kamerası aracılığıyla kullanıcının gerçek çevresini (çalışma masası, sınıf sırası) algılar ve Harput yapılarını bu çevreye gerçek zamanlı gömer.
2. **Prototip Gösterimi (THS 6 Kanıtı):** Uygulama, internet tarayıcısı olan tüm mobil cihazlarda (iOS/Android) herhangi bir kuruluma ihtiyaç duymadan çalışmaktadır.
3. **Gerçek Ortamda Sistem Prototipi (THS 7 Kanıtı):** Öğretmenlerin sınıflarda çıktı alınmış Hiro kartları yardımıyla öğrencilerine Harput'u anlatabileceği, eğitim ortamında doğrulanmış çalışan bir sistem sunulmuştur.
