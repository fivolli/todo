function TodoItem({ todo, deleteTodo, toggleTodo }) {
    return (
      <li
        style={{
          listStyle: "none",
          padding: "8px",
          marginBottom: "8px",
          border: "1px solid #ddd",
          borderRadius: "4px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        
        }}
      >
        <span
          style={{
            textDecoration: todo.done ? "line-through" : "none"
          }}
        >
          {todo.text}
        </span>
  
        <div>
          <button
            onClick={() => toggleTodo(todo.id)}
            style={{
              marginRight: "6px",
              padding: "4px 8px",
              borderRadius: "4px",
              border: "none",
              backgroundColor: "blue",
              color: "white",
              cursor: "pointer"
            }}
          >
            Done
          </button>
  
          <button
            onClick={() => deleteTodo(todo.id)}
            style={{
              padding: "4px 8px",
              borderRadius: "4px",
              border: "none",
              backgroundColor: "red",
              color: "white",
              cursor: "pointer"
            }}
          >
            X
          </button>
        </div>
      </li>
    );
  }
  
  export default TodoItem;
  