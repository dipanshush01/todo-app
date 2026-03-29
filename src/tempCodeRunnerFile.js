import React, { useState, useEffect } from "react";
import "./App.css";

export default function App() {
  const [text, setText] = useState("");
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("all");
  const [dark, setDark] = useState(false);
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("todos"));
    const theme = JSON.parse(localStorage.getItem("dark"));
    if (saved) setTodos(saved);
    if (theme !== null) setDark(theme);
  }, []);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
    localStorage.setItem("dark", JSON.stringify(dark));
  }, [todos, dark]);

  const addTodo = () => {
    if (!text.trim()) {
      alert("Task cannot be empty!");
      return;
    }

    if (editId) {
      setTodos(
        todos.map((t) =>
          t.id === editId ? { ...t, text } : t
        )
      );
      setEditId(null);
    } else {
      const newTodo = {
        id: Date.now(),
        text,
        completed: false,
        date: new Date().toLocaleDateString(),
        priority: "Medium",
      };
      setTodos([newTodo, ...todos]);
    }

    setText("");
  };

  const handleEdit = (todo) => {
    setText(todo.text);
    setEditId(todo.id);
  };

  const deleteTodo = (id) => {
    if (window.confirm("Delete this task?")) {
      setTodos(todos.filter((t) => t.id !== id));
    }
  };

  const toggleComplete = (id) => {
    setTodos(
      todos.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  const filteredTodos = todos
    .filter((t) => {
      if (filter === "completed") return t.completed;
      if (filter === "pending") return !t.completed;
      return true;
    })
    .filter((t) => t.text.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className={dark ? "container dark" : "container"}>
      <div className="card">
        <h1 className="title">🚀 Todo App</h1>

        <div className="top-bar">
          <button onClick={() => setDark(!dark)} className="toggle">
            {dark ? "☀ Light" : "🌙 Dark"}
          </button>

          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter task..."
          />

          <button onClick={addTodo}>
            {editId ? "Update" : "Add"}
          </button>
        </div>

        <input
          className="search"
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="filters">
          {["all", "completed", "pending"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={filter === f ? "active" : ""}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="list">
          {filteredTodos.map((todo) => (
            <div key={todo.id} className="todo">
              <div>
                <p className={todo.completed ? "done" : ""}>
                  {todo.text}
                </p>
                <span>{todo.date}</span>
              </div>

              <div className="actions">
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleComplete(todo.id)}
                />
                <button onClick={() => handleEdit(todo)}>✏️</button>
                <button onClick={() => deleteTodo(todo.id)}>❌</button>
              </div>
            </div>
          ))}
        </div>

        <p className="footer">
          Tasks Left: {todos.filter((t) => !t.completed).length}
        </p>
      </div>
    </div>
  );
}
