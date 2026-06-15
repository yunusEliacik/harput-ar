/**
 * Harput AR: Çocuklar İçin Tarih Gezgini
 * İstemci Tarafı Etkileşim Mantığı
 * 
 * Hazırlayan: Yunus Eliaçık (215541022)
 * Yazılım Mühendisliğinde Güncel Konular Dersi Projesi
 */

document.addEventListener("DOMContentLoaded", () => {
    // -------------------------------------------------------------
    // ARAYÜZ VE HUD ELEMANLARI
    // -------------------------------------------------------------
    const landingPage = document.getElementById("landing-page");
    const safetyModal = document.getElementById("safety-modal");
    const markerModal = document.getElementById("marker-modal");
    const hudOverlay = document.getElementById("hud-overlay");
    const infoModal = document.getElementById("info-modal");
    
    const btnStartAr = document.getElementById("btn-start-ar");
    const btnShowMarker = document.getElementById("btn-show-marker");
    const btnCloseMarker = document.getElementById("btn-close-marker");
    const btnAcceptSafety = document.getElementById("btn-accept-safety");
    const btnBackToLanding = document.getElementById("btn-back-to-landing");
    const btnToggleView = document.getElementById("btn-toggle-view");
    const btnCloseInfo = document.getElementById("btn-close-info");
    
    // AR 3D Sahne Kapsayıcısı
    const sceneContainer = document.getElementById("harput-scene-container");
    const harputMarker = document.getElementById("harput-marker");
    const markerLostWarning = document.getElementById("marker-lost-warning");

    // Efsane Kartı Detayları
    const infoBadge = document.getElementById("info-badge");
    const infoTitle = document.getElementById("info-title");
    const infoBody = document.getElementById("info-body");
    const btnPlayAudio = document.getElementById("btn-play-audio");
    const audioStatus = document.getElementById("audio-status");
    
    // Zoom & Döndürme Durum Değişkenleri
    let currentScale = 0.8;
    let currentRotationY = 0;
    let isOfflineMode = false;
    let isARModeActive = false; // AR Modunun aktif olup olmadığını izler

    // QR Kod Elemanları
    const qrCodeImg = document.getElementById("qr-code-img");
    const qrUrlText = document.getElementById("qr-url-text");

    // -------------------------------------------------------------
    // EFSANELER VE BİLGİ VERİLERİ (Çocuk Diline Uygun)
    // -------------------------------------------------------------
    const harputData = {
        castle: {
            badge: "Efsane Keşfi: Süt Kalesi",
            title: "🏰 Harput Kalesi (Süt Kalesi) Efsanesi",
            text: `Harput Kalesi'nin yapılışı M.Ö. Urartu Krallığı'na kadar uzanır. Bu kaleye halk arasında **"Süt Kalesi"** denir. Neden mi?<br><br>
                   Efsaneye göre, kalenin inşa edildiği dönemde bölgede çok büyük bir kuraklık ve su kıtlığı yaşanmış. Kalenin harcını karmak için su bulunamayınca, kaleyi yaptıran hükümdar emir vermiş:<br><br>
                   *"Harput ovasındaki tüm koyunlar, keçiler sağılsın! Harç su yerine süt ile karıştırılsın!"*<br><br>
                   Binlerce hayvanın sütü sağılmış, kireçle karıştırılarak kale harcı yapılmış. Hatta kalenin altındaki dehlizlerde hâlâ süt kokusu geldiğine inanılır! Bu sağlam harç sayesinde kale binlerce yıldır sapasağlam ayaktadır.`,
            audioText: "Harput kalesi milattan önce urartular tarafından yapılmıştır. İnşaat sırasında su bulunamadığı için harcı koyun sütüyle karıştırılmıştır. Bu yüzden ismi Süt Kalesidir."
        },
        minaret: {
            badge: "Mimari Keşfi: Eğri Minare",
            title: "🕌 Ulu Cami ve Eğri Minare Sırrı",
            text: `Harput Ulu Cami, Artuklu Hükümdarı Fahrettin Karaaslan tarafından 1157 yılında yapılmıştır. Caminin en meşhur özelliği **Eğri Minaresi**dir.<br><br>
                   Bu minare, İtalya'daki ünlü Pisa Kulesi'nden bile daha eğiktir! Minarenin neden eğik olduğuyla ilgili iki görüş vardır:<br><br>
                   1. **Bilimsel Açıklama:** Minarenin yapıldığı zemindeki toprak kayması ve çökmeler nedeniyle minare zamanla eğilmiştir. Ancak mimarlar öyle harika bir temel yapmışlardır ki, minare bu eğikliğe rağmen depremlerde asla yıkılmamaktadır.<br><br>
                   2. **Halk Efsanesi:** Minareyi yapan ustanın, minarenin eğildiğini söyleyenlere kızıp *"Bu minare eğik değil, ben onu kıbleye secde etsin diye böyle eğik yaptım!"* dediği söylenir.<br><br>
                   Bugün minare özel sensörlerle korunmakta ve çocukların sevgilisi olmaya devam etmektedir.`,
            audioText: "Harput ulu cami minaresi, italya'daki pisa kulesinden bile daha eğiktir. Zemin çökmesiyle eğilmesine rağmen sekiz yüz yıldır yıkılmadan ayakta durmaktadır."
        },
        cave: {
            badge: "Doğa Keşfi: Dondurucu Mağara",
            title: "❄️ Buzluk Mağarası Şifresi",
            text: `Harput'un en gizemli yerlerinden biri **Buzluk Mağarası**dır. Bu mağaranın içi adeta sihirli bir buzdolabı gibidir!<br><br>
                   Buranın şaşırtıcı sırrı şudur: **Yazın en sıcak günlerinde mağaranın içinde buzlar oluşur ve buz gibi soğuktur.** Kışın ise tam tersine mağaranın içi sıcaktır ve hiç buz olmaz!<br><br>
                   **Peki bu nasıl oluyor?**<br>
                   Mağaranın altındaki derin çatlaklardan yaz aylarında yukarıya doğru esen kuru rüzgarlar, mağara içindeki nemin hızla buharlaşmasını sağlar. Buharlaşan su, mağara içindeki havayı dondurur ve buz kristallerine dönüştürür. Eski zamanlarda Harput halkı, yazın sıcağında yiyeceklerini saklamak için burayı dev bir buzdolabı gibi kullanırlardı.`,
            audioText: "Buzluk mağarası yazın buz tutar, kışın ise sıcak olur. Mağaradaki rüzgar akımı nemi buharlaştırıp dondurarak doğal buz kristalleri oluşturur."
        }
    };

    // -------------------------------------------------------------
    // DİNAMİK QR KOD OLUŞTURMA (TELEFONDAN BAĞLANMA)
    // -------------------------------------------------------------
    const localIpBox = document.getElementById("local-ip-box");
    const ipInput = document.getElementById("ip-input");
    const btnUpdateIp = document.getElementById("btn-update-ip");

    let currentUrl = window.location.href;

    function updateQRCode(url) {
        if (qrCodeImg) {
            qrCodeImg.src = "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=" + encodeURIComponent(url);
        }
        if (qrUrlText) {
            qrUrlText.innerText = url.length > 30 ? url.substring(0, 27) + "..." : url;
        }
    }

    if (qrCodeImg && qrUrlText) {
        // Localhost kontrolü
        if (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1") {
            if (localIpBox) localIpBox.style.display = "block";
            qrUrlText.innerText = "Yerel IP Adresi Girin";
            updateQRCode(currentUrl);
        } else {
            updateQRCode(currentUrl);
        }
    }

    if (btnUpdateIp && ipInput) {
        btnUpdateIp.addEventListener("click", () => {
            const ipValue = ipInput.value.trim();
            if (ipValue) {
                let customUrl = ipValue;
                if (!customUrl.startsWith("http://") && !customUrl.startsWith("https://")) {
                    customUrl = "http://" + customUrl;
                }
                if (!customUrl.includes(":8080") && !customUrl.includes(":5500") && !customUrl.includes(".io")) {
                    customUrl = customUrl + ":8080";
                }
                updateQRCode(customUrl);
            }
        });
    }

    // -------------------------------------------------------------
    // GİRİŞ EKRANI VE MODALLERİN YÖNETİMİ
    // -------------------------------------------------------------
    
    // Hiro Belirteci Önizleme Modalı Aç/Kapa
    btnShowMarker.addEventListener("click", () => {
        markerModal.style.display = "flex";
    });
    
    btnCloseMarker.addEventListener("click", () => {
        markerModal.style.display = "none";
    });

    // Keşfi Başlat -> Önce Güvenlik Modalı
    btnStartAr.addEventListener("click", () => {
        safetyModal.style.display = "flex";
    });

    // Güvenlik Kabul -> AR Arayüze Geçiş ve Kamera Başlatma
    btnAcceptSafety.addEventListener("click", () => {
        safetyModal.style.display = "none";
        landingPage.style.display = "none";
        hudOverlay.style.display = "flex";
        isARModeActive = true; // AR modunu aktifleştir
        
        // Eğer belirteç görünür değilse uyarıyı göster
        if (!isOfflineMode && harputMarker && !harputMarker.object3D.visible) {
            markerLostWarning.style.display = "block";
        }

        // A-Frame sahnesini tetikle (bazen gizliyken render durur)
        const sceneEl = document.querySelector("a-scene");
        if (sceneEl) {
            sceneEl.play();
        }
    });

    // AR Modundan Çıkış -> Giriş Ekranına Dönüş
    btnBackToLanding.addEventListener("click", () => {
        hudOverlay.style.display = "none";
        landingPage.style.display = "flex";
        isARModeActive = false; // AR modunu deaktifleştir
        markerLostWarning.style.display = "none"; // Uyarıyı gizle
        
        // Performans için kamerasız moddan çıkılmışsa temizle
        if (isOfflineMode) {
            toggleOfflineMode(false);
        }
    });

    // -------------------------------------------------------------
    // KAMERASIZ 3D MODU YÖNETİMİ (FALLBACK MODE)
    // -------------------------------------------------------------
    btnToggleView.addEventListener("click", () => {
        toggleOfflineMode(!isOfflineMode);
    });

    function toggleOfflineMode(enable) {
        isOfflineMode = enable;
        const bodyEl = document.body;
        const videoFeed = document.querySelector("video");
        const sceneEl = document.querySelector("a-scene");

        if (isOfflineMode) {
            btnToggleView.innerText = "📷 Kamera Modu";
            btnToggleView.style.background = "var(--success-green)";
            
            // Kamera video akışını gizle
            if (videoFeed) videoFeed.style.display = "none";
            
            // Arka planı koyu uzay teması yap
            bodyEl.style.background = "radial-gradient(circle at center, #1b203e 0%, #080911 100%)";
            if (sceneEl) {
                sceneEl.setAttribute("background", "color: #080911");
            }

            // A-Frame marker'ı belirteç aramadan doğrudan görünür yap
            // AR.js ortamında marker'ı zorla aktif etmek için simülasyon uyguluyoruz
            if (harputMarker) {
                harputMarker.setAttribute("visible", "true");
                // Modellerin rahat görülebilmesi için sahneyi kameranın karşısına taşıyoruz
                sceneContainer.setAttribute("position", "0 -0.5 -2");
                sceneContainer.setAttribute("rotation", "20 45 0");
            }
            markerLostWarning.style.display = "none";
        } else {
            btnToggleView.innerText = "🖥 Kamerasız Mod";
            btnToggleView.style.background = "rgba(15, 17, 28, 0.75)";
            
            // Kamerayı geri aç
            if (videoFeed) videoFeed.style.display = "block";
            bodyEl.style.background = "none";
            if (sceneEl) {
                sceneEl.removeAttribute("background");
            }
            
            // Konumları AR.js marker üzerine sıfırla
            if (harputMarker) {
                sceneContainer.setAttribute("position", "0 0 0");
                sceneContainer.setAttribute("rotation", `${currentRotationY} 0 0`);
            }
        }
    }

    // -------------------------------------------------------------
    // AR BELİRTEÇ İZLEME (MARKER TRACKING) OLAYLARI
    // -------------------------------------------------------------
    if (harputMarker) {
        harputMarker.addEventListener("markerFound", () => {
            if (!isOfflineMode && isARModeActive) {
                markerLostWarning.style.display = "none";
            }
        });

        harputMarker.addEventListener("markerLost", () => {
            if (!isOfflineMode && isARModeActive) {
                markerLostWarning.style.display = "block";
            }
        });
    }

    // A-Frame yüklenme kontrolü (Toast ilk başta gizlenir)
    document.querySelector("a-scene").addEventListener("loaded", () => {
        if (!isOfflineMode && isARModeActive && harputMarker && !harputMarker.object3D.visible) {
            markerLostWarning.style.display = "block";
        }
    });

    // -------------------------------------------------------------
    // 3D MODEL KONTROLLERİ (ZOOM & SOLA/SAĞA DÖNDÜRME)
    // -------------------------------------------------------------
    
    // Zoom In (Yakınlaştır)
    document.getElementById("btn-zoom-in").addEventListener("click", () => {
        if (currentScale < 2.0) {
            currentScale += 0.1;
            sceneContainer.setAttribute("scale", `${currentScale} ${currentScale} ${currentScale}`);
        }
    });

    // Zoom Out (Uzaklaştır)
    document.getElementById("btn-zoom-out").addEventListener("click", () => {
        if (currentScale > 0.3) {
            currentScale -= 0.1;
            sceneContainer.setAttribute("scale", `${currentScale} ${currentScale} ${currentScale}`);
        }
    });

    // Sola Döndür
    document.getElementById("btn-rotate-left").addEventListener("click", () => {
        currentRotationY -= 15;
        sceneContainer.setAttribute("rotation", `0 ${currentRotationY} 0`);
    });

    // Sağa Döndür
    document.getElementById("btn-rotate-right").addEventListener("click", () => {
        currentRotationY += 15;
        sceneContainer.setAttribute("rotation", `0 ${currentRotationY} 0`);
    });

    // -------------------------------------------------------------
    // İSTASYON DETAY VE BİLGİ PENCERELERİ (EFSANE AÇILIŞI)
    // -------------------------------------------------------------
    
    // Süt Kalesi
    document.getElementById("btn-explore-castle").addEventListener("click", () => showInfo("castle"));
    // Eğri Minare
    document.getElementById("btn-explore-minaret").addEventListener("click", () => showInfo("minaret"));
    // Buzluk Mağarası
    document.getElementById("btn-explore-cave").addEventListener("click", () => showInfo("cave"));

    function showInfo(key) {
        const data = harputData[key];
        if (!data) return;

        infoBadge.innerText = data.badge;
        infoTitle.innerText = data.title;
        infoBody.innerHTML = data.text;
        
        // Ses okuma durumunu sıfırla
        window.speechSynthesis.cancel();
        btnPlayAudio.innerText = "🔊 Hikayeyi Dinle";
        audioStatus.innerText = "Anlatıcı Hazır";
        
        // Ses dinleme butonunu efsaneye göre bağla
        btnPlayAudio.onclick = () => playLegendSpeech(data.audioText);

        infoModal.style.display = "flex";
    }

    btnCloseInfo.addEventListener("click", () => {
        infoModal.style.display = "none";
        window.speechSynthesis.cancel(); // Kapatıldığında sesi sustur
    });

    // -------------------------------------------------------------
    // EĞLENCELİ SESLİ ANLATICI (TEXT-TO-SPEECH SİMÜLASYONU)
    // -------------------------------------------------------------
    function playLegendSpeech(text) {
        if ('speechSynthesis' in window) {
            // Eğer zaten konuşuyorsa sustur ve butonu sıfırla
            if (window.speechSynthesis.speaking) {
                window.speechSynthesis.cancel();
                btnPlayAudio.innerText = "🔊 Hikayeyi Dinle";
                audioStatus.innerText = "Anlatıcı Durduruldu";
                return;
            }

            audioStatus.innerText = "Konuşuyor...";
            btnPlayAudio.innerText = "⏹ Anlatımı Durdur";

            const utterance = new SpeechSynthesisUtterance(text);
            utterance.lang = "tr-TR"; // Türkçe seslendirme ayarı
            utterance.rate = 0.95; // Çocukların anlaması için hafif yavaş hız
            utterance.pitch = 1.1; // Çocuksu tonlamaya yakın parlak perde

            utterance.onend = () => {
                btnPlayAudio.innerText = "🔊 Hikayeyi Dinle";
                audioStatus.innerText = "Anlatım Tamamlandı";
            };

            utterance.onerror = (e) => {
                console.error("Konuşma sentezi hatası:", e);
                audioStatus.innerText = "Ses motoru hatası";
                btnPlayAudio.innerText = "🔊 Hikayeyi Dinle";
            };

            window.speechSynthesis.speak(utterance);
        } else {
            audioStatus.innerText = "Tarayıcınız ses okumayı desteklemiyor";
            btnPlayAudio.style.display = "none";
        }
    }
});
