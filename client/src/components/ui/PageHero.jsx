import { StaggerGroup, StaggerItem } from "../../lib/motion/Stagger";

export default function PageHero({ eyebrow, title, description, children }) {
  return (
    <StaggerGroup
      as="section"
      className="business-hero"
      stagger={0.09}
      amount={0.1}
    >
      <div className="business-container">
        <StaggerItem as="span" className="business-eyebrow">
          {eyebrow}
        </StaggerItem>
        <StaggerItem as="h1">{title}</StaggerItem>
        <StaggerItem as="p">{description}</StaggerItem>
        {children && (
          <StaggerItem as="div" className="business-hero-actions">
            {children}
          </StaggerItem>
        )}
      </div>
    </StaggerGroup>
  );
}
