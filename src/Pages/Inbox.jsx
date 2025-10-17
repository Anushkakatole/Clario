import React from 'react'
import { Link } from 'react-router-dom'

function Inbox() {
  return (
    <div className='w-screen h-screen flex'>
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
                      <h1 className="text-3xl font-bold pl-60 pt-30 mb-4">📥 Inbox</h1>
               <div className="w-70 h-40 ml-150 mt-40 flex flex-col justify-center items-center  rounded-lg">
                        <img src="inbox1.png" alt="" className="object-cover" />
                        <h1 className="text-xl">Capture Now, Plan later!</h1>
                        <p className="text-sm mt-3 ml-10 text-gray-600">Think of it, note it, forget it — Inbox  remembers for you.</p>

                        <Link to="/addtask">
                        <button className='bg-blue-500 text-white py-2 px-4 mt-5 rounded'>Add Task</button> </Link>
                        </div>
                </div>
     </div>
  )
}

export default Inbox
