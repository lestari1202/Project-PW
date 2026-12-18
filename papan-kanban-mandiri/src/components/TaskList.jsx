// src/components/TaskList.jsx
function TaskList({ tasks, onToggleTask, onDeleteTask }) {
  if (tasks.length === 0) {
    return <p className="kosong">Belum ada tugas pada kategori ini.</p>;
  }

  return (
    <ul className="daftar-tugas">
      {tasks.map((task) => (
        <li key={task.id} className="item-tugas">
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => onToggleTask(task.id)}
          />
          <span className={`judul-tugas ${task.completed ? "selesai" : ""}`}>
            {task.title}
          </span>
          <span className={`badge badge-${task.priority}`}>
            {task.priority}
          </span>
          <button
            className="tombol tombol-hapus"
            type="button"
            onClick={() => onDeleteTask(task.id)}
          >
            Hapus
          </button>
        </li>
      ))}
    </ul>
  );
}

export default TaskList;
