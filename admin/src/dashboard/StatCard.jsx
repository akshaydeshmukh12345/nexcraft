import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

export default function StatCard({ label, value, hint, to, tone = "default" }) {
  const content = (
    <>
      <span className="admin-stat-label">{label}</span>
      <strong className="admin-stat-value">{value}</strong>
      {hint && <span className="admin-stat-hint">{hint}</span>}
      {to && (
        <span className="admin-stat-link">
          Open <ArrowUpRight size={14} aria-hidden="true" />
        </span>
      )}
    </>
  );

  if (!to) {
    return (
      <article className={`admin-stat admin-stat--${tone}`}>{content}</article>
    );
  }

  return (
    <Link to={to} className={`admin-stat admin-stat--${tone}`}>
      {content}
    </Link>
  );
}
