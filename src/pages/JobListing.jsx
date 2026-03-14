import React, { useState } from "react";

function JobListing() {

  const jobs = [
    { company: "TCS", role: "Software Developer", location: "Kochi", salary: "6 LPA" },
    { company: "Infosys", role: "Frontend Developer", location: "Bangalore", salary: "5 LPA" },
    { company: "Wipro", role: "Data Analyst", location: "Hyderabad", salary: "4.5 LPA" },
    { company: "Accenture", role: "Backend Developer", location: "Chennai", salary: "6.5 LPA" }
  ];

  const [search, setSearch] = useState("");

  const filteredJobs = jobs.filter(job =>
    job.company.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>

      <h1>Job Listings</h1>

      {/* Search Bar */}
      <input
        type="text"
        placeholder="Search company..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "10px",
          width: "300px",
          marginTop: "10px",
          marginBottom: "20px"
        }}
      />

      {/* Job Cards */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(2,1fr)",
        gap: "20px"
      }}>

        {filteredJobs.map((job, index) => (
          <div key={index} style={{
            background: "white",
            padding: "20px",
            borderRadius: "8px",
            boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
          }}>

            <h3>{job.company}</h3>
            <p><b>Role:</b> {job.role}</p>
            <p><b>Location:</b> {job.location}</p>
            <p><b>Salary:</b> {job.salary}</p>

            <button style={{
              marginTop: "10px",
              padding: "8px 15px",
              backgroundColor: "#27ae60",
              color: "white",
              border: "none",
              borderRadius: "5px"
            }}>
              Apply
            </button>

          </div>
        ))}

      </div>

    </div>
  );
}

export default JobListing;