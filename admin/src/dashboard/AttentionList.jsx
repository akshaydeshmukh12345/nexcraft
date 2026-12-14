import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

export default function AttentionList({ items = [], emptyMessage }) {
  if (!items.length) {
    return <p className="admin-muted">{emptyMessage}</p>;
  }

  return (
    <ul className="admin-attention">
      {items.map((item) => (
        <li key={item.id}>
          <Link to={item.to}>
            <span>
              <strong>{item.title}</strong>
              <span className="admin-subtle">{item.meta}</span>
            </span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
