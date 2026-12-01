import { useState, useEffect } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import TodoStats from "./components/TodoStats";
import "./App.css";

const STORAGE_KEY = "todos";

// Membaca data tersimpan. Dipakai sebagai initial state (lazy initializer)
// agar data terbaca SEBELUM render pertama.
function muat() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [todos, setTodos] = useState(muat);

  // Simpan ke localStorage setiap kali todos berubah
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  const tambah = (teks) => {
    setTodos([...todos, { id: Date.now(), teks, selesai: false }]);
  };

  const hapus = (id) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  const toggle = (id) => {
    setTodos(
      todos.map((t) => (t.id === id ? { ...t, selesai: !t.selesai } : t))
    );
  };

  return (
    <div className="app">
      <h1>📝 To-Do List React</h1>
      <TodoForm onTambah={tambah} />
      <TodoStats todos={todos} />
      <TodoList todos={todos} onHapus={hapus} onToggle={toggle} />
    </div>
  );
}
