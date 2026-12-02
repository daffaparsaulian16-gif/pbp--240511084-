import { useState } from "react";

export default function TodoForm({ onTambah }) {
  const [teks, setTeks] = useState("");

  const submit = (event) => {
    event.preventDefault();
    const tugas = teks.trim();

    if (!tugas) return;

    onTambah(tugas);
    setTeks("");
  };

  return (
    <form onSubmit={submit} className="form">
      <input
        type="text"
        value={teks}
        onChange={(event) => setTeks(event.target.value)}
        placeholder="Tulis tugas baru..."
        aria-label="Tugas baru"
        maxLength={120}
      />
      <button type="submit" disabled={!teks.trim()}>
        + Tambah
      </button>
    </form>
  );
}
