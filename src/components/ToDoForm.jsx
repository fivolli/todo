import { useState } from "react";

function TodoForm({ addTodo }) {
  const [text, setText] = useState("");

  function handleAdd() {
    if (text === "") return;
    addTodo(text);
    setText("");
  }

  return (
    <div style={{ display: "flex", marginBottom: "20px" }}>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Введите задачу"
        style={{
          flex: 1,
          padding: "8px",
          borderRadius: "4px",
          border: "1px solid"
        }}
      />
      <button
        onClick={handleAdd}
        style={{
          marginLeft: "8px",
          padding: "8px 12px",
          borderRadius: "4px",
          border: "none",
          backgroundColor: "#4caf50",
          color: "white",
          cursor: "pointer"
        }}
      >
        Добавить
      </button>
    </div>
  );
}

export default TodoForm;
