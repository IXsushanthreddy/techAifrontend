import Navbar from "../components/Navbar";

const MatchResult = () => {
  // Dummy match data (frontend only)
  const matchPercentage = 72;

  const matchedSkills = ["React", "JavaScript", "HTML", "CSS"];
  const missingSkills = ["Node.js", "SQL", "Docker"];

  return (
    <>
      <Navbar />

      <div className="container mt-4">
        <h2 className="mb-4">Resume – JD Match Result</h2>

        {/* Match Percentage */}
        <div className="card p-4 shadow-sm mb-4 text-center">
          <h4>Match Score</h4>
          <h1 className="text-success">{matchPercentage}%</h1>
          <p className="text-muted">
            This score represents how well your resume matches the job description.
          </p>
        </div>

        <div className="row">
          {/* Matching Skills */}
          <div className="col-md-6 mb-4">
            <div className="card p-3 shadow-sm">
              <h5 className="text-success">Matching Skills</h5>
              <ul>
                {matchedSkills.map((skill, index) => (
                  <li key={index}>{skill}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Missing Skills */}
          <div className="col-md-6 mb-4">
            <div className="card p-3 shadow-sm">
              <h5 className="text-danger">Missing Skills</h5>
              <ul>
                {missingSkills.map((skill, index) => (
                  <li key={index}>{skill}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default MatchResult;
