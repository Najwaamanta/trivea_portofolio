# Panduan Integrasi MockAPI.io — Website Portofolio TRIVÉA

Website TRIVÉA sudah terintegrasi dengan [MockAPI.io](https://mockapi.io/) untuk memenuhi kebutuhan:
- **FR-14**: Mengambil data **Project**, **Sertifikat**, dan **Tech Stack** dari MockAPI (`GET`).
- **FR-15**: Mengirimkan dan menyimpan pesan formulir **Contact** ke MockAPI (`POST`, serta menampilkan riwayatnya melalui `GET` dan opsi hapus `DELETE`).
- **NFR-06**: Penanganan error, timeout, validasi input, loading skeleton, dan fallback otomatis ke data lokal jika layanan API belum dikonfigurasi atau sedang tidak dapat dijangkau.

---

## Arsitektur Resource (Rekomendasi untuk Free Plan)

Karena **MockAPI.io Free Plan** membatasi **maksimal 2 resource per project**, integrasi ini secara default menggunakan arsitektur **2 Resource (`unified` mode)** agar seluruh fitur berjalan lancar di 1 project gratis tanpa perlu banyak akun:

1. **Resource `portfolio`** (`GET /portfolio`, `POST /portfolio`)
   Menyimpan 3 kategori data portofolio yang dibedakan lewat field `type`:
   - `type: "project"` → 4 data Project TRIVÉA
   - `type: "certificate"` → 10 data Sertifikat TRIVÉA
   - `type: "techstack"` → 3 grup Tech Stack TRIVÉA
2. **Resource `contacts`** (`GET /contacts`, `POST /contacts`, `DELETE /contacts/:id`)
   Menyimpan pesan yang dikirim pengunjung dari halaman Contact.

> Jika Anda menggunakan 2 project MockAPI atau plan berbayar dengan 4 resource terpisah (`projects`, `certificates`, `techstacks`, `contacts`), cukup ubah `VITE_MOCKAPI_MODE=split` di `.env` atau pilih **4 Resource Terpisah** di modal **Setup MockAPI**.

---

## Langkah Setup di MockAPI.io (±2 Menit)

### 1. Buat Project Baru
1. Buka https://mockapi.io/ lalu login (bisa menggunakan akun GitHub/Google).
2. Klik **New Project**, beri nama misalnya `trivea-portfolio`, lalu klik **Create**.
3. Klik project tersebut dan salin **API Endpoint Base URL**-nya, contoh:
   ```
   https://67a1b2c3d4e5f60012345678.mockapi.io/api/v1
   ```

### 2. Buat 2 Resource di Project Tersebut

#### Resource 1: `portfolio`
Klik **New Resource**, isi nama **`portfolio`**, lalu tambahkan schema field berikut:
| Field | Type |
| --- | --- |
| `id` | Object ID *(otomatis)* |
| `createdAt` | Date *(otomatis)* |
| `type` | String |
| `itemKey` | String |
| `title` | String |
| `category` | String |
| `data` | Object |

*(Biarkan jumlah data awal `0` — nanti kita isi otomatis dengan 1 klik!)*

#### Resource 2: `contacts`
Klik **New Resource**, isi nama **`contacts`**, lalu tambahkan schema field berikut:
| Field | Type |
| --- | --- |
| `id` | Object ID *(otomatis)* |
| `createdAt` | Date *(otomatis)* |
| `name` | String |
| `recipients` | Array |
| `recipientEmails` | Array |
| `subject` | String |
| `message` | String |
| `channel` | String |

### 3. Hubungkan Website & Auto-Seed Data Awal
Anda bisa menghubungkan lewat **UI Website** (paling cepat saat demo) atau **file `.env`** (permanen untuk tim):

- **Cara A — Langsung dari UI Website (1-Click Auto-Seed):**
  1. Jalankan `npm run dev` dan buka website di browser.
  2. Di bagian **Eksplorasi Portfolio Tim** (atau **Contact**), klik tombol **Setup MockAPI**.
  3. Tempelkan Base URL MockAPI Anda lalu klik **Simpan & Uji Koneksi**.
  4. Klik **Isi Data Awal (Auto-Seed)** untuk mengunggah otomatis 4 Project, 10 Sertifikat, dan 3 Grup Tech Stack ke resource `/portfolio`.
  5. Status badge akan berubah hijau menjadi **MockAPI.io Terhubung**.

- **Cara B — Permanen di File `.env`:**
  Isi variabel berikut di file `.env`:
  ```env
  VITE_MOCKAPI_BASE_URL=https://67a1b2c3d4e5f60012345678.mockapi.io/api/v1
  VITE_MOCKAPI_MODE=unified
  ```
  Lalu restart `npm run dev`.

---

## Ringkasan File Integrasi (Untuk Penjelasan / Presentasi)

- `src/services/mockApi.js` — Service REST API (`fetch` + timeout + error handling) untuk `GET /portfolio`, `POST /portfolio` (seed), `GET /contacts`, `POST /contacts`, dan `DELETE /contacts/:id`.
- `src/data/portfolioSeed.js` — Data awal (fallback & seed) beserta normalizer JSON dan pemetaan gambar lokal/eksternal agar gambar tetap tampil rapi.
- `src/stores/portfolio.js` — Pinia store untuk state `projects`, `certificates`, `techStackGroups`, status loading, error, dan sinkronisasi MockAPI.
- `src/stores/contact.js` — Pinia store untuk pengiriman pesan (`POST`), riwayat pesan (`GET`), dan hapus pesan (`DELETE`) ke MockAPI.
- `src/components/ui/MockApiConfigModal.vue` — Modal konfigurasi endpoint, uji koneksi, dan auto-seed data awal.
- `src/components/portfolio/PortfolioSection.vue` — Menampilkan data Project, Sertifikat, dan Tech Stack dari MockAPI lengkap dengan loading skeleton & status koneksi.
- `src/components/contact/ContactSection.vue` — Formulir Contact dengan validasi input, pengiriman ke MockAPI, opsi lanjut kirim via Gmail, dan daftar riwayat pesan tersimpan.
