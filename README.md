# Parti Odası

Parti Odası, aynı yerel ağdaki telefonlardan oynanan mini oyunlar uygulamasıdır. Android uygulaması yalnızca web sayfasını açar; oyun sunucusu Termux'ta Node.js ile çalışır. `server.js` ve `index.html` aynı klasörde bulunmalıdır.

## Termux'ta çalıştırma

1. Node.js yoksa kur: `pkg install nodejs`
2. `termux-setup-storage` komutunu bir kez çalıştırıp depolama izni ver.
3. Güncel `server.js` ve `index.html` dosyalarını telefonda `~/storage/shared/termuxsv/` klasörüne koy.
4. Termux'ta çalıştır:

```sh
mkdir -p ~/parti
cp -f ~/storage/shared/termuxsv/server.js ~/storage/shared/termuxsv/index.html ~/parti/
cd ~/parti
node server.js
```

Sunucunun yazdırdığı `192.168...:3000` adresini kullan. Telefon ve oyuncular aynı Wi-Fi ağında olmalı. Android uygulamasında bu adresi gir; arkadaşların da tarayıcıdan aynı adresi açsın. `localhost` yalnızca sunucuyu çalıştıran telefonda kullanılabilir. Sunucuyu `Ctrl+C` ile durdur.

## Oyunlar

- **Resim ve tahmin:** Ebe iki kelimeden birini seçer; diğerleri tahmin eder. Ebe kelimeyi üstte gizleyip gösterebilir.
- **Herkes çiziyor:** Her oyuncu bir konu gönderir, sonra diğer oyuncuların konularını çizer. Konu gönderildikten ve çizim kaydedildikten sonra değiştirilemez.
- **Word Bomb:** Sırayla yalnızca ekrandaki QWERTY klavyeyle heceyi içeren kelimeler yazın. Geniş kelime havuzunda olmayan veya tekrarlanan kelime kabul edilmez; üç patlamada oyuncu elenir.

Lobide oyuncular hazır durumunu işaretler; host herkes hazır olduğunda oyunu başlatır. Oyun sırasında kırmızı oda kodu ve oyuncu listesi görünür. Host kuruculuğu başka bir oyuncuya devredebilir veya oyun devam ederken herkesi oyun menüsüne gönderebilir. Host bağlantısı kesilirse aktif oyuncular arasından yenisi seçilir. İstatistikler oynanan oyuna göre gösterilir.

## Önemli notlar

- Dosyaları güncelledikten sonra çalışan sunucuyu `Ctrl+C` ile durdurup yeniden başlat. `server.js`, `index.html` dosyasını kendi klasöründen sunar.
- Oda ve oyun verileri bellekte tutulur; Termux/Node sunucusu kapanırsa aktif oyunlar silinir. Oyuncu istatistikleri `party-stats.json` dosyasına kaydedilir ve sunucu yeniden başlayınca korunur. Bu dosyayı silersen istatistikler sıfırlanır.
- Resim oyununda çizim rengi, geri alma/temizleme ve kova ile alan doldurma araçları bulunur. Tahminlerde Türkçe karakter kullanılmasa da cevap eşleşir.
- Word Bomb ve resim oyunlarının kelime havuzları için uygun lisanslı Türkçe sözlükler ve benzer oyunlardaki liste kaynakları incelendi. Lisansı/veri kökeni belirsiz korpuslar kopyalanmadı; havuz özgün, elle derlenmiş kelimelerle genişletildi.
- Bu sunucu yerel ağ kullanımı içindir; internete veya güvenilmeyen ağlara açmayın. Aynı Wi-Fi'deki kişiler oda kodlarını deneyebilir.
