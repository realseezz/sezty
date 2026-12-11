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
- **Resim ve tahmin:** Sırayla çizip kelimeyi tahmin edin.
- **Herkes çiziyor:** Her oyuncu bir konu yazar, sonra diğer oyuncuların konularını çizer; çizimler galeride görünür.

Yeni bir oyun başlatılmadan önce oyuncular odaya katılmış olmalı. Oyun başladıktan sonra odaya yeni oyuncu alınmaz.

## Önemli notlar

- Dosyaları güncelledikten sonra çalışan sunucuyu `Ctrl+C` ile durdurup yeniden başlat. `server.js`, `index.html` dosyasını kendi klasöründen sunar.
- Oda ve oyun verileri yalnızca sunucunun belleğinde tutulur; Termux/Node sunucusu kapanırsa veriler silinir.
- Bu sunucu yerel ağ kullanımı içindir; internete veya güvenilmeyen ağlara açmayın. Aynı Wi-Fi'deki kişiler oda kodlarını deneyebilir.
