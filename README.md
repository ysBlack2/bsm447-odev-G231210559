# UniCrypto · Kripto Para Takibi

BSM447 Mobil Uygulama Geliştirme dönem ödevi.

| | |
|---|---|
| **Öğrenci No** | G231210559 |
| **Konu** | K20 · Kripto Para Takibi (CoinGecko) |
| **Varyant** | b · TL ile 31–60 |
| **Ek kural** | 6 · 10'ar 10'ar gösterme |
| **Kalıcı veri yöntemi** | AsyncStorage (`@react-native-async-storage/async-storage`) |

## Uygulama

React Native + Expo (TypeScript) ile üç ekranlı bir uygulama:

- **Liste:** CoinGecko API'sinden piyasa değerine göre 31–60. sıradaki coinler TL ile çekilir ve `FlatList` ile listelenir. Üstteki arama kutusu listeyi ada veya sembole göre süzer (büyük/küçük harf duyarsız).
- **Detay:** Seçilen coin'in ayrıntıları (24 saatlik en yüksek/en düşük, 24 saatlik değişim, piyasa değeri, işlem hacmi). Değişim pozitifse yeşil ▲, negatifse kırmızı ▼; büyük sayılar kısaltılır (ör. 1,25 Mn). "Kaydet / Kaydedilenlerden çıkar" düğmesi bu ekrandadır.
- **Kaydedilenler:** Kaydedilen coinler. Uygulama kapatılıp açıldığında kayıtlar yerinde durur.

Düzen: Liste ve Kaydedilenler alt sekmelerde (Bottom Tab Navigator); Detay, Stack Navigator ile sekmelerin üstünde açılır ve kaydı `route.params` ile alır.

### Ek kural 6 · 10'ar 10'ar gösterme

İlk 10 coin görünür; listenin sonundaki **Daha fazla** düğmesi 10 coin daha ekler. Arama değişince liste tekrar ilk 10 kayıtla başlar.

### Veri

```
https://api.coingecko.com/api/v3/coins/markets?per_page=30&vs_currency=try&page=2
```

Anahtarsız kullanımda dakikalık istek sınırı olduğu için veri uygulama açılışında bir kez çekilir.

## Kullanılan teknolojiler

- Expo SDK 58, React Native, TypeScript
- React Navigation 7 (native-stack, bottom-tabs)
- AsyncStorage
- @expo/vector-icons (Ionicons)
- EAS Build (Android APK)

## Çalıştırma

```bash
npm install
npx expo start
```

Telefondaki Expo Go uygulamasıyla QR kodu okutun.

## Ekran görüntüleri

| Liste | Detay | Detay (piyasa verileri) | Kaydedilenler |
|---|---|---|---|
| <img src="docs/screenshots/liste.jpeg" width="200"> | <img src="docs/screenshots/detay.jpeg" width="200"> | <img src="docs/screenshots/detay-2.jpeg" width="200"> | <img src="docs/screenshots/kaydedilenler.jpeg" width="200"> |

## APK

EAS Build (`eas build -p android --profile preview`) ile üretildi:

**[UniCrypto APK'yı indir](https://expo.dev/artifacts/eas/delFmVncnHrxROm_fJAcIlE69RzzgGBe4j9F0syCzmQ.apk)**

## Ekran kaydı

**[Üç ekranı gösteren ekran kaydı (1 dakika)](https://drive.google.com/file/d/1KbniuEszcxb2BgEbd7FkUxPHJFJCv0bx/view?usp=sharing)**
