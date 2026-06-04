import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const API_URL =
    "https://task-manager-api-6168.onrender.com/api/tasks";

  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const response = await axios.get(API_URL);
      setTasks(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const addTask = async () => {
    if (!title.trim()) return;

    try {
      await axios.post(API_URL, {
        title,
        dueDate,
      });

      setTitle("");
      setDueDate("");

      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };

  const toggleTask = async (id) => {
    try {
      await axios.patch(`${API_URL}/${id}`);
      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };

  const deleteTask = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };

  const activeTasks = tasks.filter(
    (task) => !task.completed
  ).length;

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") {
      return !task.completed;
    }

    if (filter === "completed") {
      return task.completed;
    }

    return true;
  });

  return (
    <div
      style={{
        maxWidth: "700px",
        margin: "40px auto",
        padding: "20px",
        fontFamily: "Arial",
        backgroundColor: "#f4f4f4",
        borderRadius: "10px",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          color: "#333",
        }}
      >
        Task Manager
      </h1>

      <input
        type="text"
        placeholder="Enter task"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{
          padding: "10px",
          width: "100%",
          marginBottom: "10px",
          borderRadius: "5px",
          border: "1px solid #ccc",
          boxSizing: "border-box",
        }}
      />

      <div
        style={{
          display: "flex",
          gap: "10px",
          marginBottom: "15px",
        }}
      >
        <input
          type="date"
          value={dueDate}
          onChange={(e) =>
            setDueDate(e.target.value)
          }
          style={{
            padding: "10px",
            borderRadius: "5px",
            border: "1px solid #ccc",
          }}
        />

        <button
          onClick={addTask}
          style={{
            padding: "10px 15px",
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Add Task
        </button>
      </div>

      <div style={{ marginBottom: "15px" }}>
        <button
          onClick={() => setFilter("all")}
          style={{
            marginRight: "10px",
            padding: "8px 12px",
            borderRadius: "5px",
            border: "none",
            backgroundColor:
              filter === "all"
                ? "#007bff"
                : "#ddd",
            color:
              filter === "all"
                ? "white"
                : "black",
          }}
        >
          All
        </button>

        <button
          onClick={() => setFilter("active")}
          style={{
            marginRight: "10px",
            padding: "8px 12px",
            borderRadius: "5px",
            border: "none",
            backgroundColor:
              filter === "active"
                ? "#007bff"
                : "#ddd",
            color:
              filter === "active"
                ? "white"
                : "black",
          }}
        >
          Active
        </button>

        <button
          onClick={() => setFilter("completed")}
          style={{
            padding: "8px 12px",
            borderRadius: "5px",
            border: "none",
            backgroundColor:
              filter === "completed"
                ? "#007bff"
                : "#ddd",
            color:
              filter === "completed"
                ? "white"
                : "black",
          }}
        >
          Completed
        </button>
      </div>

      <div
        style={{
          marginBottom: "15px",
          fontWeight: "bold",
        }}
      >
        <p>Active Tasks: {activeTasks}</p>
        <p>Completed Tasks: {completedTasks}</p>
      </div>

      <hr />

      {filteredTasks.map((task) => (
        <div
          key={task.id}
          style={{
            backgroundColor:
              task.dueDate &&
              new Date(task.dueDate) <
                new Date() &&
              !task.completed
                ? "#ffe5e5"
                : "white",
            padding: "15px",
            marginTop: "10px",
            borderRadius: "8px",
            boxShadow:
              "0 2px 5px rgba(0,0,0,0.1)",
          }}
        >
          <h3>{task.title}</h3>

          <p>
            Due Date:{" "}
            {task.dueDate
              ? task.dueDate
              : "No due date"}
          </p>

          <p
            style={{
              color: task.completed
                ? "green"
                : "orange",
              fontWeight: "bold",
            }}
          >
            {task.completed
              ? "Completed"
              : "Not Completed"}
          </p>

          <button
            onClick={() =>
              toggleTask(task.id)
            }
            style={{
              backgroundColor: "green",
              color: "white",
              border: "none",
              padding: "8px 12px",
              borderRadius: "5px",
              cursor: "pointer",
              marginRight: "10px",
            }}
          >
            Toggle Complete
          </button>

          <button
            onClick={() =>
              deleteTask(task.id)
            }
            style={{
              backgroundColor: "red",
              color: "white",
              border: "none",
              padding: "8px 12px",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;