# ☕ Zootopia Cafe Map

Expo, React Native Maps ve Gorhom Bottom Sheet kullanılarak geliştirilmiş modern bir cafe keşif uygulaması.

##  Kullanılan Teknolojiler

- **Expo**
- **React Native**
- **TypeScript**
- **Nativewind (TailwindCSS)** - UI styling için
- **Expo Maps** - Harita gösterimi için
- **Gorhom Bottom Sheet** - Cafe detayları için
- **Expo Image** - Performanslı görsel gösterimi için
- **React Native Gesture Handler** - Gesture yönetimi için
- **React Native Reanimated** - Animasyonlar için

##  Cafe Listesi JSON Örneği
```json
export const cafes = [
  {
    id: '1',
    name: 'Chief Bogo',
    latitude: 37.8651,
    longitude: 27.8442,
    image: require('../assets/cafes/ChiefBogocafe.png'),
    description:
      'Kahvelerimiz disiplinli, sıcaklığı milimi milimine ayarlı. Çok sıcak içersen rapor yazarım.',
    rating: 4.5,
    logo: require('../assets/cafes/ChiefBogo.png'),
  },
  // ... diğer cafeler
];

```

Uygulamada toplam **6 cafe** bulunmaktadır:
1. Chief Bogo (★ 4.5)
2. Clawhauser (★ 4.7)
3. Flash (★ 4.3)
4. Judy Hopps (★ 4.4)
5. Mayor Lionheart (★ 4.6)
6. Nick Wilde (★ 4.8)

##  Kurulum ve Çalıştırma

### 1. Projeyi Klonlayın
```bash
git clone <repo-url>
```

### 2. Bağımlılıkları Yükleyin
```bash
pnpm install
# veya
npm install
```

### 3. Development Build Alın

#### iOS için:
```bash
# Simulator için
npx expo run:ios
```

#### Android için:
```bash
# Emulator için
npx expo run:android
```

##  Development Build Notları

### iOS Build:
1. Xcode yüklü olmalıdır (macOS gerekli)
2. CocoaPods yüklü olmalıdır (`sudo gem install cocoapods`)
3. İlk build 10-15 dakika sürebilir

### Android Build:
1. Android Studio yüklü olmalıdır
2. Java 17+ gereklidir
3. İlk build 10-15 dakika sürebilir


##  Ekran Görüntüleri

### Ana Harita Ekranı
<img width="100" height="200" alt="image" src="https://github.com/user-attachments/assets/58ecd172-481a-473d-87be-fc639e2690fd" />

### Bottom Sheet - Cafe Detayları
<img width="100" height="200" alt="image" src="https://github.com/user-attachments/assets/f9668e7e-4cb1-4591-ae65-540dd5f568d9" />

### App Icon 
<img width="100" height="100" alt="image" src="https://github.com/user-attachments/assets/b466513c-cf8a-4b32-824f-3bb0b26374de" />



## 📂 Proje Yapısı
```
gorev-18/
├── app/
│   ├── (tabs)/
│   │   ├── index.tsx         
│   │   └── _layout.tsx        
│   └── _layout.tsx             
├── components/
│   └── CafeBottomSheet.tsx     
├── constants/
│   └── cafes.ts               
├── assets/
│   ├── icon1.png               
│   ├── splash1.png             
│   └── cafes/                 
├── app.json                    
├── tailwind.config.js          
├── package.json
└── README.md
```

##  Geliştirici

Eren Tepecik

---

**Not:** Bu proje Expo Router kullanmaktadır. `npx expo start` ile Expo Go'da test edilemez, mutlaka development build almalısınız.
