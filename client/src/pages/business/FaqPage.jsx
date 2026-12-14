import { PageHero, ProjectCTA } from "../../components/ui";
import { StaggerGroup, StaggerItem } from "../../lib/motion/Stagger";
import { serviceCatalog } from "../../data/serviceCatalog";

const questions = [
  {
    question: "What services does NexCraft provide?",
    answer: `NexCraft's four capability areas are ${serviceCatalog
      .map((service) => service.category)
      .join(", ")}. The services page lists examples; the scope of any project is agreed individually.`,
  },
  {
    question: "How can I start a project?",
    answer:
      "Use the project enquiry page to review the information that will be useful. The form currently validates in your browser only and is not connected to a submission service, so nothing is sent or stored.",
  },
  {
    question: "What information should I include in an enquiry?",
    answer:
      "A short description of your idea, goals, audience, required service and any reference links is a helpful starting point. You can leave optional details blank.",
  },
  {
    question: "Can I request multiple services?",
    answer:
      "Yes. You can choose multiple services in the enquiry form. Any combined scope and deliverables would be discussed before work is agreed.",
  },
  {
    question: "Do you work with startups and small businesses?",
    answer:
      "The fit depends on the project's goals, requirements and scope. Share the context you can, and the team can assess whether the request is a fit once a verified enquiry channel is available.",
  },
  {
    question: "How does the project process work?",
    answer:
      "The suggested process is Discover, Plan, Create, Refine and Deliver. The exact steps and feedback points depend on the agreed project scope.",
  },
  {
    question: "How can I discuss my project?",
    answer:
      "The website does not yet have a verified public email address or connected enquiry submission endpoint. The project form is a frontend-only preview and does not send information.",
  },
  {
    question: "How are project requirements and quotations handled?",
    answer:
      "Requirements and deliverables should be clarified together before a quotation or agreement is made. No fixed pricing or delivery times are published here.",
  },
];

export default function FaqPage() {
  return (
    <main className="business-page">
      <PageHero
        eyebrow="FREQUENTLY ASKED QUESTIONS"
        title="A few helpful things to know."
        description="Clear, practical answers about NexCraft's capabilities and project process. Details remain open to discussion until a scope is agreed."
      />

      <section className="business-section editorial-paper-surface">
        <div className="business-container business-faq-list">
          <StaggerGroup stagger={0.06}>
            {questions.map((item, index) => (
              <StaggerItem
                as="details"
                className="business-faq-item"
                key={item.question}
              >
                <summary>
                  <span className="business-faq-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{item.question}</span>
                  <span className="business-faq-toggle" aria-hidden="true">
                    +
                  </span>
                </summary>
                <p>{item.answer}</p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <ProjectCTA />
    </main>
  );
}
