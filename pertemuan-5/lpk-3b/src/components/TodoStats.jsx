export default function TodoStats({ todos }) {
  const belum = todos.filter((todo) => !todo.selesai).length;
  const selesai = todos.length - belum;

  return (
    <section className="stats" aria-live="polite">
      <span>{belum} tugas belum selesai</span>
      <span>{selesai} selesai</span>
    </section>
  );
}
