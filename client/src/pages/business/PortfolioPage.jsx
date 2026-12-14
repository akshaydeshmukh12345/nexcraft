import { useState } from "react";
import {
  PageHero,
  EmptyState,
  ProjectCTA,
} from "../../components/ui";
import { StaggerGroup, StaggerItem } from "../../lib/motion/Stagger";
import { serviceCatalog } from "../../data/serviceCatalog";

const publishedProjects = [];
const categories = ["All", ...serviceCatalog.map((service) => service.category)];

function PortfolioCard({ project }) {
  return (
    <StaggerItem as="article" variant="fade" className="business-card">
      <span className="business-eyebrow">{project.category}</span>
      <h3>{project.title}</h3>
      <p>{project.summary}</p>
    </StaggerItem>
  );
}

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const filteredProjects =
    activeCategory === "All"
      ? publishedProjects
      : publishedProjects.filter(
          (project) => project.category === activeCategory,
        );

  return (
    <main className="business-page">
      <PageHero
        eyebrow="OUR WORK / PORTFOLIO"
        title="Good work deserves a true story."
        description="This portfolio will feature verified projects and approved details about their objectives, creative approach and deliverables."
      />

      <section className="business-section editorial-paper-surface">
        <div className="business-container">
          <div
            className="portfolio-filters"
            role="group"
            aria-label="Filter projects by service category"
          >
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={`portfolio-filter-btn ${
                  activeCategory === category ? "is-active" : ""
                }`}
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          {filteredProjects.length ? (
            <StaggerGroup className="business-card-grid">
              {filteredProjects.map((project) => (
                <PortfolioCard key={project.slug} project={project} />
              ))}
            </StaggerGroup>
          ) : (
            <EmptyState
              eyebrow="PORTFOLIO IN PROGRESS"
              title="Project stories are coming soon."
            >
              No verified, publishable project records are available yet. We
              will add project cards and category filters when approved work
              and supporting details are supplied.
            </EmptyState>
          )}
        </div>
      </section>

      <ProjectCTA
        eyebrow="START A PROJECT"
        title="Have a project in mind?"
        description="Share your goals, timeline, and what you want to build with our team."
      />
    </main>
  );
}
