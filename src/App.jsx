import './App.css';
import { Routes, Route } from "react-router-dom";
import Home from './Pages/Home.jsx';      // First page
import Front from './Pages/Front.jsx';    // Layout with sidebar
import Inbox from './Pages/Inbox.jsx';   
import Addtask from './Pages/addtask.jsx'; // Add Task page 
import Upcoming from './Pages/Upcoming.jsx'; // Upcoming page 
import Completed from './Pages/Completed.jsx'; // Completed page
import Search from "./Pages/Search.jsx";

function App() {
  return (
    <div className="w-screen h-screen">
      <Routes>
        {/* Landing page */}
        <Route path="/" element={<Home />} />

        {/* Front layout with sidebar */}
        <Route path="/front" element={<Front />}/>
        <Route path="inbox" element={<Inbox />} />
        <Route path="addtask" element={<Addtask />} />
        <Route path="upcoming" element={<Upcoming />} />
        <Route path="completed" element={<Completed />} />
        <Route path="search" element={<Search />} />
      </Routes>
    </div>
  );
}

export default App;
