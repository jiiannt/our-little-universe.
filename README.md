# Our Little Universe

Website statis HTML, CSS, dan JavaScript. Semua ilustrasi, font, dan musik tersimpan di folder `assets`. Tidak perlu npm atau proses build.

## Pratinjau lokal

Buka `index.html` langsung di browser atau jalankan perintah berikut dari terminal VS Code di folder proyek.

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Buka http://127.0.0.1:8080/ dan tekan Ctrl+C di terminal untuk menghentikan server. Jika port sudah dipakai, ganti 8080 dengan 8081 pada perintah dan alamat.

## Personalisasi

- Di `index.html`, cari Luna dan Milo untuk mengganti nama di halaman depan dan surat. Ubah juga teks dalam `#note` dan `#things`.
- Di `script.js`, ubah `anniversary` ke tanggal valid dalam format YYYY-MM-DD. Hitungan memakai kalender lokal pengunjung. Tanggal mendatang menampilkan nol sampai hari pertama.
- Simpan tiga foto di `assets`, lalu ubah `src`, deskripsi `alt`, dan teks `figcaption` pada setiap `figure` di `index.html`. Contoh jalur relatif adalah `assets/kencan.jpg`. Foto dipotong persegi dari tengah.
- Edit daftar `messages` di `script.js` dan pesan awal dalam `#message` di `index.html`.
- Untuk mengganti musik, simpan berkas MP3 atau WAV yang boleh dibagikan di `assets`. Ubah judul dan `data-src` tiap tombol playlist serta `src` elemen `audio` untuk lagu pertama. Tombol musik di bagian atas mengontrol lagu aktif.
- Atur warna, ukuran, dan efek di `style.css`. Pertahankan berkas lisensi jika memakai font bawaan.

## GitHub Pages

1. Buat repositori publik gratis di GitHub. Pastikan semua foto, surat, dan musik aman dibagikan ke publik.
2. Unggah isi folder proyek ke cabang `main`. Pastikan `index.html` berada di akar repositori dan folder `assets` ikut terunggah. Nama file harus cocok sampai huruf besar dan kecil.
3. Di **Settings → Pages**, pilih **Deploy from a branch**, lalu **main** dan **/(root)**. Klik **Save**.
4. Setelah penerbitan selesai, buka alamat yang muncul di Pages. Perubahan berikutnya dapat dikirim ke cabang yang sama.
