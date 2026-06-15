import { useState } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([
    {
      id: 1,
      text: "Deployment React ke Vercel",
      completed: false,
    },
    {
      id: 2,
      text: "Revisi Laporan Basis Data",
      completed: true,
    },
  ]);

  const addTask = () => {
    if (task.trim() === "") return;

    const newTask = {
      id: Date.now(),
      text: task,
      completed: false,
    };

    setTasks([...tasks, newTask]);
    setTask("");
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((item) =>
        item.id === id
          ? { ...item, completed: !item.completed }
          : item
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((item) => item.id !== id));
  };

  const completedTasks = tasks.filter(
    (item) => item.completed
  ).length;

  const progress =
    tasks.length === 0
      ? 0
      : Math.round((completedTasks / tasks.length) * 100);

  return (
    <div className="container">
      <div className="card">
        <h1>📚 Student Task Manager</h1>

        <p className="subtitle">
          Kelola tugas kuliah menggunakan React.js
        </p>

        <div className="input-section">
          <input
            type="text"
            placeholder="Masukkan tugas..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />

          <button onClick={addTask}>
            Tambah
          </button>
        </div>

        <div className="stats">
          <div className="stat-box">
            <h3>{tasks.length}</h3>
            <p>Total Tugas</p>
          </div>

          <div className="stat-box">
            <h3>{completedTasks}</h3>
            <p>Selesai</p>
          </div>
        </div>

        <div className="progress-section">
          <div className="progress-header">
            <span>Progress Penyelesaian</span>
            <span>{progress}%</span>
          </div>

          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        <ul className="task-list">
          {tasks.map((item) => (
            <li key={item.id}>
              <span
                className={
                  item.completed ? "completed" : ""
                }
                onClick={() => toggleTask(item.id)}
              >
                {item.completed ? "✅ " : "📌 "}
                {item.text}
              </span>

              <button
                className="delete-btn"
                onClick={() => deleteTask(item.id)}
              >
                Hapus
              </button>
            </li>
          ))}
        </ul>

        <footer className="footer">
          <p>React.js • GitHub • Vercel</p>
          <small>
            Pemrograman Web Lanjut - Semester 4
          </small>
        </footer>
      </div>
    </div>
  );
}

export default App;