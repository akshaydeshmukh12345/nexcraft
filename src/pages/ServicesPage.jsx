import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import {
  ActionLink,
  PageHero,
  ProjectCTA,
  SectionHeading,
} from "../components/site/BusinessPageComponents";
import { serviceCatalog } from "../data/serviceCatalog";

export default function ServicesPage() {
  return (
    <main className="business-page">
      <PageHero
        eyebrow="NEXCRAFT / CAPABILITIES"
        title="Four disciplines. One creative approach."
        description="Explore the kinds of work NexCraft may support across web development, digital marketing, video editing and graphic design."
      >
        <ActionLink>Discuss a project</ActionLink>
      </PageHero>

      <section className="business-section editorial-paper-surface">
        <div className="business-container">
          <SectionHeading
            eyebrow="OUR SERVICES"
            title="Capabilities shaped around your goals."
            description="The examples below are starting points, not fixed packages or contractual promises. Final scope and deliverables are agreed together for each project."
          />

          <div className="business-service-grid">
            {serviceCatalog.map((service) => {
              const Icon = service.icon;

              return (
                <article className="business-service-card" key={service.number}>
                  <div className="business-card-top">
                    <span>{service.number} / 04</span>
                    <Icon aria-hidden="true" size={22} />
                  </div>
                  <h3>{service.category}</h3>
                  <p>{service.overview}</p>

                  <div className="business-service-details">
                    <h4>Possible deliverables</h4>
                    <ul>
                      {service.details.map((detail) => (
                        <li key={detail}>{detail}</li>
                      ))}
                    </ul>
                  </div>

                  <p className="business-service-fit">
                    <strong>May suit:</strong> {service.suitableFor}
                  </p>

                  <Link className="business-text-link" to={service.path}>
                    Explore {service.category}
                    <ArrowUpRight aria-hidden="true" size={17} />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <ProjectCTA
        eyebrow="SCOPE IS CONFIRMED TOGETHER"
        title="Start with a conversation."
        description="Tell us what you are considering. Requirements, deliverables and any quotation are discussed before work is agreed."
      />
    </main>
  );
}
