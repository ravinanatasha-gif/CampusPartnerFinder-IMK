# Campus Partner Finder

Prototipe website untuk tugas **Interaksi Manusia dan Komputer (IMK)** di Fakultas Ilmu KomputerUniversitas Brawijaya. Mahasiswa dapat memasang kampanye atau mencari partner untuk kegiatan seperti lomba, proyek, belajar bersama, dan wawancara.

## Cara menjalankan

1. Buka terminal di folder proyek yang berisi `index.html`.
2. Jalankan perintah berikut dengan Python.

   ```powershell
   python -m http.server 8000 --bind 127.0.0.1
   ```

3. Buka `http://localhost:8000` di browser.

Website ini memakai HTML, CSS, JavaScript, dan Bootstrap 5.3.9. Aset disertakan di proyek sehingga website dapat dijalankan secara offline.

## Akun demo

| Akun | Email | Kata sandi | Status |
|---|---|---|---|
| Andi | `andi@student.ub.ac.id` | `andi123` | Disetujui |
| Citra | `citra@student.ub.ac.id` | `citra123` | Disetujui |
| Eko | `eko@student.ub.ac.id` | `eko123` | Disetujui |
| Dewi | `dewi@student.ub.ac.id` | `dewi123` | Menunggu |
| Admin | `admin@ub.ac.id` | `admin123` | Admin |

Mahasiswa memakai halaman **Masuk atau daftar** (`auth.html`). Admin masuk melalui **Login admin** (`admin-login.html`).

## Alur utama

1. **Verifikasi.** Mahasiswa melengkapi profil dan memilih berkas KTM contoh. Setelah admin menyetujui pengajuan, mahasiswa dapat membuka fitur utama.
2. **Cari atau pasang kampanye.** Gunakan kata kunci dan filter di Papan Kampanye, atau isi formulir **Pasang kampanye** dan tinjau sebelum terbit.
3. **Cari partner langsung.** Cari profil dengan kata kunci, kategori, fakultas, atau gender. Buka profil yang cocok untuk mengirim **Connect**.
4. **Terima Connect dan mulai obrolan.** Penerima dapat menanggapi permintaan di **Notifikasi**. Setelah permintaan diterima, kedua akun dapat membuka **Obrolan**. **Deal** pada obrolan kampanye mengubah status kampanye menjadi **Partner ditemukan**.

Untuk demo cepat, masuk sebagai **Andi**, buka kampanye **Narasumber data dan AI untuk IMK**, lalu kirim Connect. Keluar dan masuk sebagai **Citra** untuk menerima permintaan dan membuka obrolan.

Login, verifikasi, dan obrolan disimulasikan dengan data di browser yang sama (`localStorage`). Prototipe menyimpan nama berkas KTM untuk demo. Gunakan akun dan berkas fiktif.

## Penerapan prinsip IMK

Biru tua (`#173769`) dipilih dari nuansa biru khas logo UB untuk memperkuat identitas kampus dan menonjolkan tombol utama. Latar dominan putih memberi ruang bagi judul, jadwal, dan status untuk menonjol. Emas dipakai sebagai aksen. Teks putih pada tombol biru utama memiliki rasio kontras sekitar **11,75:1**, di atas ambang **4,5:1** untuk teks biasa. [WCAG 2.2 tentang kontras teks](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)

| Prinsip IMK | Penerapan di website |
|---|---|
| **Konsistensi dan pengenalan** | Kartu kampanye memakai susunan yang sama untuk kategori, deskripsi, jadwal, dan mode. Mahasiswa dapat membandingkan pilihan langsung dari papan. |
| **Visibilitas status** | Label **Menunggu**, **Disetujui**, dan **Partner ditemukan** memberi tahu hasil tindakan. Warna membantu membedakan status, dan teks menjelaskan artinya. |
| **Kontrol pengguna dan pencegahan kesalahan** | Pratinjau kampanye menyediakan tombol **Kembali edit**. Formulir menandai kolom yang perlu diperbaiki, misalnya lokasi untuk kegiatan Offline atau Hybrid. |
| **Aksesibilitas** | Formulir memiliki label, pilihan yang sedang difokuskan terlihat saat navigasi dengan keyboard, dan jumlah kolom menyesuaikan lebar layar. |
| **Privasi informasi** | Nama akun tampil di area pribadi. Kartu kampanye dan hasil Cari Partner menampilkan alias agar mahasiswa dapat menilai kecocokan berdasarkan kebutuhan dan minat. |

Acuan untuk visibilitas status, konsistensi, dan pencegahan kesalahan. [Heuristik kegunaan Jakob Nielsen](https://www.nngroup.com/articles/ten-usability-heuristics/)

## Rencana uji kegunaan

Minta mahasiswa mencoba tiga tugas, yaitu menemukan kampanye dengan jadwal yang sesuai, menerbitkan kampanye, dan menerima Connect sampai obrolan terbuka. Untuk setiap tugas, catat apakah peserta berhasil tanpa bantuan, berapa lama tugas selesai, dan langkah mana yang membingungkan.

## Struktur kode

| Bagian | Isi |
|---|---|
| `*.html` | Struktur tiap halaman |
| `assets/css/style.css` | Warna, tata letak, dan tampilan komponen |
| `assets/js/api.js` | Data demo, aturan akses, dan penyimpanan lokal |
| `assets/js/app.js` dan `assets/js/pages/` | Navigasi, komponen, dan interaksi per halaman |
| `tests/` | Pemeriksaan alur, data referensi, dan tautan |
