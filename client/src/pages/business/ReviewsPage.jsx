import {
  EmptyState,
  PageHero,
  ProjectCTA,
} from "../../components/ui";
import { StaggerGroup, StaggerItem } from "../../lib/motion/Stagger";

const verifiedTestimonials = [];

function TestimonialCard({ testimonial }) {
  return (
    <StaggerItem as="figure" className="business-testimonial">
      <blockquote>{testimonial.quote}</blockquote>
      <figcaption>
        <strong>{testimonial.name}</strong>
        <span>{testimonial.context}</span>
      </figcaption>
    </StaggerItem>
  );
}

export default function ReviewsPage() {
  return (
    <main className="business-page">
      <PageHero
        eyebrow="REVIEWS / TESTIMONIALS"
        title="Real experiences, shared with permission."
        description="We only publish feedback that has been verified and approved for public use."
      />

      <section className="business-section editorial-paper-surface">
        <div className="business-container">
          {verifiedTestimonials.length ? (
            <StaggerGroup className="business-card-grid">
              {verifiedTestimonials.map((testimonial) => (
                <TestimonialCard
                  key={testimonial.id}
                  testimonial={testimonial}
                />
              ))}
            </StaggerGroup>
          ) : (
            <EmptyState
              eyebrow="PRE-LAUNCH"
              title="Our client stories are coming soon."
            >
              There are no verified testimonials available to publish yet.
              No sample names, ratings or feedback are displayed.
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
