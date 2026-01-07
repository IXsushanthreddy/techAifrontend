import { useState } from "react";

const JobCard = ({ job, onClose }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className="card shadow-sm h-100"
      style={{
        height: "300px",        // 🔒 FIXED HEIGHT
        borderRadius: "12px"
      }}
    >
      <div className="card-body d-flex flex-column">
        
        {/* Role */}
        <h4 className="text-primary fw-bold text-capitalize">
          {job.role}
        </h4>

        {/* JD (fixed space) */}
        <p
          className="text-muted"
          style={{
            flexGrow: 1,
            overflow: "hidden",
            display: "-webkit-box",
            WebkitLineClamp: expanded ? "unset" : 3,
            WebkitBoxOrient: "vertical"
          }}
        >
          {job.jd}
        </p>

        {/* Actions pinned to bottom */}
        <div className="d-flex justify-content-between align-items-center mt-auto">
          <button
            className="btn btn-link p-0"
            onClick={() => setExpanded(!expanded)}
          >
            {expanded ? "Read Less" : "Read More"}
          </button>

          {job.isOpen && (
            <button
              className="btn btn-outline-danger btn-sm"
              onClick={() => onClose(job.id)}
            >
              Close Job
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default JobCard;
