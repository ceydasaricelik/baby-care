# 🍼 BabyCare & Mood Tracker

![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-1B1F23?style=for-the-badge&logo=expo&logoColor=white)
![Context API](https://img.shields.io/badge/Context_API-000000?style=for-the-badge&logo=react&logoColor=white)

Yeni anneler için özel olarak tasarlanmış, bebek bakım süreçlerini ve anne psikolojisini tek bir merkezden takip etmeyi sağlayan minimalist ve huzur veren bir mobil uygulama.

---
## 🎥 Uygulama Tanıtım Videosu

Uygulamanın arayüzünü, empati motorunu ve genel kullanımını detaylı olarak görmek için aşağıdaki bağlantıya tıklayarak kısa tanıtım videomuzu izleyebilirsiniz:

👉 **[BabyCare & Mood Tracker - YouTube Shorts Tanıtımını İzle](https://www.youtube.com/shorts/eofkXKFlIZk)**
---

## 📖 Proje Hakkında

**Hedef Kitle:** Yeni doğum yapmış ve postpartum (doğum sonrası) dönemde olan anneler.

**Çözülen Problem:**
Doğum sonrası dönem, anneler için hem fiziksel hem de psikolojik olarak karmaşık ve yorucu olabilir. Bu süreçte bebeğin beslenme düzenini akılda tutmak ve aynı zamanda annenin kendi ruh sağlığını gözlemlemesi zorlaşır. **BabyCare & Mood Tracker**, annelerin bebeğinin temel ihtiyaçlarını (meme, biberon, mama miktarı vb.) pratik bir şekilde kaydederken, PANAS testi entegrasyonu ile kendi duygusal durumlarını da yakından takip edebilmeleri için merkezi, stressiz ve kullanıcı dostu bir çözüm sunar.

---

## ✨ Temel Özellikler

- **🍼 Beslenme Takibi:** Meme, biberon veya mama seçenekleriyle detaylı beslenme süresi ve miktar (mL) kaydı.
- **🧠 Duygu Durumu ve Günlük:** Emojili ruh hali seçici ve annenin iç dökeceği mini günlük alanı.
- **📊 PANAS Testi Entegrasyonu:** İlgili, sıkıntılı, heyecanlı ve mutsuz hisleri 0-5 arası ölçeklendiren bilimsel tabanlı durum analizi.
- **🎨 Minimalist Tasarım:** Anneye huzur verecek pastel yeşil ve krem tonlarında, göz yormayan modern arayüz (UI).

---

## 🛠 Kullanılan Teknolojiler

Proje, modern mobil geliştirme standartlarına uygun olarak inşa edilmiştir:

- **Framework:** React Native & Expo (SDK 54)
- **Navigasyon:** React Navigation (Bottom Tabs)
- **Durum Yönetimi (State):** React Context API
- **Bileşenler & Animasyon:** React Native Reanimated, Gesture Handler, `@react-native-community/slider`

---

## 🚀 Yerelde Kurulum ve Çalıştırma

Projeyi kendi bilgisayarınızda çalıştırmak için aşağıdaki adımları sırasıyla izleyin:

### 1. Projeyi Klonlayın
```bash
git clone https://github.com/ceydasaricelik/baby-care.git
cd baby-care
```

### 2. Bağımlılıkları Yükleyin
```bash
npm install
```

### 3. Uygulamayı Başlatın
Uygulamayı başlatırken önbellek (cache) sorunlarını önlemek için temiz başlatma önerilir:
```bash
npx expo start -c
```

📱 **Test Etme:** Terminalde beliren QR kodu, mobil cihazınızdaki Expo Go uygulaması ile okutarak projeyi anında telefonunuzda deneyimleyebilirsiniz.

---

## ⚠️ Sık Karşılaşılan Hatalar ve Çözümleri

Geliştirme veya çalıştırma aşamasında reanimated, babel veya navigasyon kaynaklı bir önbellek (cache) hatası alırsanız, aşağıdaki temiz kurulum adımlarını uygulayın:

```bash
# Terminalinizde sırasıyla çalıştırın:
rm -rf node_modules
npm install
npx expo start -c
```

---

## 📦 APK Nasıl Alınır? (Build Süreci)

Android cihazlar için bağımsız bir `.apk` dosyası oluşturmak istiyorsanız, bilgisayarınızda Java 17'nin kurulu olduğundan emin olun ve Expo Uygulama Servisleri'ni (EAS) kullanın:

### 1. EAS CLI Aracını Kurun:
```bash
npm install -g eas-cli
```

### 2. Expo Hesabınıza Giriş Yapın:
```bash
eas login
```

### 3. Build İşlemini Başlatın:
```bash
eas build -p android --profile preview
```

Bu komut, uygulamanızı derleyecek ve tamamlandığında size APK dosyasını indirebileceğiniz bir bağlantı sunacaktır.

---
🙏 Teşekkürler
Bu projenin fikir aşamasından geliştirilme sürecine kadar benden değerli desteklerini, rehberliğini ve vizyonunu esirgemeyen mentorum Sayın Nurettin Şenyer'e sonsuz teşekkürlerimi sunarım.

> **Halide Ceyda Sarıçelik** 
