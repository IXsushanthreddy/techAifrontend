import { useState } from "react";
import Navbar from "../components/Navbar";

const CompanyCreateJob = () => {
  const [jobTitle, setJobTitle] = useState("");
  const [jd, setJd] = useState("");
  const [hiddenReq, setHiddenReq] = useState("");
  const [message, setMessage] = useState("");

  const handleCreate = () => {
    if (!jobTitle || !jd) {
      setMessage("Job title and JD are required");
      return;
    }

    // Frontend-only storage (simulation)
    console.log("Public JD:", jd);
    console.log("Hidden Requirements:", hiddenReq);

    setMessage("Job posted successfully");
  };

  return (
    <>
      <Navbar />

      <div className="container mt-4">
        <h2>Create Job</h2>

        {message && (
          <div className="alert alert-success">{message}</div>
        )}

        <div className="card p-4 shadow-sm">
          {/* Job Title */}
          <label className="form-label fw-bold">Job Title</label>
          <input
            className="form-control mb-3"
            placeholder="Frontend Developer"
            value={jobTitle}
            onChange={(e) => setJobTitle(e.target.value)}
          />

          {/* Public JD */}
          <label className="form-label fw-bold">
            Job Description (Visible to Applicants)
          </label>
          <textarea
            className="form-control mb-3"
            rows="5"
            placeholder="Enter job description..."
            value={jd}
            onChange={(e) => setJd(e.target.value)}
          />

          {/* Hidden Requirements */}
          <label className="form-label fw-bold text-danger">
            Hidden Requirements (Company Only)
          </label>
          <textarea
            className="form-control"
            rows="4"
            placeholder="Internal requirements (not visible to applicants)"
            value={hiddenReq}
            onChange={(e) => setHiddenReq(e.target.value)}
          />

          <button className="btn btn-primary mt-3" onClick={handleCreate}>
            Post Job
          </button>
        </div>
      </div>
    </>
  );
};

export default CompanyCreateJob;
