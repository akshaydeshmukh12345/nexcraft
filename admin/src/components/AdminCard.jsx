import { Panel } from "./ui";

// Compatibility wrapper around the shared Panel primitive.
export default function AdminCard({
  title,
  subtitle,
  footer,
  children,
  className = "",
}) {
  return (
    <Panel
      title={title}
      description={subtitle}
      footer={footer}
      className={className}
    >
      {children}
    </Panel>
  );
}
