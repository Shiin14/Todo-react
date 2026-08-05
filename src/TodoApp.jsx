import { useState } from "react";
import "./App.css";

function TodoApp() {
  // State untuk menyimpan daftar todo
  const [todos, setTodos] = useState([]);

  // State untuk menyimpan isi input
  const [text, setText] = useState("");

  // Menambah todo
  const addTodo = (e) => {
    e.preventDefault();

    if (text.trim() === "") return;

    const newTodo = {
      id: Date.now(),
      text: text,
      completed: false,
    };

    setTodos([...todos, newTodo]);
    setText("");
  };

  // Mengubah status selesai
  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  // Menghapus todo
  const deleteTodo = (id) => {
    setTodos(
      todos.filter((todo) => todo.id !== id)
    );
  };

  return (
    <div className="container">
      <h1>Todo List</h1>

      <form onSubmit={addTodo}>
        <input
          type="text"
          placeholder="Masukkan todo..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <button type="submit">
          Tambah
        </button>
      </form>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(todo.id)}
            />

            <span className={todo.completed ? "done" : ""}>
              {todo.text}
            </span>

            <button onClick={() => deleteTodo(todo.id)}>
              Hapus
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoApp;