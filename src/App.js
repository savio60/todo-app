import { useState, useEffect } from "react";

function App() {
  const [task, setTask] = useState("");
  const [time, setTime] = useState("");
  const [todos, setTodos] = useState([]);

  const addTask = () => {
    if (!task || !time) return;

    const newTask = {
      id: Date.now(),
      text: task,
      time: time,
      reminded: false,
    };

    setTodos([...todos, newTask]);
    setTask("");
    setTime("");
  };

  const deleteTask = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();

      setTodos((prevTodos) =>
        prevTodos.map((todo) => {
          const reminderTime = new Date(todo.time);

          if (
            now >= reminderTime &&
            !todo.reminded
          ) {
            alert(`Reminder: ${todo.text}`);

            return {
              ...todo,
              reminded: true,
            };
          }

          return todo;
        })
      );
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      style={{
        padding: "40px",
        fontFamily: "Arial",
      }}
    >
      <h1>Reminder Todo App</h1>

      <input
        type="text"
        placeholder="Enter task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        style={{
          padding: "10px",
          marginRight: "10px",
        }}
      />

      <input
        type="datetime-local"
        value={time}
        onChange={(e) => setTime(e.target.value)}
        style={{
          padding: "10px",
          marginRight: "10px",
        }}
      />

      <button
        onClick={addTask}
        style={{
          padding: "10px 20px",
        }}
      >
        Add Reminder
      </button>

      <ul style={{ marginTop: "30px" }}>
        {todos.map((todo) => (
          <li
            key={todo.id}
            style={{
              marginBottom: "15px",
            }}
          >
            <strong>{todo.text}</strong>

            <br />

            Reminder Time:
            {" "}
            {new Date(todo.time).toLocaleString()}

            <br />

            Status:
            {" "}
            {todo.reminded ? "Done" : "Pending"}

            <br />

            <button
              onClick={() => deleteTask(todo.id)}
              style={{
                marginTop: "5px",
              }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
