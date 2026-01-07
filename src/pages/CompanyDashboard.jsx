import { useState, useEffect } from "react";
import JobCard from "../components/JobCard";
import AddJobModal from "../components/AddJobModal";

const CompanyDashboard = () => {

  // Load jobs from localStorage
  const [jobs, setJobs] = useState(() => {
    const savedJobs = localStorage.getItem("companyJobs");
    return savedJobs ? JSON.parse(savedJobs) : [];
  });

  const [search, setSearch] = useState("");

  // Save jobs to localStorage whenever jobs change
  useEffect(() => {
    localStorage.setItem("companyJobs", JSON.stringify(jobs));
  }, [jobs]);

  const addJob = ({ role, jd }) => {
    setJobs(prevJobs => [
      ...prevJobs,
      { id: Date.now(), role, jd, isOpen: true }
    ]);
  };

  const closeJob = (id) => {
    setJobs(prevJobs =>
      prevJobs.map(job =>
        job.id === id ? { ...job, isOpen: false } : job
      )
    );
  };

  const filteredJobs = jobs.filter(job =>
    job.role.toLowerCase().includes(search.toLowerCase()) ||
    job.jd.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container mt-4">

      {/* Top Bar */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <input
          className="form-control w-50"
          placeholder="Search jobs..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <button
          className="btn btn-success"
          data-bs-toggle="modal"
          data-bs-target="#addJobModal"
        >
          + Add Job
        </button>
      </div>

      {/* Job Cards */}
      {filteredJobs.length === 0 ? (
        <p className="text-muted">No jobs posted yet.</p>
      ) : (
        <div className="row g-4">
          {filteredJobs.map(job => (
            <div key={job.id} className="col-sm-12 col-md-6 col-lg-4">
              <JobCard job={job} onClose={closeJob} />
            </div>
          ))}
        </div>
      )}

      {/* Add Job Modal */}
      <AddJobModal onAdd={addJob} />
    </div>
  );
};

export default CompanyDashboard;
