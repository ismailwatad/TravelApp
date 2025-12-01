# TravelApp – Seyahat Rehberi Uygulaması

Öğrenci Adı: ISMAIL WATAD
Öğrenci Numarası: 210404918

Bu proje, React Navigation kullanarak çok ekranlı bir mobil uygulama geliştirme pratiği sunan bir seyahat rehberi uygulamasıdır. Projede Stack Navigator, Tab Navigator ve ekranlar arası veri aktarımı (Route Params) gibi React Native navigasyon yapıları uygulanmıştır.

---------------------------------------------------------------------

## Proje Özeti

TravelApp, kullanıcıların farklı şehirleri seçebileceği ve bu şehirlerle ilgili bilgiler alabileceği bir seyahat rehberi uygulamasıdır.  
Uygulama iki ana bölümden oluşur:

- Explore (Keşfet):  
  - HomeScreen: Şehir listesi  
  - DetailsScreen: Şehir detayları (parametrelerle dinamik içerik)

- Settings (Ayarlar):  
  - Basit bir ayarlar ekranı (versiyon bilgisi)

Ayrıca:  
- Alt tab bar kullanılmaktadır (Bottom Tab Navigator)  
- Home ve Details ekranları Stack Navigator ile yönetilir  
- Tab bar'da ikonlar kullanılmıştır (Ionicons)  
- Header ve tab bar renkleri özelleştirilmiştir  

---------------------------------------------------------------------

## Kullanılan Teknolojiler

- React Native  
- Expo  
- React Navigation  
  - @react-navigation/native  
  - @react-navigation/native-stack  
  - @react-navigation/bottom-tabs  
- React Native Screens  
- React Native Safe Area Context  
- Ionicons (Expo Vector Icons)  

---------------------------------------------------------------------

## Proje Yapısı

TravelApp
│
├── App.js
│
├── screens
│ ├── HomeScreen.js
│ ├── DetailsScreen.js
│ └── SettingsScreen.js
│
└── package.json

markdown

---------------------------------------------------------------------

## Kurulum ve Çalıştırma

1. Projeyi Klonlayın:

git clone https://github.com/ismailwatad/TravelApp.git
cd TravelApp

markdown

2. Gerekli Paketleri Kurun:

npm install

markdown

3. Uygulamayı Başlatın:

npx expo start

markdown

Telefonunuzdaki Expo Go uygulaması ile ekrandaki QR kodu okutarak projeyi çalıştırabilirsiniz.

---------------------------------------------------------------------

## Uygulama Özellikleri

Explore (Keşfet) Sekmesi:  
- Şehir listesi içerir (Paris, London, Istanbul vb.)  
- Her şehir bir buton olarak gösterilir  
- Butona basıldığında Details ekranına parametre gönderilir  
- Stack Navigator geçiş animasyonları kullanılır  

Details (Detaylar) Ekranı:  
- Seçilen şehrin adı  
- Şehrin açıklaması  
- Rating değerine bağlı dinamik mesaj  
- "Go Back" ile bir önceki ekrana dönüş  

Settings (Ayarlar) Sekmesi:  
- Basit ayarlar ekranı  
- "App Version 1.0" bilgisi gösterilir  

Alt Tab Bar:  
- Explore sekmesi: map/map-outline ikonları  
- Settings sekmesi: settings/settings-outline ikonları  
- Aktif ikon rengi: tomato  
- Pasif ikon rengi: gray  

Header Özelleştirme:  
- Stack Navigator header arka plan rengi: tomato  
- Yazı rengi: beyaz  

---------------------------------------------------------------------

## Lab Gereksinimleri ile Uyum

Bu proje aşağıdaki lab bölümlerinin tamamını karşılamaktadır:

1. Proje kurulumu ve navigation bağımlılıkları  
2. Home ve Details ekranları ile Stack Navigator  
3. Ekranlar arası veri aktarımı (Route Params)  
4. Bottom Tab Navigator uygulaması  
5. Icon ve header stillerinin eklenmesi  

Tüm bölümler Git commit mesajları ile ayrı ayrı işlenmiştir.

---------------------------------------------------------------------

## Kullanıcı Arayüzü Ekran Akışı

Explore Tab  
  └── HomeScreen  
        ├── Go to Paris → DetailsScreen  
        ├── Go to London → DetailsScreen  
        └── Go to Istanbul → DetailsScreen  

Settings Tab  
  └── SettingsScreen  

---------------------------------------------------------------------

## İletişim

ISMAIL WATAD – 210404918

---------------------------------------------------------------------

## Teşekkür

Bu proje, React Navigation’ın temel yapılarının anlaşılması ve çok ekranlı bir mobil uygulamanın nasıl oluşturulacağını öğrenmek için tasarlanmıştır.
