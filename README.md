# Website Pendaftaran Anggota HIMA Informatika

## Tujuan
Menggantikan pendaftaran manual dengan formulir online yang tervalidasi, sehingga data calon anggota lebih rapi dan mudah dikelola panitia.

## Fitur
- Halaman utama: profil, kegiatan, dan tujuan organisasi
- Formulir: nama lengkap, NIM, email, program studi, alasan bergabung
- Validasi: semua field wajib, format email, NIM 8–12 angka, alasan min. 20 karakter, pesan error per field
- Interaktivitas JavaScript: validasi real-time (blur/input), notifikasi berhasil/gagal, cegah NIM ganda, menu mobile
- Desain responsif (desktop, tablet, smartphone)

## Teknologi
HTML5, CSS3 (Flexbox, Grid, media query), JavaScript (vanilla), localStorage untuk penyimpanan demo.

## Struktur
```
pendaftaran-hima/
├── index.html
├── css/style.css
├── js/script.js
├── assets/
└── README.md
```

## Cara menjalankan
1. Clone repository: `git clone https://github.com/USERNAME/pendaftaran-hima.git`
2. Buka `index.html` di browser.

## Deployment (GitHub Pages)
Repository → Settings → Pages → Source: `main` / `(root)` → Save. Situs tersedia di `https://USERNAME.github.io/pendaftaran-hima/`.

## Catatan
Data tersimpan di localStorage browser (demo). Untuk produksi, hubungkan ke backend atau layanan seperti Google Forms/Firebase.
