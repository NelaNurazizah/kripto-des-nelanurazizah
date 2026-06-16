# 🔒 DES Web Simulator (Data Encryption Standard)

Aplikasi simulasi interaktif berbasis web untuk mendemonstrasikan alur kerja algoritma **Data Encryption Standard (DES)** secara lengkap dan transparan *step-by-step*. Proyek ini dibangun secara mandiri tanpa menggunakan library kriptografi pihak ketiga (seperti *CryptoJS*) guna memenuhi tugas proyek mata kuliah **Kriptografi**.

---

## 🚀 Fitur Utama Application
1. **Multi-format Input:** Mendukung input Plaintext/Ciphertext serta Kunci (Key) 64-bit dalam format **Heksadesimal (16 karakter)** maupun **Biner (64-bit)**.
2. **Mode Operasi ganda:** Tersedia opsi untuk melakukan proses **Enkripsi** maupun **Dekripsi**.
3. **Key Schedule Visualization (Tahap 2):** Menampilkan detail pembangkitan 16 subkunci (K_1 - K_{16}), mulai dari matriks PC-1, pembagian blok C_0/D_0, pergeseran bit (*Left Shift*), hingga matriks PC-2.
4. **16 Putaran Feistel Cipher (Tahap 3):** Visualisasi transparan proses Initial Permutation (IP), fungsi ekspansi E, operasi XOR dengan subkunci, substitusi S-Box, permutasi P, hingga Inverse Initial Permutation (IP-Invers).
5. **Visualisasi Lookup S-Box (Tahap 4):** Menampilkan rincian pencarian baris (bit 1 & 6) dan kolom (bit 2-5) secara spesifik untuk ke-8 S-Box di setiap putaran.
6. **Verifikasi & Sinkronisasi:** Menyediakan tombol *Reset/Clear* untuk pengujian ulang secara cepat (*round-trip test*).

---

## 🛠️ Teknologi yang Digunakan

Proyek ini menggunakan pendekatan **Pure Frontend (Sisi Klien)** sehingga seluruh proses komputasi bitwise berjalan langsung di browser pengguna:
* **HTML5 & Vanilla JavaScript (ES6):** Digunakan untuk membangun logika struktur data dan manipulasi bitwise algoritma DES secara manual.
* **Tailwind CSS v4:** Digunakan untuk merancang antarmuka (UI) yang modern, responsif, serta nyaman dibaca (*user-friendly*).
* **Fira Code & Inter Fonts:** Kombinasi font untuk meningkatkan keterbacaan barisan bit biner agar sejajar saat proses pemeriksaan data dilakukan.

---

## 📂 Struktur Direktori Proyek

simulasi-des/
│
├── index.html          # Struktur antarmuka utama & Form Input
│
├── css/
│   └── style.css       # Custom styling (Scrollbar & Animasi Fade-In)
│
└── js/
    ├── des.js          # Core Logic DES (Matriks Konstanta, Enkripsi, Dekripsi)
    └── app.js          # DOM Controller (Jembatan input-output ke layar)