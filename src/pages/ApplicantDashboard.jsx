import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";


const ApplicantDashboard = () => {
  return (
    <>
      <Navbar />

      <div className="container mt-4">
        <h2 className="mb-4">Applicant Dashboard</h2>
        {/* Enter Job Description Card */}
        <div className="col-md-6 mb-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title">Enter Job Description</h5>
              <p className="card-text">
                Paste the job description you want to match with your resume.
              </p>
              <Link to="/enter-jd" className="btn btn-primary">
                Enter JD
              </Link>
            </div>
          </div>
        </div>

        <div className="row">
          {/* Upload Resume Card */}
          <div className="col-md-6 mb-4">
            <div className="card shadow-sm">
              <div className="card-body">
                <h5 className="card-title">Upload Resume</h5>
                <p className="card-text">
                  Upload your resume in PDF format to get matched with jobs.
                </p>

                {/* ✅ CHANGED HERE */}
                <Link to="/upload-resume" className="btn btn-primary">
                  Upload Resume
                </Link>
              </div>
            </div>
          </div>
          {/* Match Result Card */}
          <div className="col-md-6 mb-4">
            <div className="card shadow-sm">
              <div className="card-body">
                <h5 className="card-title">Resume–JD Match</h5>
                <p className="card-text">
                  See how well your resume matches the job description.
                </p>
                <Link to="/match-result" className="btn btn-success">
                  View Match Result
                </Link>
              </div>
            </div>
          </div>

        </div>
      </div>
    </>
  );
};

export default ApplicantDashboard;
