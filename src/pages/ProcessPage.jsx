import {
  Compass,
  FileCheck2,
  Lightbulb,
  PencilRuler,
  Send,
} from "lucide-react";
import {
  PageHero,
  ProjectCTA,
  SectionHeading,
} from "../components/site/BusinessPageComponents";

const steps = [
  {
    number: "01",
    title: "Discover",
    description: "Understand the client's goals and requirements.",
    icon: Compass,
  },
  {
    number: "02",
    title: "Plan",
    description: "Define the project scope and creative direction.",
    icon: FileCheck2,
  },
  {
    number: "03",
    title: "Create",
    description: "Design, develop and produce the agreed deliverables.",
    icon: Lightbulb,
  },
  {
    number: "04",
    title: "Refine",
    description: "Review feedback and make agreed revisions.",
    icon: PencilRuler,
  },
  {
    number: "05",
    title: "Deliver",
    description: "Complete and hand over the approved work.",
    icon: Send,
  },
];

export default function ProcessPage() {
  return (
    <main className="business-page">
      <PageHero
        eyebrow="HOW WE WORK"
        title="A thoughtful process, from idea to handover."
        description="A shared understanding of the goal helps keep creative work focused. The exact scope and review points are confirmed together."
      />

      <section className="business-section editorial-paper-surface business-section--microgrid">
        <div className="business-container">
          <SectionHeading
            eyebrow="FIVE STEPS"
            title="Make the next step clear."
          />
          <ol className="business-process-list">
            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <li className="business-process-step" key={step.number}>
                  <span className="business-process-number">{step.number}</span>
                  <Icon aria-hidden="true" size={23} />
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </li>
              );
            })}
          </ol>
          <p className="business-note">
            Revision rounds, dates and handover details are agreed as part of
            each project scope; no unlimited revisions or fixed turnaround
            times are implied.
          </p>
        </div>
      </section>

      <ProjectCTA />
    </main>
  );
}
