# Portal Analitik Game — Desain

## Tujuan

Membuat homepage portal analitik kompetitif Strinova yang memudahkan pengunjung
menemukan profil pemain dan ringkasan statistik. Referensi Stringify dipakai
untuk arah visual dan struktur, bukan untuk menyalin merek, teks, atau datanya.

## Sasaran dan batasan

- Tampilkan navigasi untuk peta, turnamen, peringkat, kreator, dan berita.
- Jadikan pencarian pemain sebagai aksi utama dan tampilkan hasil dari data contoh.
- Gunakan bahasa Indonesia, tata letak responsif, fokus keyboard yang terlihat,
  dan hormati pengaturan reduced motion.
- Tidak mencakup backend, akun, statistik live, unggah replay sungguhan, atau
  beberapa halaman terpisah.
- Workspace kosong dan tidak memiliki stack yang perlu dipertahankan. Implementasi
  menggunakan HTML, CSS, dan JavaScript vanilla tanpa dependensi.

## Arah desain

Palet:

- Latar malam: `#0B0E14`
- Permukaan kontrol: `#20232B`
- Garis halus: `#323741`
- Teks utama: `#F2F4F8`
- Teks sekunder: `#9198A5`
- Aksen pencarian: `#4387FF`

Tipografi menggunakan satu keluarga sans-serif sistem (`Inter`, lalu `system-ui`)
dengan bobot tegas untuk judul dan reguler untuk isi. Header ringkas memberi
ruang pada judul dan kolom pencarian berbentuk kapsul. Hero dan pencarian rata
tengah; konten kategori di bawahnya rata kiri. Ringkasan pemain menjadi satu
bidang konten utama, bukan deretan kartu seragam. Aksen biru hanya menonjol pada
aksi pencarian agar fokus visual tetap jelas.

Sketsa desktop:

```text
┌ Logo          Peta  Turnamen  Peringkat  Kreator  Berita ┐
│                                                         │
│       Temukan statistik pemain Strinova                 │
│       [ Nama pemain...                         Cari ]   │
│                                                         │
│       Pemain pilihan       Statistik singkat            │
│       Komunitas / pembaruan                                │
└─────────────────────────────────────────────────────────┘
```

Sketsa mobile:

```text
┌ Logo                         Menu ┐
│ Temukan statistik pemain          │
│ [ Nama pemain...              🔍 ]│
│ Pemain pilihan                    │
│ Statistik singkat                 │
└──────────────────────────────────┘
```

## Pendekatan yang dipertimbangkan

1. **Portal analitik fungsional** — navigasi kategori, pencarian lokal dari data
   contoh, dan ringkasan pemain. Dipilih karena mengikuti tujuan dan struktur
   referensi.
2. **Landing page promosi** — hero ilustratif dan ajakan bergabung, tanpa
   eksplorasi statistik. Tidak dipilih karena kurang sesuai dengan fungsi situs
   referensi.

## Keputusan implementasi

- Satu halaman statis dengan HTML, CSS, dan JavaScript vanilla.
- Data contoh lokal; hasil pencarian disaring di browser.
- Identitas dan teks orisinal, dengan nuansa gelap minimal dan aksen biru seperti
  referensi.
- Navigasi kategori menuju bagian yang sesuai di halaman yang sama.
- Memilih hasil pencarian memperbarui kartu profil ringkas untuk pemain tersebut.
- Tombol unggah replay dan tautan komunitas hanya menjadi affordance statis; tidak
  mengirim atau menyimpan data.

## Yang diserahkan kepada implementer

Nama merek sementara, nama pemain contoh, susunan statistik, serta detail ukuran
dan jarak visual boleh ditentukan implementer selama sasaran dan batasan di atas
tetap terjaga.

Pemeriksaan desain tidak menemukan pertanyaan yang menghalangi perencanaan.
Keputusan implementer untuk dua detail interaksi yang belum ditentukan: navigasi
mengarah ke bagian halaman, dan hasil pencarian menampilkan ringkasan profil saat
dipilih.
