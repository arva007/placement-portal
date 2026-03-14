import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar"
import Sidebar from "./components/Sidebar";
import StudentDashboard from "./pages/StudentDashboard";
import StudentProfile from "./pages/StudentProfile";
import JobListing from "./pages/JobListing";

function App() {
  return (
    <BrowserRouter>
    <Navbar/>
    <div
    style={{display:"flex"}}>
      <Sidebar />
      <div
      style={{padding:"20px",width:"100%"}}>
      <Routes>

        <Route path="/" element={<StudentDashboard />} />

        <Route path="/profile" element={<StudentProfile />} />

        <Route path="/jobs" element={<JobListing />} />

      </Routes>
      </div>
      </div>
    </BrowserRouter>
  );
}

export default App;