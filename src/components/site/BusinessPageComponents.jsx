import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

export function PageHero({ eyebrow, title, description, children }) {
  return (
    <section className="business-hero">
      <div className="business-container">
        <span className="business-eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{description}</p>
        {children && <div className="business-hero-actions">{children}</div>}
      </div>
    </section>
  );
}

export function SectionHeading({ eyebrow, title, description }) {
  return (
    <header className="business-section-heading">
      <span className="business-eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </header>
  );
}

export function ActionLink({ to = "/start-a-project", children, variant = "" }) {
  return (
    <Link className={`business-action ${variant}`.trim()} to={to}>
      {children}
      <ArrowUpRight size={17} aria-hidden="true" />
    </Link>
  );
}

export function ProjectCTA({
  eyebrow = "HAVE AN IDEA?",
  title = "Let's build something together.",
  description = "Share what you have in mind. Project scope and next steps are discussed before any work begins.",
}) {
  return (
    <section className="business-cta">
      <div className="business-container">
        <span className="business-eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
        <p>{description}</p>
        <ActionLink>Start a project</ActionLink>
      </div>
    </section>
  );
}

export function EmptyState({ eyebrow, title, children }) {
  return (
    <div className="business-empty-state" role="status">
      {eyebrow && <span className="business-eyebrow">{eyebrow}</span>}
      <h3>{title}</h3>
      {children && <p>{children}</p>}
    </div>
  );
}
