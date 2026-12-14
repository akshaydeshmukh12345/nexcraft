import { Link } from "react-router-dom";

export default function ContentHealth({ rows = [] }) {
  return (
    <ul className="admin-health">
      {rows.map((row) => {
        const percent = row.total > 0 ? Math.round((row.visible / row.total) * 100) : 0;

        return (
          <li key={row.label}>
            <div className="admin-health-head">
              <Link to={row.to}>{row.label}</Link>
              <span>
                {row.visible}/{row.total} live
              </span>
            </div>
            <div className="admin-health-track" aria-hidden="true">
              <span
                className={`admin-health-fill admin-health-fill--${row.tone || "default"}`}
                style={{ width: `${percent}%` }}
              />
            </div>
          </li>
        );
      })}
    </ul>
  );
}
