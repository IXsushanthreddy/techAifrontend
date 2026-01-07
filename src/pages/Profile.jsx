import Navbar from "../components/Navbar";

const Profile = () => {
  return (
    <>
      <Navbar />

      <div className="container mt-4">
        <h2>My Profile</h2>

        <div className="card p-4 shadow-sm" style={{ maxWidth: "400px" }}>
          <p><strong>Name:</strong> John Doe</p>
          <p><strong>Email:</strong> john@example.com</p>
          <p><strong>Role:</strong> Applicant</p>
        </div>
      </div>
    </>
  );
};

export default Profile;
