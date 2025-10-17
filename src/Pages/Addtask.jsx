import React, { useState } from "react";

function Addtask() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const handleAddTask = (e) => {
    e.preventDefault();
    if (task.trim() === "") return;
    setTasks([...tasks, task]);
    setTask(""); // clear input
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Add a New Task</h1>

      <form onSubmit={handleAddTask} className="flex mb-4">
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Enter task"
          className="flex-1 p-2 border border-gray-300 rounded-l-md focus:outline-none"
        />
        <button
          type="submit"
          className="px-4 bg-indigo-500 text-white rounded-r-md hover:bg-indigo-600"
        >
          Add
        </button>
      </form>

      <ul className="list-disc pl-5">
        {tasks.map((t, index) => (
          <li key={index} className="mb-2">
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Addtask;
