const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

let items = [
  { id: 1, nama: "Laptop", harga: 8000000 },
  { id: 2, nama: "Mouse", harga: 150000 }
];
let nextId = 3;

app.get("/", (req, res) => {
  res.json({ pesan: "Hello Express! REST API LKP 4A aktif.", endpoint: "/api/items" });
});

app.get("/api/items", (req, res) => {
  res.json({ sukses: true, data: items });
});

app.get("/api/items/:id", (req, res) => {
  const id = Number(req.params.id);
  const item = items.find((i) => i.id === id);
  if (!item) {
    return res.status(404).json({ sukses: false, pesan: "Item tidak ditemukan" });
  }
  res.json({ sukses: true, data: item });
});

app.post("/api/items", (req, res) => {
  const { nama, harga } = req.body;
  if (typeof nama !== "string" || !nama.trim() || harga === undefined ||
      harga === null || harga === "" || !Number.isFinite(Number(harga)) || Number(harga) < 0) {
    return res.status(400).json({ sukses: false, pesan: "nama dan harga wajib diisi dengan benar" });
  }
  const baru = { id: nextId++, nama: nama.trim(), harga: Number(harga) };
  items.push(baru);
  res.status(201).json({ sukses: true, data: baru });
});

app.put("/api/items/:id", (req, res) => {
  const id = Number(req.params.id);
  const item = items.find((i) => i.id === id);
  if (!item) {
    return res.status(404).json({ sukses: false, pesan: "Item tidak ditemukan" });
  }
  const { nama, harga } = req.body;
  if (nama !== undefined) {
    if (typeof nama !== "string" || !nama.trim()) {
      return res.status(400).json({ sukses: false, pesan: "nama harus berupa teks dan tidak boleh kosong" });
    }
    item.nama = nama.trim();
  }
  if (harga !== undefined) {
    if (harga === "" || !Number.isFinite(Number(harga)) || Number(harga) < 0) {
      return res.status(400).json({ sukses: false, pesan: "harga harus berupa angka tidak negatif" });
    }
    item.harga = Number(harga);
  }
  res.json({ sukses: true, data: item });
});

app.delete("/api/items/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!items.some((i) => i.id === id)) {
    return res.status(404).json({ sukses: false, pesan: "Item tidak ditemukan" });
  }
  items = items.filter((i) => i.id !== id);
  res.json({ sukses: true, pesan: "Item berhasil dihapus" });
});

app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ sukses: false, pesan: "Format JSON tidak valid" });
  }
  next(err);
});

app.listen(PORT, () => console.log(`Server berjalan di http://localhost:${PORT}`));
