import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Frontend-only logout
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-dark bg-dark px-4">
      <Link className="navbar-brand" to="/applicant-dashboard">
        AI Resume Matcher
      </Link>

      <div className="d-flex align-items-center gap-3">
        {/* Profile Button */}
        <Link
          to="/profile"
          className="btn btn-outline-light btn-sm"
        >
          Profile
        </Link>

        {/* Logout Button */}
        <button
          className="btn btn-danger btn-sm"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
