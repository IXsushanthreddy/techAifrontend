import { useContext, useState } from "react";
import Navbar from "../components/Navbar";
import { ResumeContext } from "../context/ResumeContext";
import { useNavigate } from "react-router-dom";

const UploadResume = () => {
  const { setResumeContent } = useContext(ResumeContext);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleUpload = (e) => {
    e.preventDefault();

    // 🔹 Simulated extracted resume content
    const extractedText = `
<h3>John Doe</h3>
<p>Email: john@example.com</p>

<h4>Professional Summary</h4>
<p>Experienced frontend developer skilled in React and Bootstrap.</p>

<h4>Skills</h4>
<ul>
  <li>React</li>
  <li>JavaScript</li>
  <li>SQL</li>
</ul>
    `;

    // ✅ Store resume in context
    setResumeContent(extractedText);

    setMessage("Resume uploaded successfully");

  };

  return (
    <>
      <Navbar />

      <div className="container mt-4">
        <h2>Upload Resume</h2>

        {message && (
          <div className="alert alert-success">
            {message}
          </div>
        )}

        <form onSubmit={handleUpload}>
          <input type="file" className="form-control mb-3" />
          <button className="btn btn-primary">
            Upload Resume
          </button>
        </form>
      </div>
    </>
  );
};

export default UploadResume;
