# Kertas Sela

Template Kursus Free untuk sekolah, studio praktik, kelas kreatif, dan pelatihan UMKM. Demo menghadirkan studio seni grafis rekaan di Bandung. Pengunjung dapat melihat hasil belajar, membandingkan dua pilihan, memeriksa jadwal, dan menyiapkan pertanyaan untuk pengajar.

## Menjalankan

Gunakan Node.js 22.18+ dan npm. Jalankan dari folder proyek.

```powershell
npm ci
npm run dev
```

Untuk meninjau pada port tertentu, gunakan `npm run dev -- --port 3108`. Pemeriksaan tersedia lewat `npm run check`. Gunakan `npm run build` dan `npm start` untuk server Node atau `npm run build:static` untuk hosting statis. Sajikan folder `out/` beserta seluruh isinya. [Panduan hosting](docs/DEPLOYMENT.md)

## Isi edisi

| Kebutuhan peserta       | Halaman                                                                             |
| ----------------------- | ----------------------------------------------------------------------------------- |
| Mengenal studio         | Beranda, tentang studio, profil pengajar, galeri dengan percobaan dua lapisan tinta |
| Memilih program         | Daftar kelas, pembanding dua kelas, tiga halaman silabus, jadwal mingguan           |
| Mempersiapkan kunjungan | Daftar panduan, tiga artikel praktik, checklist sebelum kelas                       |
| Bertanya                | Pertanyaan peserta dan halaman kontak dengan penyusun draf                          |

Demo berisi 17 halaman. Setiap program dan artikel baru mendapat URL sendiri saat dibangun.

## Memakai untuk sekolah lain

1. Ubah `src/config/business.json` untuk nama usaha, kota, deskripsi, dan nomor WhatsApp. Saat nomor kosong, pengunjung dapat menyalin draf. Pemesanan tempat tetap dikonfirmasi pemilik.
2. Ubah `src/config/school.ts` untuk bidang sekolah, judul beranda, cerita, cara mengajar, zona waktu, foto, galeri hasil latihan, dan FAQ. Setel `showInkStudy: false` untuk program di luar seni cetak. Setiap karya di galeri menunjuk ke ID program yang terkait.
3. Di `src/content/workshops.ts`, isi nama kelas, teknik, hasil belajar, biaya rupiah, durasi, sesi, gambar lokal dan deskripsinya. Simpan aset di `public/images/`. ID menjadi bagian URL, misalnya `/kelas/cukil/`. Lengkapi silabus, alat dan bawaan di `src/content/lessons.ts` memakai ID yang sama. Profil pengajar berada di berkas program.
4. Sesuaikan materi dan checklist di `src/content/guides.ts`, serta judul dan deskripsi halaman utama di `src/content/navigation.ts`. Ubah warna, tipografi, dan durasi gerak di `src/app/theme.css`. Konten penawaran dan navigasi tersedia di desktop dan ponsel dengan preferensi pengurangan gerak.
5. Ubah `src/content/fieldbook.ts` untuk kecocokan peserta, catatan per teknik, latihan per artikel, kosakata, tahapan praktik, informasi kedatangan, dan contoh pertanyaan kontak. Isi rincian dengan ID program dan slug artikel yang sama. Kalender harian serta kolom perbandingan mengikuti daftar kelas secara otomatis.
6. Ganti konten rekaan dan persiapkan kontak usaha sebelum menonaktifkan `isDemo`. Salin `.env.example` ke `.env.local`, lalu isi domain produksi sesuai panduan hosting. Bangun ulang setiap kali konten berubah.

Inspirasi desain, asal ilustrasi, hak pakai foto dan langkah uji tersedia di [brief desain](docs/DESIGN-BRIEF.md), [aset](docs/ASSETS.md), [foto editorial](docs/FOTO-EDITORIAL.md), dan [validasi](docs/VALIDATION.md).
