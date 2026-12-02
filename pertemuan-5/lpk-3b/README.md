# LKP 3B – To-Do List React

Project ini dibuat untuk tugas Pertemuan 5 mata kuliah Pemrograman Berbasis Platform, mengikuti LKP 3B pada modul.

## Teknologi
- React
- Vite
- JavaScript
- CSS
- localStorage

## Struktur komponen
```text
src/
├── App.jsx
├── App.css
├── main.jsx
└── components/
    ├── TodoForm.jsx
    ├── TodoList.jsx
    ├── TodoItem.jsx
    └── TodoStats.jsx
```

## Cara menjalankan
Pastikan Node.js dan npm sudah terpasang.

```bash
npm install
npm run dev
```

Buka alamat yang muncul di terminal (umumnya http://localhost:5173).

## Pengujian
1. Tambahkan tugas melalui kolom input.
2. Centang checkbox untuk menandai tugas selesai.
3. Klik Hapus untuk menghapus tugas.
4. Refresh halaman dan pastikan daftar tugas tetap tersimpan.
5. Periksa Console browser (F12) dan pastikan tidak ada error.

## Konsep React yang digunakan
- Komponen: App, TodoForm, TodoStats, TodoList, dan TodoItem.
- Props: data dan fungsi dikirim dari komponen induk ke komponen anak.
- useState: mengelola daftar tugas dan input form.
- useEffect: menyimpan perubahan daftar tugas ke localStorage.
- key: setiap TodoItem menggunakan id unik.
