import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function ActionLink({
  to = "/start-a-project",
  children,
  variant = "",
}) {
  return (
    <Link className={`business-action ${variant}`.trim()} to={to}>
      {children}
      <ArrowUpRight size={17} aria-hidden="true" />
    </Link>
  );
}
