# 🍕 Makan Apa Hari Ini? 

Aplikasi web interaktif berbasis client-side untuk membantu mendikte keputusan random harianmu—mulai dari memilih menu makanan, minuman, tempat nongkrong (kafe), hingga kombinasi outfit harian. 

Sangat responsive dan dioptimalkan penuh untuk kenyamanan penggunaan di layar smartphone (Mobile-First Design).

Live Demo:(https://rayanhakim.github.io/Makan-Apa-Hari-Inii/)

---

## ✨ Fitur Unggulan

* **🗂️ Multi-Kategori Dinamis:** Menyediakan 4 tab preset keputusan bawaan kearifan lokal (🍕 Makanan, 🍹 Minuman, ☕ Kafe, 👕 Outfit).
* **💾 Anti-Reset (LocalStorage Integrated):** Setiap data pilihan yang kamu tambah atau hapus akan otomatis terkunci di browser. Data tidak akan hilang meskipun halaman di-*refresh* atau ditutup.
* **🔊 Audio Synthesizer Engine:** Menggunakan *Web Audio API* bawaan untuk menghasilkan efek suara detak roda putar (*ticking sound*) yang melambat secara realistis dan *fanfare* musik kemenangan tanpa memerlukan file `.mp3` eksternal.
* **🎡 Animasi Putaran Dramatis:** Roda dikonfigurasi untuk berputar selama 6 detik penuh dengan kurva perlambatan (*quartic ease-out*) demi sensasi tebakan yang lebih menegangkan.
* **📱 Responsive & Mobile Friendly:** Tampilan UI otomatis menyesuaikan ukuran layar dari desktop hingga smartphone layar kecil.
* **🎉 Pop-up Modal Result:** Hasil keputusan akhir akan ditampilkan lewat pop-up modal membal yang estetik di tengah layar.

---

## 🛠️ Teknologi yang Digunakan

* **HTML5** – Struktur rangka halaman dan komponen Canvas untuk grafis roda.
* **CSS3** – Desain layout, *Flexbox*, *Media Queries*, dan animasi transisi roda putar.
* **Vanilla JavaScript (ES6+)** – Logika aplikasi, manipulasi DOM, kalkulasi sudut menang, dan integrasi penyimpanan lokal.
* **Web Audio API** – Pemrosesan sinyal audio digital untuk efek suara interaktif.

---

## 📁 Struktur File Proyek

```text
Makan-Apa-Hari-Inii/
│
├── index.html     # Struktur UI utama dan komponen modal
├── style.css      # Pengatur visual dan animasi responsive
├── script.js     # Logika roda, audio engine, dan localStorage
└── README.md      # Dokumentasi proyek
