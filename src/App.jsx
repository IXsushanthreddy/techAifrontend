import { Routes, Route } from "react-router-dom";
import MatchResult from "./pages/MatchResult";

import Login from "./pages/Login";
import Register from "./pages/Register";
import ApplicantDashboard from "./pages/ApplicantDashboard";
import CompanyDashboard from "./pages/CompanyDashboard";
import UploadResume from "./pages/UploadResume";
import EnterJD from "./pages/EnterJD";
import Profile from "./pages/Profile";

function App() {
  return (
    <Routes>
      <Route path="/enter-jd" element={<EnterJD />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/" element={<Login />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/match-result" element={<MatchResult />} />
      <Route path="/applicant-dashboard" element={<ApplicantDashboard />} />
      <Route path="/company-dashboard" element={<CompanyDashboard />} />
      <Route path="/upload-resume" element={<UploadResume />} />
    </Routes>
  );
}

export default App;
