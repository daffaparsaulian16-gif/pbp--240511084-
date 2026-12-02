import { useEffect, useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import TodoStats from "./components/TodoStats";
import "./App.css";

const STORAGE_KEY = "todos";

export default function App() {
  const [todos, setTodos] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Simpan data setiap kali daftar tugas berubah.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  const tambah = (teks) => {
    const tugasBaru = {
      id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      teks,
      selesai: false,
    };
    setTodos((daftarSebelumnya) => [...daftarSebelumnya, tugasBaru]);
  };

  const hapus = (id) => {
    setTodos((daftarSebelumnya) =>
      daftarSebelumnya.filter((todo) => todo.id !== id)
    );
  };

  const toggle = (id) => {
    setTodos((daftarSebelumnya) =>
      daftarSebelumnya.map((todo) =>
        todo.id === id ? { ...todo, selesai: !todo.selesai } : todo
      )
    );
  };

  const hapusSemuaSelesai = () => {
    setTodos((daftarSebelumnya) =>
      daftarSebelumnya.filter((todo) => !todo.selesai)
    );
  };

  return (
    <main className="app">
      <header className="app-header">
        <span className="eyebrow">PRODUCTIVITY APP</span>
        <h1>To-Do List</h1>
        <p>Atur kegiatanmu, selesaikan satu per satu.</p>
      </header>

      <TodoForm onTambah={tambah} />
      <TodoStats todos={todos} />
      <TodoList todos={todos} onHapus={hapus} onToggle={toggle} />

      {todos.some((todo) => todo.selesai) && (
        <button className="clear-completed" onClick={hapusSemuaSelesai}>
          Hapus tugas yang selesai
        </button>
      )}

      <footer className="app-footer">
        Data tersimpan otomatis di browser kamu.
      </footer>
    </main>
  );
}
