import React from 'react'
import { useState } from "react";
import { Link } from 'react-router-dom'

function Completed() {
      // Example completed tasks
  const [completedTasks, setCompletedTasks] = useState([
    "Finish React project",
    "Buy groceries",
    "Team meeting notes",
  ]);

  return (

    <div className='w-screen h-screen flex bg-yellow-100'>
      {/* Sidebar */}
      <div className="w-80 h-full bg-indigo-300 flex flex-col p-4">
        <h1 className="text-3xl font-semibold mb-6">Clario</h1>

        <Link to="/Addtask">
          <button className="w-full h-10 mb-2 hover:bg-blue-100 hover:scale-105 transition transform">
            + Add Task
          </button>
        </Link>

        <Link to="/search">
          <button className="w-full h-10 mb-2 hover:bg-blue-100 hover:scale-105 transition transform">
            Search
          </button>
        </Link>

        <Link to="/inbox">
          <button className="w-full h-10 mb-2 hover:bg-blue-200 hover:scale-105 transition transform">
            Inbox
          </button>
        </Link>

        <Link to="/Upcoming">
          <button className="w-full h-10 mb-2 hover:bg-blue-200 hover:scale-105 transition transform">
            Upcoming
          </button>
        </Link>



        <Link to="/Completed">
          <button className="w-full h-10 mb-2 hover:bg-blue-200 hover:scale-105 transition transform">
            Completed
          </button>
        </Link>
      </div>


    <div className="flex-1 bg-yellow-100 p-6 overflow-y-auto">      
         <h1 className="text-3xl font-bold mb-6">Completed Tasks</h1>

      {completedTasks.length === 0 ? (
        <p className="text-gray-500">No completed tasks yet!</p>
      ) : (
        <ul className="space-y-3">
          {completedTasks.map((task, index) => (
            <li
              key={index}
              className="p-4 bg-green-100 rounded-md shadow line-through text-gray-700"
            >
              {task}
            </li>
          ))}
        </ul>
      )}

        </div>
    </div>
  )
}

export default Completed
