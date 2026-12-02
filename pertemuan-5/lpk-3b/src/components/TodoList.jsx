import TodoItem from "./TodoItem";

export default function TodoList({ todos, onHapus, onToggle }) {
  if (todos.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">✓</div>
        <h2>Belum ada tugas</h2>
        <p>Tambahkan tugas pertamamu melalui kolom di atas.</p>
      </div>
    );
  }

  return (
    <ul className="list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onHapus={onHapus}
          onToggle={onToggle}
        />
      ))}
    </ul>
  );
}
