const express = require("express");
const fs = require("fs");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let tasks = [];

try {
  const data = fs.readFileSync(
    "./data/tasks.json",
    "utf8"
  );

  tasks = JSON.parse(data);
} catch (error) {
  tasks = [];
}
const saveTasks = () => {
  fs.writeFileSync(
    "./data/tasks.json",
    JSON.stringify(tasks, null, 2)
  );
};

app.get("/api/tasks", (req, res) => {
  res.json(tasks);
});

app.post("/api/tasks", (req, res) => {
  const newTask = {
  id: tasks.length + 1,
  title: req.body.title,
  dueDate: req.body.dueDate || "",
  completed: false,
};

  tasks.push(newTask);
  saveTasks();

  res.status(201).json(newTask);
});


app.patch("/api/tasks/:id", (req, res) => {
  const taskId = parseInt(req.params.id);

  const task = tasks.find(
    (task) => task.id === taskId
  );

  if (!task) {
    return res
      .status(404)
      .json({ message: "Task not found" });
  }

  task.completed = !task.completed;
  saveTasks();

  res.json(task);
});
const PORT = 5000;

app.delete("/api/tasks/:id", (req, res) => {
  const taskId = parseInt(req.params.id);

  tasks = tasks.filter(
    (task) => task.id !== taskId
  );
  saveTasks();
  

  res.json({
    message: "Task deleted successfully",
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});