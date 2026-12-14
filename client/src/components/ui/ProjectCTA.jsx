import { StaggerGroup, StaggerItem } from "../../lib/motion/Stagger";
import ActionLink from "./ActionLink";

export default function ProjectCTA({
  eyebrow = "HAVE AN IDEA?",
  title = "Let's build something together.",
  description = "Share what you have in mind. Project scope and next steps are discussed before any work begins.",
}) {
  return (
    <StaggerGroup as="section" className="business-cta" stagger={0.09}>
      <div className="business-container">
        <StaggerItem as="span" className="business-eyebrow">
          {eyebrow}
        </StaggerItem>
        <StaggerItem as="h2">{title}</StaggerItem>
        <StaggerItem as="p">{description}</StaggerItem>
        <StaggerItem as="div">
          <ActionLink>Start a project</ActionLink>
        </StaggerItem>
      </div>
    </StaggerGroup>
  );
}
