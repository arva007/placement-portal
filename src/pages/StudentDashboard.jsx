import React from "react";

function StudentDashboard() {

  const jobs = [
    { company: "TCS", role: "Software Developer", salary: "6 LPA" },
    { company: "Infosys", role: "Frontend Developer", salary: "5 LPA" },
    { company: "Wipro", role: "Data Analyst", salary: "4.5 LPA" }
  ];

  return (
    <div>

      <h1>Student Dashboard</h1>
      <p>Welcome back! Check your placement updates.</p>

      {/* Dashboard Cards */}
      <div style={{
        display: "flex",
        gap: "20px",
        marginTop: "20px"
      }}>

        <div style={{
          background: "#3498db",
          color: "white",
          padding: "20px",
          borderRadius: "8px",
          width: "150px",
          textAlign: "center"
        }}>
          <h2>25</h2>
          <p>Total Jobs</p>
        </div>

        <div style={{
          background: "#2ecc71",
          color: "white",
          padding: "20px",
          borderRadius: "8px",
          width: "150px",
          textAlign: "center"
        }}>
          <h2>5</h2>
          <p>Applied Jobs</p>
        </div>

        <div style={{
          background: "#e67e22",
          color: "white",
          padding: "20px",
          borderRadius: "8px",
          width: "150px",
          textAlign: "center"
        }}>
          <h2>2</h2>
          <p>Shortlisted</p>
        </div>

      </div>

      {/* Recent Jobs */}
      <div style={{
        marginTop: "40px",
        background: "white",
        padding: "20px",
        borderRadius: "8px"
      }}>

        <h2>Recent Job Listings</h2>

        <table width="100%" style={{ marginTop: "15px" }}>

          <thead>
            <tr style={{ textAlign: "left" }}>
              <th>Company</th>
              <th>Role</th>
              <th>Salary</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {jobs.map((job, index) => (
              <tr key={index}>
                <td>{job.company}</td>
                <td>{job.role}</td>
                <td>{job.salary}</td>
                <td>
                  <button style={{
                    padding: "6px 12px",
                    backgroundColor: "#2980b9",
                    color: "white",
                    border: "none",
                    borderRadius: "4px"
                  }}>
                    Apply
                  </button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>

      </div>

    </div>
  );
}

export default StudentDashboard;