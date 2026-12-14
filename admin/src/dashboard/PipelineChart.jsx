import { Link } from "react-router-dom";

const STATUS_ORDER = [
  "new",
  "contacted",
  "qualified",
  "proposal",
  "won",
  "lost",
];

export default function PipelineChart({ counts = {}, total = 0 }) {
  const max = Math.max(...STATUS_ORDER.map((status) => counts[status] || 0), 1);

  return (
    <div className="admin-pipeline-list">
      {STATUS_ORDER.map((status) => {
        const count = counts[status] || 0;
        const share = total > 0 ? Math.round((count / total) * 100) : 0;

        return (
          <Link
            key={status}
            to={`/enquiries?status=${status}`}
            className="admin-pipeline-row"
          >
            <span className="admin-pipeline-label">{status}</span>
            <span className="admin-pipeline-track" aria-hidden="true">
              <span
                className={`admin-pipeline-fill admin-pipeline-fill--${status}`}
                style={{ width: `${Math.max((count / max) * 100, count > 0 ? 6 : 0)}%` }}
              />
            </span>
            <span className="admin-pipeline-stats">
              <strong>{count}</strong>
              <span>{share}%</span>
            </span>
          </Link>
        );
      })}
    </div>
  );
}
