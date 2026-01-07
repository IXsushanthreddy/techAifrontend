import { useState } from "react";
import Navbar from "../components/Navbar";

const EnterJD = () => {
  const [jdText, setJdText] = useState("");
  const [message, setMessage] = useState("");

  const handleSaveJD = () => {
    if (!jdText.trim()) {
      setMessage("Please enter Job Description");
      return;
    }

    setMessage("Job Description saved successfully");
  };

  return (
    <>
      <Navbar />

      <div className="container mt-4">
        <h2>Enter Job Description</h2>

        {message && (
          <div className="alert alert-info">
            {message}
          </div>
        )}

        <div className="card p-4 shadow-sm">
          <label className="form-label fw-bold">
            Job Description
          </label>

          <textarea
            className="form-control"
            rows="8"
            placeholder="Paste job description here..."
            value={jdText}
            onChange={(e) => setJdText(e.target.value)}
          />

          <button
            className="btn btn-primary mt-3"
            onClick={handleSaveJD}
          >
            Save JD
          </button>
        </div>
      </div>
    </>
  );
};

export default EnterJD;
