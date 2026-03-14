import React, { useState } from "react";

function StudentProfile() {

  const [student, setStudent] = useState({
    name: "",
    email: "",
    phone: "",
    department: "",
    cgpa: "",
    skills: ""
  });

  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Profile Saved Successfully!");
  };

  return (
    <div>

      <h1>Student Profile</h1>

      <form
        onSubmit={handleSubmit}
        style={{
          maxWidth: "500px",
          marginTop: "20px",
          background: "white",
          padding: "20px",
          borderRadius: "8px",
          boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
        }}
      >

        <label>Name</label>
        <input
          type="text"
          name="name"
          value={student.name}
          onChange={handleChange}
          style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
        />

        <label>Email</label>
        <input
          type="email"
          name="email"
          value={student.email}
          onChange={handleChange}
          style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
        />

        <label>Phone</label>
        <input
          type="text"
          name="phone"
          value={student.phone}
          onChange={handleChange}
          style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
        />

        <label>Department</label>
        <input
          type="text"
          name="department"
          value={student.department}
          onChange={handleChange}
          style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
        />

        <label>CGPA</label>
        <input
          type="text"
          name="cgpa"
          value={student.cgpa}
          onChange={handleChange}
          style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
        />

        <label>Skills</label>
        <input
          type="text"
          name="skills"
          value={student.skills}
          onChange={handleChange}
          style={{ width: "100%", padding: "8px", marginBottom: "15px" }}
        />

        <button
          type="submit"
          style={{
            padding: "10px 20px",
            backgroundColor: "#2980b9",
            color: "white",
            border: "none",
            borderRadius: "5px"
          }}
        >
          Save Profile
        </button>

      </form>

    </div>
  );
}

export default StudentProfile;