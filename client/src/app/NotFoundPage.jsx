import { Link } from "react-router-dom";
import { PageHero, ProjectCTA } from "../components/ui";

export default function NotFoundPage() {
  return (
    <main className="business-page">
      <PageHero
        eyebrow="404 / PAGE NOT FOUND"
        title="This page could not be found."
        description="The link may be outdated, or the page may have moved. Use the navigation above to continue exploring NexCraft."
      >
        <Link className="business-action" to="/">
          Return home
        </Link>
      </PageHero>

      <ProjectCTA
        eyebrow="STILL EXPLORING?"
        title="Let's point you in the right direction."
        description="Browse the services, portfolio and contact pages, or start a project conversation."
      />
    </main>
  );
}
