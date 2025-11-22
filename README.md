🌐 Praktikum 7 Web Service Engineering — Events API

Menerapkan RESTful API dengan CRUD Lengkap pada Express.js untuk resource events.
Project ini mengimplementasikan CRUD lengkap, validasi input, error handling global, endpoint info (/api/info), endpoint health (/api/health), serta hardening API (Helmet, CORS, Rate Limit, Logging, .env).

**Topik:** RESTful API — Praktikum 7 WSE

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
| Digit Akhir NIM    | 6                                                          |
| Resource           | events                                                     |
| Field Utama        | title, date, location                                      |
| Repo GitHub        | https://github.com/husna-norgina/P7-Hardening-230104040056 |
| Tanggal Praktikum  | 17-11-2025                                                 |

---

## 🎯 Tujuan Praktikum

1. Menerapkan middleware keamanan dasar: Helmet, Rate Limit, CORS.
2. Menambahkan logging sistematis menggunakan Morgan.
3. Menerapkan global error handling yang konsisten.
4. Menggunakan environment variable (.env) untuk konfigurasi sensitif.
5. Membuat endpoint monitoring API (/api/health).
6. Menjaga struktur modular dari project Express.js.

---

## 🛠 Tools & Dependencies

**Kategori:** Tools / Library
**Runtime:** Node.js 18+
**Framework:** Express.js
**Keamanan:** helmet, cors, express-rate-limit
**Logging:** morgan (basic), winston (optional advanced)
**Env Config:** dotenv
**Testing:** Postman / Thunder Client
**Dokumentasi:** Markdown (README.md) atau Swagger (optional)

---

## 🧩 7 RESTful Principles yang diterapkan

1. **Resource-Oriented URI**: `/api/events`, bukan `/getAllEvents`.
2. **Proper HTTP Methods**: GET, POST, PUT, DELETE sesuai fungsinya.
3. **Stateless Communication**: Server tidak menyimpan state sesi.
4. **Consistent HTTP Status Codes**: 200, 201, 204, 400, 404, 500.
5. **JSON Representation**: Semua response konsisten dalam format JSON.
6. **Validation & Error Handling**: Middleware untuk input wajib dan global error handling.
7. **Discoverability / Documentation-Friendly**: Endpoint `/api/info` memberikan metadata service.

---

## ⚙️ Struktur Project

```
P7-HARDENING-230104040056/
├── evidence/
├── node_modules/
├── src/
│   ├── controllers/
│   │   └── events.controller.js
│   ├── data/
│   │   └── events.data.js
│   ├── logs/
│   │   └── access.log
│   ├── middlewares/
│   │   ├── errorHandler.js
│   │   ├── limiter.js
│   │   ├── logger.js
│   │   └── validateEvent.js
│   ├── routes/
│   │   └── events.routes.js
│   └── utils/
│       └── env.js
├── app.js
├── .env
├── package-lock.json
├── package.json
└── README.md
```

---

## 🧩 Langkah Implementasi Singkat

1. Buat project folder `P7-Hardening-230104040056`
2. `npm init -y`
3. Install dependencies:

```
npm install express helmet cors express-rate-limit dotenv morgan
npm install nodemon --save-dev
```

4. Buat file & struktur folder seperti di atas
5. Tambahkan CRUD endpoint di `events.routes.js`
6. Gunakan middleware `validateEvent` di POST & PUT
7. Tambahkan middleware `errorHandler` di akhir route
8. Jalankan server:

```
npm run dev
```

---

## 🧾 Dokumentasi Endpoint

| Method | Path                   | Deskripsi                  | Status Code / Response         |
| ------ | ---------------------- | -------------------------- | ------------------------------ |
| GET    | /api/events            | Ambil semua events         | 200 OK                         |
| GET    | /api/events/:id        | Ambil event berdasarkan ID | 200 OK / 404 Not Found         |
| POST   | /api/events            | Tambah event baru          | 201 Created / 400 Bad Request  |
| PUT    | /api/events/:id        | Update seluruh field event | 200 OK / 400 Bad Request / 404 |
| DELETE | /api/events/:id        | Hapus event                | 204 No Content / 404 Not Found |
| GET    | /api/info              | Informasi service API      | 200 OK                         |
| GET    | /api/health            | Mengecek status API        | 200 OK                         |
| ANY    | endpoint tidak dikenal | Handler 404 global         | 404 Not Found                  |
| ERROR  | internal server error  | Global Error Handler       | 500 Internal Server Error      |

> Semua hasil uji Postman dan laporan praktikum 7 disimpan di folder: `./evidence/`

---

## 📊 Analisis

* Semua endpoint CRUD berjalan sesuai spesifikasi.
* Status code konsisten: 200, 201, 204, 400, 404, 500.
* Middleware validasi mencegah input kosong.
* Endpoint `/api/info` memberikan metadata API.
* Middleware global error handling menangani error internal.
* Struktur project modular dan mudah dipelihara.

---

## ✅ Kesimpulan

Praktikum 7 Web Service Engineering berhasil diterapkan untuk resource `events`. Semua endpoint berjalan sesuai prinsip RESTful, hardening API diterapkan (Helmet, CORS, Rate Limit), logging request aktif, validasi input & error handling global bekerja, response JSON konsisten, dan dokumentasi lengkap tersedia di README.md.

---

## 📌 Checklist Praktikum 7

* ✅ Security middleware (Helmet, CORS, Rate Limit) diterapkan
* ✅ CRUD lengkap berjalan
* ✅ Validasi input & error handling
* ✅ Status code konsisten
* ✅ Response JSON rapi
* ✅ Endpoint /api/info & /api/health aktif
* ✅ Handler 404 & 500 bekerja
* ✅ Struktur folder sesuai template
* ✅ Screenshot hasil uji Postman
* ✅ Laporan praktikum 7

---
