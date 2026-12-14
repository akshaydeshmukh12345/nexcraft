import { StaggerGroup, StaggerItem } from "../../lib/motion/Stagger";

export default function SectionHeading({ eyebrow, title, description }) {
  return (
    <StaggerGroup
      as="header"
      className="business-section-heading"
      stagger={0.08}
    >
      <StaggerItem as="span" className="business-eyebrow">
        {eyebrow}
      </StaggerItem>
      <StaggerItem as="h2">{title}</StaggerItem>
      {description && <StaggerItem as="p">{description}</StaggerItem>}
    </StaggerGroup>
  );
}
