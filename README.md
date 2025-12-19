# 🌐 Praktikum 7 — Hardening & Observability RESTful API (Express.js)

Praktikum ini membahas **penerapan hardening dan observability pada RESTful API** menggunakan **Node.js dan Express.js**.  
API dikembangkan untuk resource **events** dengan menerapkan **CRUD lengkap**, **validasi input**, **global error handling**, serta **keamanan dasar API** seperti Helmet, CORS, dan Rate Limiting.

**Topik:** Hardening & Observability RESTful API (Express.js)

---

## 🧑‍🎓 Informasi Mahasiswa

| Informasi          | Data                                                       |
|--------------------|------------------------------------------------------------|
| Mata Kuliah        | Web Service Engineering                                    |
| Dosen Pengampu     | Muhayat, M.IT                                              |
| Praktikum / Proyek | P7 – Hardening & Observability API                         |
| Nama Mahasiswa     | Husna Norgina                                              |
| NIM                | 230104040056                                               |
| Kelas              | TI23B                                                      |
| Repo GitHub        | https://github.com/husna-norgina/P7-Hardening-230104040056 |
| Tanggal Praktikum  | 17-11-2025                                                 |

---

## 🎯 Tujuan Praktikum

1. Menerapkan keamanan dasar pada RESTful API.
2. Menambahkan logging dan observability pada API.
3. Mengimplementasikan CRUD lengkap pada resource `events`.
4. Menangani validasi input dan error secara global.
5. Menyediakan endpoint monitoring API.

---

## 🛠 Tools & Environment

- Node.js 18+
- Express.js
- Helmet
- CORS
- express-rate-limit
- dotenv
- Morgan
- Visual Studio Code
- Postman / Thunder Client
- GitHub

---

## 🧱 Arsitektur Sistem

**Alur Sistem:**
- Client (Postman / Thunder Client)
- API Server (Express.js)
- Router (`events.routes.js`)
- Middleware (validasi, limiter, logger, error handler)
- Data sementara (in-memory)
- Response JSON ke client

Arsitektur menggunakan pola **Client–Server** dengan struktur modular.

---

## 🔁 Pengujian & Implementasi API

---

### 🔵 1. GET — Ambil Semua Events

| Method | Endpoint       | Keterangan                |
|--------|----------------|---------------------------|
| GET    | `/api/events`  | Menampilkan seluruh event |

**Hasil:**

![GET All Events](evidence/1-get-all.png)

Menampilkan seluruh data events dalam format JSON.  
Server merespons status `200 OK`.

---

### 🔵 2. GET — Ambil Event Berdasarkan ID

| Method | Endpoint           | Keterangan                     |
|--------|--------------------|--------------------------------|
| GET    | `/api/events/1`    | Menampilkan event tertentu     |

**Hasil:**

![GET Event by ID](evidence/2-get-by-id1.png)

Menampilkan satu data event berdasarkan ID.  
Server merespons status `200 OK`.

---

### 🔴 3. GET — Event Tidak Ditemukan (404)

| Method | Endpoint           | Keterangan              |
|--------|--------------------|-------------------------|
| GET    | `/api/events/999`  | Event tidak ditemukan   |

**Hasil:**

![GET Event 404](evidence/3-get-by-id1-404.png)

Event tidak ditemukan di server.  
Server merespons status `404 Not Found`.

---

### 🔵 4. POST — Tambah Event Baru

| Method | Endpoint       | Keterangan            |
|--------|----------------|-----------------------|
| POST   | `/api/events`  | Menambahkan event     |

**Hasil:**

![POST Event](evidence/4-post-new-events.png)

Menambahkan data event baru ke server.  
Server merespons status `201 Created`.

---

### 🔵 5. PUT — Update Event

| Method | Endpoint           | Keterangan              |
|--------|--------------------|-------------------------|
| PUT    | `/api/events/1`    | Mengubah data event     |

**Hasil:**

![PUT Event](evidence/5-put-id1.png)

Memperbarui data event berdasarkan ID.  
Server merespons status `200 OK`.

---

### 🔵 6. DELETE — Hapus Event

| Method | Endpoint           | Keterangan          |
|--------|--------------------|---------------------|
| DELETE | `/api/events/2`    | Menghapus event     |

**Hasil:**

![DELETE Event](evidence/6-del-id2.png)

Menghapus data event dari server.  
Server merespons status `204 No Content`.

---

### 🔵 7. GET — Info API

| Method | Endpoint      | Keterangan             |
|--------|---------------|------------------------|
| GET    | `/api/info`   | Informasi API          |

**Hasil:**

![GET Info](evidence/7-get-info.png)

Menampilkan metadata dan informasi API.  
Server merespons status `200 OK`.

---

### 🔵 8. GET — Health Check

| Method | Endpoint        | Keterangan           |
|--------|-----------------|----------------------|
| GET    | `/api/health`   | Cek status API       |

**Hasil:**

![Health Check](evidence/8-get-health.png)

Menampilkan status API berjalan normal.  
Server merespons status `200 OK`.

---

### 🔴 9. GET — Endpoint Tidak Dikenal (404 Global)

| Method | Endpoint        | Keterangan           |
|--------|-----------------|----------------------|
| GET    | `/api/unknown`  | Endpoint tidak ada   |

**Hasil:**

![Global 404](evidence/9-get-any-endpoint.png)

Endpoint tidak dikenali oleh server.  
Server merespons status `404 Not Found`.

---

### 🔴 10. GET — Internal Server Error (500)

| Method | Endpoint                  | Keterangan           |
|--------|---------------------------|----------------------|
| GET    | `/api/events/error/test`  | Simulasi error       |

**Hasil:**

![Internal Server Error](evidence/10-get-internal-server-error.png)

Error internal berhasil ditangani oleh middleware global.  
Server merespons status `500 Internal Server Error`.

---

## 📄 Laporan Praktikum 7

[230104040056_Husna Norgina_P7.pdf](<evidence/230104040056_Husna Norgina_P7.pdf>)

---

> Semua screenshot hasil uji endpoint dan laporan praktikum disimpan pada folder:  
> 📂 `./evidence/`

---

## 📊 Analisis Praktikum

- CRUD resource `events` berjalan sesuai prinsip REST.
- Status code HTTP digunakan secara konsisten.
- Middleware keamanan (Helmet, CORS, Rate Limit) aktif.
- Validasi input mencegah data tidak valid.
- Global error handler mencegah server crash.
- Endpoint `/api/info` dan `/api/health` mendukung observability API.

---

## ✅ Kesimpulan

Berdasarkan praktikum yang dilakukan, API `events` berhasil dikembangkan dengan menerapkan **hardening dan observability**. Seluruh endpoint CRUD berjalan dengan baik, keamanan API meningkat melalui middleware, error ditangani secara global, serta dokumentasi lengkap tersedia pada README.md.

---

## 📌 Catatan

- Data disimpan sementara (in-memory).
- Pengujian dilakukan menggunakan Postman.
- API dibuat untuk keperluan pembelajaran.

---

📝 *Disusun oleh Husna Norgina (230104040056) — Praktikum 7 Web Service Engineering*
