# KostMobile

KostMobile adalah aplikasi mobile yang dirancang untuk membantu pengguna mencari dan mengelola informasi kost berdasarkan kebutuhan spesifik mereka. Dibangun menggunakan React Native, aplikasi ini memanfaatkan berbagai teknologi modern untuk memberikan pengalaman pengguna yang responsif dan fitur yang kaya.

## 📦 Teknologi yang Digunakan

- **React Native** `0.68.2`
- **React** `17.0.2`
- **Redux** untuk manajemen state
- **Axios** untuk pengambilan data API
- **Yup & Formik** untuk validasi dan manajemen formulir
- **Moment.js** untuk manipulasi waktu
- **React Navigation** untuk navigasi di dalam aplikasi
- **React Native Vector Icons** untuk ikon yang kaya
- **Patch-Package** untuk memperbaiki dependensi secara custom
- Dan banyak lagi 

---

## 🚀 Fitur Utama

- **Pencarian Kost** berdasarkan berbagai kriteria pengguna.
- **Notifikasi Push** untuk pemberitahuan waktu nyata.
- **Peta Geolokasi** untuk mempermudah penentuan lokasi kost.
- **Pengunggahan dan Pemotongan Gambar** dengan integrasi kamera.
- **Penyimpanan Data Offline** dengan `redux-persist`.

---

## 🛠️ Instalasi

Pastikan Anda memiliki **Node.js**, **npm**, dan **React Native CLI** yang sudah terinstal di perangkat Anda.

1. Clone repositori ini:
   ```bash
   git clone https://github.com/username/kostmobile.git

2. Masuk ke direktori proyek: 
   ```bash
   cd kostmobile

3. Install dependensi:
   ```bash
   npm install
  
4. Jalankan proyek Android:
- gunakan:
   ```bash
   npx react-native run-android
     
- Atau
   ```bash
   npm start android

---

## 📜 Skrip yang Tersedia
Untuk menjalankan pengujian unit:
- npx react-native run-android: Menjalankan aplikasi di emulator Android.
- npm run android: Menjalankan aplikasi di emulator Android.
- npm run ios: Menjalankan aplikasi di emulator iOS.
- npm run start: Memulai server pengembangan React Native.
- npm run test: Menjalankan pengujian menggunakan Jest.
- npm run lint: Memeriksa dan memperbaiki kode menggunakan ESLint.
- npm run updatepatch: Mengupdate patch pada paket dengan patch-package.

---

## 📚 Dependencies

### Produksi
  Lihat file package.json untuk daftar lengkap dependensi produksi, termasuk:
  - @react-navigation/*
  - @reduxjs/toolkit
  - react-native-geolocation-service
  - react-native-webview
  - Dan lainnya.

### Pengembangan
  Dependensi pengembangan utama:
  - @babel/core
  - eslint
  - jest
  -  husky

---

## 🖇️ Lisensi
Proyek ini berlisensi di bawah MIT License.

---

## Kontak

Untuk pertanyaan, saran, atau informasi lainnya terkait proyek ini, silakan hubungi:

- **Email**: khoerulsarifudin01@gmail.com
- **GitHub**: khoerul10

Dokumen ini dirancang untuk mendukung pengembangan aplikasi pencarian kost berbasis SPK sebagai bagian dari proyek skripsi. Informasi yang disediakan bertujuan agar jelas, informatif, dan mudah dipahami oleh pembaca, baik untuk kebutuhan pengujian maupun pengembangan lebih lanjut. Silakan mengganti placeholder seperti URL GitHub dan informasi kontak sesuai kebutuhan proyek skripsi Anda.

---

##  📂 Struktur Direktori
    kostmobile/
    ├── android/          # Konfigurasi build Android
    ├── src/              # Kode utama aplikasi
    │   ├── assets/       # File statis seperti gambar, ikon, atau font
    │   ├── components/   # Komponen UI
    │   ├── config/       # Konfigurasi global aplikasi
    │   ├── constant/     # Konstanta seperti string tetap atau variabel konfigurasi
    │   ├── helpers/      # Fungsi utilitas untuk mendukung logika aplikasi
    │   ├── hooks/        # Custom hooks untuk logika spesifik
    │   ├── redux/        # State management (reducers, actions, store)
    │   ├── screens/      # Halaman utama aplikasi
    │   └── utils/        # Helper functions & utilitas
    ├── __tests__/        # Unit tests
    └── README.md         # Dokumentasi proyek
