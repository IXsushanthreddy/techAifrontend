import Navbar from "../components/Navbar";

const CompanyApplicantView = () => {
  // Dummy applicant data
  const applicant = {
    name: "John Doe",
    email: "john@example.com",
    skills: ["React", "JavaScript", "HTML", "CSS"],
  };

  // Job + hidden requirements (company only)
  const job = {
    title: "Frontend Developer",
    publicJD: "Looking for a frontend developer with React experience.",
    requiredSkills: ["React", "JavaScript", "HTML"],
    hiddenRequirements: ["2+ years experience", "Immediate joiner"],
  };

  // 🔹 Base matching (resume vs JD)
  const matchedSkills = job.requiredSkills.filter(skill =>
    applicant.skills.includes(skill)
  );

  const baseScore = Math.round(
    (matchedSkills.length / job.requiredSkills.length) * 100
  );

  // 🔒 Hidden requirement logic (company only)
  let hiddenBonus = 0;
  let hiddenEvaluation = [];

  // Dummy evaluation logic
  if (job.hiddenRequirements.includes("2+ years experience")) {
    hiddenBonus += 10;
    hiddenEvaluation.push("✔ Experience requirement met (+10%)");
  }

  if (job.hiddenRequirements.includes("Immediate joiner")) {
    hiddenBonus -= 5;
    hiddenEvaluation.push("✖ Immediate joiner not available (−5%)");
  }

  const finalCompanyScore = Math.min(baseScore + hiddenBonus, 100);

  return (
    <>
      <Navbar />

      <div className="container mt-4">
        <h2>Applicant Evaluation (Company View)</h2>

        {/* Applicant Info */}
        <div className="card p-4 shadow-sm mb-4">
          <h4>{applicant.name}</h4>
          <p><strong>Email:</strong> {applicant.email}</p>
        </div>

        {/* Scores */}
        <div className="card p-4 shadow-sm mb-4">
          <h5>Match Scores</h5>
          <p>
            <strong>Base Match Score (Resume vs JD):</strong>{" "}
            {baseScore}%
          </p>
          <p className="text-success fw-bold">
            Final Company Score (with hidden requirements):{" "}
            {finalCompanyScore}%
          </p>
        </div>

        {/* Matching Skills */}
        <div className="card p-4 shadow-sm mb-4">
          <h5 className="text-success">Matched Skills</h5>
          <ul>
            {matchedSkills.map((skill, i) => (
              <li key={i}>{skill}</li>
            ))}
          </ul>
        </div>

        {/* Hidden Requirements Evaluation */}
        <div className="card p-4 shadow-sm border-danger">
          <h5 className="text-danger">
            Hidden Requirements Evaluation (Company Only)
          </h5>
          <ul>
            {hiddenEvaluation.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
};

export default CompanyApplicantView;
