import React from "react";
import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div style={{
      width: "200px",
      backgroundColor: "#34495e",
      color: "white",
      height: "100vh",
      padding: "20px"
    }}>
      <h3>Menu</h3>

      <ul style={{listStyle:"none", padding:"0"}}>

        <li style={{margin:"15px 0"}}>
          <Link to="/" style={{color:"white", textDecoration:"none"}}>Dashboard</Link>
        </li>

        <li style={{margin:"15px 0"}}>
          <Link to="/profile" style={{color:"white", textDecoration:"none"}}>Profile</Link>
        </li>

        <li style={{margin:"15px 0"}}>
          <Link to="/jobs" style={{color:"white", textDecoration:"none"}}>Jobs</Link>
        </li>

      </ul>
    </div>
  );
}

export default Sidebar;