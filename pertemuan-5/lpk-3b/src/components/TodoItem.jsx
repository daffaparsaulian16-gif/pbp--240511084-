export default function TodoItem({ todo, onHapus, onToggle }) {
  return (
    <li className={`todo-item ${todo.selesai ? "selesai" : ""}`}>
      <label className="todo-label">
        <input
          type="checkbox"
          checked={todo.selesai}
          onChange={() => onToggle(todo.id)}
          aria-label={`Tandai ${todo.teks} ${todo.selesai ? "belum selesai" : "selesai"}`}
        />
        <span className="teks">{todo.teks}</span>
      </label>
      <button
        className="hapus"
        onClick={() => onHapus(todo.id)}
        aria-label={`Hapus ${todo.teks}`}
        title="Hapus tugas"
      >
        Hapus
      </button>
    </li>
  );
}
