import React, { useState } from "react";
import "./Todo_Styles.css";

const TodoHtml = () => {
  const [tasks, setTasks] = useState([]);
  const [task, setTask] = useState("");
  const [difficulty, setDifficulty] = useState("Medium");
  const [startDate, setStartDate] = useState("");
  const [dueDate, setDueDate] = useState("");

  const AddTask = () => {
    if (!task) return alert("Task name required!");
    const newTask = { task, difficulty, startDate, dueDate, status: "Pending" };
    setTasks([...tasks, newTask]);
    clearForm();
  };

  const clearForm = () => {
    setTask("");
    setDifficulty("Medium");
    setStartDate("");
    setDueDate("");
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  const completeTask = (index) => {
    const updated = [...tasks];
    updated[index].status = "Completed";
    setTasks(updated);
  };

  const editTask = (index) => {
    const t = tasks[index];
    setTask(t.task);
    setDifficulty(t.difficulty);
    setStartDate(t.startDate);
    setDueDate(t.dueDate);

    // remove old row so user can re-add with changes
    setTasks(tasks.filter((_, i) => i !== index));
  };

  return (
    <div id="container">
      <h1>Todo List</h1>
      <hr />
      <br />
      <div id="inp_container">
        <input
          type="text"
          placeholder="Task Name"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
          <option value="Medium">Medium</option>
          <option value="Easy">Easy</option>
          <option value="Hard">Hard</option>
        </select>
        <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
        <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />

        <button id="btn" onClick={AddTask}>Add</button>
        <button onClick={clearForm}>Clear</button>
      </div>

      <div>
        <table id="table_">
          <thead>
            <tr>
              <th>Task Name</th>
              <th>Start Date</th>
              <th>Due Date</th>
              <th>Priority</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((t, index) => (
              <tr key={index}>
                <td>{t.task}</td>
                <td>{t.startDate}</td>
                <td>{t.dueDate}</td>
                <td>{t.difficulty}</td>
                <td>{t.status}</td>
                <td>
                  <button onClick={() => editTask(index)}>Edit</button>
                  <button onClick={() => deleteTask(index)}>Delete</button>
                  <button onClick={() => completeTask(index)}>Completed</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TodoHtml;
