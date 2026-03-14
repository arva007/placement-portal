import React from "react";

function Navbar() {
  return (
    <div style={{
      height: "60px",
      backgroundColor: "#2c3e50",
      color: "white",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0 20px"
    }}>
      <h2>Placement Portal</h2>
      <p>Student</p>
    </div>
  );
}

export default Navbar;