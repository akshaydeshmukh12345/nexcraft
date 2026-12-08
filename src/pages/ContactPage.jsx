import { Link } from "react-router-dom";
import {
  EmptyState,
  PageHero,
  ProjectCTA,
} from "../components/site/BusinessPageComponents";

const verifiedContactChannels = [];

export default function ContactPage() {
  return (
    <main className="business-page">
      <PageHero
        eyebrow="CONTACT NEXCRAFT"
        title="Let's start with what you have in mind."
        description="Share the idea, question or challenge you would like to explore. Project requirements and next steps can be discussed once a verified contact channel is available."
      >
        <Link className="business-action" to="/start-a-project">
          Go to project enquiry
        </Link>
      </PageHero>

      <section className="business-section editorial-paper-surface">
        <div className="business-container">
          {verifiedContactChannels.length ? (
            <div className="business-card-grid">
              {verifiedContactChannels.map((channel) => (
                <a
                  className="business-card"
                  href={channel.href}
                  key={channel.label}
                >
                  <h3>{channel.label}</h3>
                  <p>{channel.value}</p>
                </a>
              ))}
            </div>
          ) : (
            <EmptyState
              eyebrow="CONTACT DETAILS TO BE CONFIRMED"
              title="No verified public contact details are configured yet."
            >
              The project form is currently frontend-only and does not send or
              store enquiries. No email address or social profile is shown
              until it has been confirmed.
            </EmptyState>
          )}
        </div>
      </section>

      <ProjectCTA
        eyebrow="PROJECT ENQUIRIES"
        title="Have a project in mind?"
        description="The enquiry page explains what information to prepare. Its submission endpoint still needs to be connected."
      />
    </main>
  );
}
