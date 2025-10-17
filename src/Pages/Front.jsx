import React from "react";
import { Link } from "react-router-dom";


function Front() {
  return (
    <div className="w-screen h-screen flex">
      {/* Sidebar */}
      <div className="w-80 h-full bg-indigo-300 flex flex-col p-4">
        <h1 className="text-3xl font-semibold mb-6">Clario</h1>

        <Link to="/Addtask">
          <button className="w-full h-10 mb-2 hover:bg-blue-100 hover:scale-105 transition transform">
            + Add Task
          </button>
        </Link>

        <Link to="/Search">
          <button className="w-full h-10 mb-2 hover:bg-blue-100 hover:scale-105 transition transform">
            Search
          </button>
        </Link>

        <Link to="/Inbox">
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

      {/* Main content area */}
      <div className="flex-1 bg-yellow-100 p-6 overflow-y-auto">
        <h1>hey</h1>
      </div>
    </div>
  );
}

export default Front;
