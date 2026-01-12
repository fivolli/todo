import { useState } from "react";
import TodoForm from "./components/ToDoForm";
import TodoList from "./components/ToDoList";

function App() {
  const [todos, setTodos] = useState([]);

  function addTodo(text) {
    setTodos([
      ...todos,
      { id: Date.now(), text: text, done: false }
    ]);
  }

  function deleteTodo(id) {
    setTodos(todos.filter(todo => todo.id !== id));
  }

  function toggleTodo(id) {
    setTodos(
      todos.map(todo =>
        todo.id === id
          ? { ...todo, done: !todo.done }
          : todo
      )
    );
  }

  return (
    <div
      style={{
        maxWidth: "420px",
        margin: "50px auto",
        padding: "20px",
        fontFamily: "Arial",
        border: "1px solid #ddd",
        borderRadius: "8px"
      }}
    >
      <h2 style={{ textAlign: "center" }}>ToDo List</h2>

      <TodoForm addTodo={addTodo} />
      <TodoList
        todos={todos}
        deleteTodo={deleteTodo}
        toggleTodo={toggleTodo}
      />
    </div>
  );
}

export default App;
