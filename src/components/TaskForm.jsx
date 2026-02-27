import { useState } from "react";
import API from "../api/axios";

function TaskForm({ onTaskCreated }) {
  const [title, setTitle] = useState("");
  const [deadline, setDeadline] = useState("");
  const [priority, setPriority] = useState("Medium");

  const handleSubmit = async (e) => {
    e.preventDefault();

    let formattedDeadline = null;

    if (deadline) {
      formattedDeadline = new Date(deadline).toISOString();
    }

    await API.post("/tasks", {
      title,
      deadline: formattedDeadline,
      priority
    });

    setTitle("");
    setDeadline("");
    setPriority("Medium");

    onTaskCreated();
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginTop: "30px" }}>
      <h3>Create Task</h3>

      <input
        type="text"
        placeholder="Task Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <input
        type="datetime-local"
        value={deadline}
        onChange={(e) => setDeadline(e.target.value)}
      />

      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
      >
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>

      <button type="submit">Add Task</button>
    </form>
  );
}

export default TaskForm;
