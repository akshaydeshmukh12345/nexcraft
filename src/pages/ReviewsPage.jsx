import {
  ActionLink,
  EmptyState,
  PageHero,
} from "../components/site/BusinessPageComponents";

const verifiedTestimonials = [];

function TestimonialCard({ testimonial }) {
  return (
    <figure className="business-testimonial">
      <blockquote>{testimonial.quote}</blockquote>
      <figcaption>
        <strong>{testimonial.name}</strong>
        <span>{testimonial.context}</span>
      </figcaption>
    </figure>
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
            <div className="business-card-grid">
              {verifiedTestimonials.map((testimonial) => (
                <TestimonialCard
                  key={testimonial.id}
                  testimonial={testimonial}
                />
              ))}
            </div>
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

      <section className="business-cta">
        <div className="business-container">
          <span className="business-eyebrow">SHARE FEEDBACK</span>
          <h2>Feedback should be shared with care.</h2>
          <p>
            Review submissions are not open yet. Any future review will require
            approval before it can appear publicly.
          </p>
          <ActionLink to="/contact">Check contact information</ActionLink>
        </div>
      </section>
    </main>
  );
}
