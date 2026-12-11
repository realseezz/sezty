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

- **Sumo:** Odadaki oyuncular birlikte tura katılır.
- **Resim ve tahmin:** Ebe iki kelimeden birini seçer; diğerleri tahmin eder.
- **Herkes çiziyor:** Her oyuncu bir konu yazar, sonra diğer oyuncuların konularını çizer; çizimler galeride görünür.
- **Word Bomb:** Sırayla yalnızca ekrandaki QWERTY klavyeyle heceyi içeren kelimeler yazın. Geniş kelime havuzunda olmayan veya tekrarlanan kelime kabul edilmez; üç patlamada oyuncu elenir.

Lobide oyuncular hazır durumunu işaretler; host herkes hazır olduğunda oyunu başlatır. Oyun sırasında oda kodu ve oyuncu listesi görünür. Host, oyun ekranındaki menü düğmesiyle herkesi lobideki oyun seçimine döndürebilir; odadan çıkıp yeniden katılmak gerekmez. Host bağlantısı kesilirse aktif oyuncular arasından yenisi seçilir.

## Önemli notlar

- Dosyaları güncelledikten sonra çalışan sunucuyu `Ctrl+C` ile durdurup yeniden başlat. `server.js`, `index.html` dosyasını kendi klasöründen sunar.
- Oda ve oyun verileri bellekte tutulur; Termux/Node sunucusu kapanırsa aktif oyunlar silinir. Oyuncu istatistikleri `party-stats.json` dosyasına kaydedilir ve sunucu yeniden başlayınca korunur. Bu dosyayı silersen istatistikler sıfırlanır.
- Sumo alanı ve Word Bomb fitil süresi host tarafından lobide ayarlanabilir. Sumo alanı oyun ilerledikçe daralır.
- Bu sunucu yerel ağ kullanımı içindir; internete veya güvenilmeyen ağlara açmayın. Aynı Wi-Fi'deki kişiler oda kodlarını deneyebilir.
