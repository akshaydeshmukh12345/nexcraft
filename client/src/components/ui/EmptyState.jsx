import Reveal from "../../lib/motion/Reveal";

export default function EmptyState({ eyebrow, title, children }) {
  return (
    <Reveal className="business-empty-state" role="status">
      {eyebrow && <span className="business-eyebrow">{eyebrow}</span>}
      <h3>{title}</h3>
      {children && <p>{children}</p>}
    </Reveal>
  );
}
