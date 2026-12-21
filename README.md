# Wedding Invitation — HTML, CSS, Bootstrap, JavaScript & Firebase

## Mulai menjalankan
1. Ekstrak folder project.
2. Buka folder dengan VS Code.
3. Jalankan `index.html` menggunakan extension Live Server (jangan buka langsung dengan `file://`, karena Firebase memakai ES module).
4. Website bisa dicoba tanpa Firebase. Form ucapan akan memakai localStorage demo.

## Personalisasi
- Ganti nama pasangan, nama orang tua, tanggal, alamat, jam acara, dan kisah cinta di `index.html`.
- Ganti `WEDDING_DATE` di `js/app.js` memakai format ISO dan zona waktu lokal, misalnya `2027-06-20T08:00:00+07:00`.
- Ganti tautan Google Maps di tombol lokasi.
- Ganti foto contoh dengan foto sendiri. Letakkan file di `assets/images/`, lalu ubah URL `src` dan `data-image` di `index.html`.
- Ganti nomor rekening dan nama pemilik.
- Letakkan musik yang Anda berhak gunakan di `assets/music/wedding-song.mp3`.

## Hubungkan Firebase
1. Buka https://console.firebase.google.com/ dan buat project.
2. Tambahkan aplikasi Web (`</>`), salin konfigurasi.
3. Buat Firestore Database dari Build > Firestore Database.
4. Salin konfigurasi ke `firebaseConfig` pada `js/firebase.js`.
5. Buka tab Rules, salin isi `firestore.rules`, lalu Publish.
6. Jalankan kembali via Live Server dan tes kirim ucapan dari dua browser/perangkat.

Catatan keamanan: jangan menaruh service-account key di frontend. Rules contoh memperbolehkan publik membaca dan membuat ucapan, tetapi tidak mengizinkan update/delete. Untuk produksi, tambahkan Firebase App Check, pembatasan spam/rate limit melalui backend atau Cloud Functions, serta moderasi ucapan.

## Deploy ke Netlify
1. Pastikan konfigurasi Firebase sudah benar dan tes fitur.
2. Push project ke GitHub lalu di Netlify pilih Add new site > Import an existing project; atau gunakan Deploy manually.
3. Untuk manual deploy, drag folder project (yang berisi `index.html`) ke Netlify Drop. Tidak perlu upload file ZIP.
4. Setelah deploy, tes link `.netlify.app` pada HP dan desktop.
5. Jika memakai GitHub, setiap push dapat memicu deployment otomatis.

## Struktur
- `index.html` — konten dan Bootstrap layout
- `css/style.css` — tema cream/gold dan responsive
- `js/app.js` — musik, countdown, gallery modal, copy rekening
- `js/firebase.js` — Firestore untuk RSVP dan wishes
- `firestore.rules` — aturan akses database
- `assets/images/` — tempat foto sendiri
- `assets/music/` — tempat file musik

## Fitur
Opening, musik setelah klik, hero, countdown, profil mempelai, akad/resepsi + Maps, love story, gallery modal, RSVP/ucapan Firestore realtime, wedding gift copy, floating music player, layout responsive Bootstrap.
