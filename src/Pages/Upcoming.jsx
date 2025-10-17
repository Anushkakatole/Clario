import React from 'react'
import { Link } from 'react-router-dom' 

function Upcoming() {
      // Example upcoming tasks
  const upcomingTasks = [
    { title: "Finish React project", date: "2025-10-07" },
    { title: "Team meeting", date: "2025-10-08" },
    { title: "Submit report", date: "2025-10-10" },
  ];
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
                        <h1 className="text-3xl font-bold pl-60 pt-30 mb-4">📅 Upcoming</h1>
                         {upcomingTasks.length === 0 ? (
        <p className="text-gray-500">No upcoming tasks!</p>
      ) : (
        <ul className="space-y-3">
          {upcomingTasks.map((task, index) => (
            <li
              key={index}
              className="p-4 bg-white rounded-md shadow hover:bg-gray-50 transition"
            >
              <div className="flex justify-between">
                <span className="font-medium">{task.title}</span>
                <span className="text-gray-500">{task.date}</span>
              </div>
            </li>
          ))}
        </ul>
      )}
                </div>
             
      </div>
  )
}

export default Upcoming
