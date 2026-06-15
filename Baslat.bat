@echo off
title Harput AR - Proje Baslatici
echo =====================================================================
echo          HARPUT AR: COCUKLAR ICIN TARIH GEZGINI PROJESI
echo                Ogrenci: Yunus Eliacik (215541022)
echo =====================================================================
echo.
echo [1/2] Aktif yerel IP adresi tespit ediliyor...

:: Aktif internet bağlantısı olan IP adresini bulur
set localip=localhost
for /f "tokens=4 delims= " %%i in ('route print ^| find " 0.0.0.0 "') do set localip=%%i

:: Boşlukları temizle
set localip=%localip: =%

echo Tespit edilen yerel IP: %localip%
echo.
echo [2/2] Yerel web sunucusu yukleniyor ve baslatiliyor...
echo.

:: Arka planda tarayıcıyı doğrudan bu IP adresiyle açar (Böylece QR Kod otomatik oluşur)
timeout /t 1 /nobreak >nul
start "" "http://%localip%:8080"

:: Node.js'in kurulu olup olmadığını kontrol et
where node >nul 2>nul
if %errorlevel% equ 0 (
    echo [Node.js Algilandi] npx ile sunucu baslatiliyor...
    call npx.cmd http-server -p 8080 -c-1 --cors
    goto end
)

:: Python'ın kurulu olup olmadığını kontrol et
where python >nul 2>nul
if %errorlevel% equ 0 (
    echo [Python Algilandi] Python yerel sunucusu baslatiliyor...
    python -m http.server 8080
    goto end
)

echo [HATA] Sisteminizde Node.js veya Python bulunamadi!
echo Lutfen README.md dosyasindaki ucretsiz GitHub Pages ile canliya alma adimlarini uygulayin.
echo.
pause

:end
