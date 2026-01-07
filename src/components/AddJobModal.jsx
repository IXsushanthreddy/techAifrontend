import { useState } from "react";

const AddJobModal = ({ onAdd }) => {
  const [role, setRole] = useState("");
  const [jd, setJd] = useState("");

  const handleSubmit = () => {
    if (!role || !jd) return;
    onAdd({ role, jd });
    setRole("");
    setJd("");
  };

  return (
    <div className="modal fade" id="addJobModal">
      <div className="modal-dialog modal-lg">
        <div className="modal-content">
          <div className="modal-header">
            <h5>Add Job Description</h5>
            <button className="btn-close" data-bs-dismiss="modal"></button>
          </div>

          <div className="modal-body">
            <input
              className="form-control mb-3"
              placeholder="Job Role"
              value={role}
              onChange={e => setRole(e.target.value)}
            />
            <textarea
              className="form-control"
              rows="5"
              placeholder="Enter Job Description"
              value={jd}
              onChange={e => setJd(e.target.value)}
            />
          </div>

          <div className="modal-footer">
            <button className="btn btn-primary" onClick={handleSubmit} data-bs-dismiss="modal">
              Post Job
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddJobModal;
