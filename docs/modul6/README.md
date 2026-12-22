# Modul 6 - Non-Functional Testing

## Identitas

- Mata kuliah: Software Quality Assurance
- Nama/NIM: Bagas Satria Fernanda / 202310370311108
- Aplikasi: Wedlify
- Jenis proyek: Web
- Tipe pengujian: Page speed/performance testing
- Alat pengujian: Google Lighthouse
- URL pengujian: http://localhost:3000
- Tanggal pengujian: 16 Desember 2026

## Ringkasan Tugas

Module 6 meminta pengujian non-functional pada aplikasi. Untuk proyek web, Lab Session memakai Pingdom jika aplikasi sudah hosted atau Lighthouse jika aplikasi masih berjalan secara lokal. Karena Wedlify diuji melalui URL lokal, pengujian dilakukan menggunakan Lighthouse.

NIM 202310370311108 berakhiran 108 dan termasuk genap, sehingga kegiatan Pre-Lab ditentukan untuk menguji I-Lab dan UMM. Kegiatan Lab Session pada proyek ini adalah pengujian Wedlify.

## Prosedur Pengujian

1. Menjalankan aplikasi Wedlify dengan `npm run dev`.
2. Memastikan aplikasi dapat diakses di http://localhost:3000.
3. Menjalankan Lighthouse dengan Chrome headless.
4. Menghasilkan laporan untuk mode Mobile dan Desktop.
5. Menyimpan hasil dalam format JSON dan HTML.
6. Menganalisis metrik performa, isu, dan rekomendasi.

## Hasil Pengujian Mobile

| Metrik | Hasil |
|---|---:|
| Performance | 55/100 |
| Accessibility | 92/100 |
| Best Practices | 96/100 |
| SEO | 83/100 |
| First Contentful Paint | 14.2 dtk |
| Largest Contentful Paint | 29.2 dtk |
| Speed Index | 14.2 dtk |
| Time to Interactive | 29.3 dtk |
| Total Blocking Time | 60 ms |
| Cumulative Layout Shift | 0 |
| Server Response Time | 10 ms |

## Hasil Pengujian Desktop

| Metrik | Hasil |
|---|---:|
| Performance | 63/100 |
| Accessibility | 92/100 |
| Best Practices | 96/100 |
| SEO | 83/100 |
| First Contentful Paint | 2.5 dtk |
| Largest Contentful Paint | 5.0 dtk |
| Speed Index | 2.5 dtk |
| Time to Interactive | 5.0 dtk |
| Total Blocking Time | 0 ms |
| Cumulative Layout Shift | 0 |
| Server Response Time | 10 ms |

## Perbandingan dan Analisis

- Performanya masih rendah pada kedua mode; mobile lebih buruk, dengan skor 55 dibandingkan desktop 63.
- Server merespons sangat cepat (10 ms), sehingga bottleneck utama bukan waktu respons server tetapi rendering halaman dan pengiriman aset di sisi klien.
- Terdapat potensi penghematan JavaScript sekitar 1.717 KiB; Lighthouse juga mengidentifikasi sekitar 1.461 KiB JavaScript yang tidak digunakan.
- Lighthouse mengestimasi potensi penghematan 4.406 KiB untuk mobile pada format gambar modern dan sekitar 3.440-4.302 KiB untuk responsive image.
- Mobile memiliki FCP 14.2 detik, LCP 29.2 detik, dan TTI 29.3 detik. Nilai ini jauh melebihi desktop dan perlu diperbaiki.
- Accessibility 92, Best Practices 96, dan SEO 83 sudah cukup baik, tetapi tetap ada ruang peningkatan terutama pada SEO.
- Cumulative Layout Shift bernilai 0 pada kedua mode, sehingga tampilan tidak mengalami pergeseran layout yang signifikan.

## Rekomendasi Perbaikan

1. Menjalankan code splitting dan lazy loading untuk komponen serta route yang tidak langsung diperlukan.
2. Mengurangi JavaScript yang tidak digunakan dan meminimalkan bundle produksi.
3. Mengubah gambar ke format modern seperti WebP/AVIF.
4. Menambahkan ukuran dan kompresi gambar yang sesuai untuk masing-masing viewport.
5. Menghapus atau mengoptimalkan render-blocking resource yang terdeteksi.
6. Menjalankan Lighthouse ulang setelah perbaikan dan membandingkan skor serta metrik sebelum dan sesudah.

## Kesimpulan

Wedlify dapat merespons permintaan dengan cepat, tetapi performa halaman perlu ditingkatkan, terutama pada mode mobile. Fokus prioritas adalah pengurangan JavaScript, pengoptimalan gambar, dan pengurangan aset yang tidak digunakan. Hasil desktop lebih baik daripada mobile, tetapi keduanya masih memerlukan optimasi sebelum dianggap performa yang memadai untuk pengguna.

## Bukti

- [Laporan Modul 6 (PDF)](./Laporan_Modul6_Bagas_Satria_Fernanda_202310370311108.pdf)
- [Laporan Modul 6 (DOCX)](./Laporan_Modul6_Bagas_Satria_Fernanda_202310370311108.docx)
- [Laporan Lighthouse Mobile - HTML](./lighthouse-mobile.html)
- [Laporan Lighthouse Mobile - JSON](./lighthouse-mobile.json)
- [Laporan Lighthouse Desktop - HTML](./lighthouse-desktop.html)
- [Laporan Lighthouse Desktop - JSON](./lighthouse-desktop.json)
- [Screenshot halaman Wedlify](./wedlify-homepage.png)
- [Bukti Pingdom dan Lighthouse](./bukti/)
