import { useState } from "react";
import "./App.css";

interface Todo {
  id: number;
  title: string;
  isDone: boolean;
}

function App() {
  // Store all Todo items
  const [todos, setTodos] = useState<Todo[]>([]);

  // Store the text currently typed in the input
  const [title, setTitle] = useState("");

  // Store the ID of the Todo currently being edited
  const [editingId, setEditingId] = useState<number | null>(null);

  // =========================
  // CREATE
  // =========================
  const addTodo = () => {
    // Don't allow empty Todo
    if (title.trim() === "") {
      return;
    }

    const newTodo: Todo = {
      id: Date.now(),
      title: title,
      isDone: false,
    };

    setTodos([...todos, newTodo]);

    // Clear input after adding
    setTitle("");
  };

  // =========================
  // UPDATE
  // =========================
  const toggleTodo = (id: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, isDone: !todo.isDone }
          : todo
      )
    );
  };

  const editTodo = (id: number) => {
    const todo = todos.find((todo) => todo.id === id);

    if (todo) {
      setTitle(todo.title);
      setEditingId(id);
    }
  };

  const updateTodo = () => {
    if (title.trim() === "" || editingId === null) {
      return;
    }

    setTodos(
      todos.map((todo) =>
        todo.id === editingId
          ? { ...todo, title: title }
          : todo
      )
    );

    setTitle("");
    setEditingId(null);
  };

  // =========================
  // DELETE
  // =========================
  const deleteTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  // =========================
  // READ + DISPLAY
  // =========================
  return (
    <div className="app">
      <div className="todo-container">
        <h1>Todo List</h1>

        <div className="input-section">
          <input
            type="text"
            placeholder="Enter your Todo..."
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />

          {editingId === null ? (
            <button onClick={addTodo}>Add</button>
          ) : (
            <button onClick={updateTodo}>Update</button>
          )}
        </div>

        <div className="todo-list">
          {todos.length === 0 ? (
            <p className="empty">
              No Todo yet.
            </p>
          ) : (
            todos.map((todo) => (
              <div
                className={`todo-item ${
                  todo.isDone ? "completed" : ""
                }`}
                key={todo.id}
              >
                <input
                  type="checkbox"
                  checked={todo.isDone}
                  onChange={() => toggleTodo(todo.id)}
                />

                <span>{todo.title}</span>

                <div className="actions">
                  <button onClick={() => editTodo(todo.id)}>
                    Edit
                  </button>

                  <button
                    className="delete"
                    onClick={() => deleteTodo(todo.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default App;