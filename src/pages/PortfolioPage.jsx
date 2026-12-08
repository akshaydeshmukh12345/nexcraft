import { PageHero, EmptyState } from "../components/site/BusinessPageComponents";

const publishedProjects = [];

function PortfolioCard({ project }) {
  return (
    <article className="business-card">
      <span className="business-eyebrow">{project.category}</span>
      <h3>{project.title}</h3>
      <p>{project.summary}</p>
    </article>
  );
}

export default function PortfolioPage() {
  return (
    <main className="business-page">
      <PageHero
        eyebrow="OUR WORK / PORTFOLIO"
        title="Good work deserves a true story."
        description="This portfolio will feature verified projects and approved details about their objectives, creative approach and deliverables."
      />

      <section className="business-section editorial-paper-surface">
        <div className="business-container">
          {publishedProjects.length ? (
            <div className="business-card-grid">
              {publishedProjects.map((project) => (
                <PortfolioCard key={project.slug} project={project} />
              ))}
            </div>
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
    </main>
  );
}
