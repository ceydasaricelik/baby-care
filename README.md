# BabyCare & Mood Tracker

Yeni anneler için bebek bakım ve ruh hali takip uygulaması.

## Hedef Kitle
Yeni doğum yapmış anneler.

## Çözdüğü Problem
Postpartum dönemde hem bebeğin beslenmesini hem annenin ruh halini takip edememe problemi için geliştirilmiş merkezi bir çözümdür. Annelerin hem kendi ruh sağlığını (PANAS testi vb.) hem de bebeğin temel beslenme durumlarını tek bir arayüzden takip etmesini sağlar.

## Kullanılan Teknolojiler
- React Native
- Expo SDK 54
- React Navigation (Bottom Tabs)
- Context API
- Native Components (Reanimated, Gesture Handler, Slider)

## Yerelde Nasıl Çalıştırılır?
1. Repo'yu klonlayın veya indirin.
2. Gerkeli bağımlılıkları standart `npm` ile kurun:
   ```bash
   npm install
   ```
3. Expo sunucusunu başlatın:
   ```bash
   npx expo start
   ```
4. Expo Go ile ekrandaki QR kodunu okutarak cihazınızda test edebilirsiniz. 

> **Önemli Not:** Expo Go ile mobil cihazda test aşamasında cache problemlerini aşmak için projeyi temiz bir şekilde başlatın:  
> `npx expo start -c`

> **Hata Önleme:** Eğer reanimated, babel veya navigasyon paketi ile ilgili bir caching hatası alırsanız node_modules klasörünü silip projeyi tekrar derleyin:
> ```bash
> rm -rf node_modules
> npm install
> npx expo start -c
> ```

## APK Nasıl Alınır?
Bilgisayarınızda Java 17 ve Android Studio'nun tam kurulu olduğundan emin olun.
1. EAS CLI aracını kurun:
   ```bash
   npm install -g eas-cli
   ```
2. Expo (EAS) hesabınıza giriş yapın:
   ```bash
   eas login
   ```
3. Android uygulamanızın local veya remote (EAS) üzerinden APK build'ini başlatın:
   ```bash
   eas build -p android --profile preview
   ```
