import {
  PageHero,
  SectionHeading,
} from "../../components/ui";
import Reveal from "../../lib/motion/Reveal";

export default function TermsPage() {
  return (
    <main className="business-page">
      <PageHero
        eyebrow="LEGAL / TERMS"
        title="Terms and conditions draft."
        description="This editable structure is a starting point only. It is not legal advice and must be reviewed before publication."
      />

      <section className="business-section editorial-paper-surface">
        <Reveal className="business-container business-legal-copy" amount={0.04}>
          <div className="business-legal-notice" role="note">
            DRAFT FOR REVIEW — add the correct legal entity, jurisdiction,
            governing law and approved business terms before publication.
          </div>

          <SectionHeading
            eyebrow="GENERAL SITE INFORMATION"
            title="A framework to complete with approved terms."
          />
          <h3>Website content</h3>
          <p>
            Website descriptions explain general creative capabilities. They
            do not establish a fixed service package, price, delivery date or
            guarantee.
          </p>

          <h3>Project agreements</h3>
          <p>
            Project requirements, deliverables, fees, dates, feedback rounds,
            ownership and handover terms should be documented and approved
            separately before work begins.
          </p>

          <h3>Intellectual property and third-party material</h3>
          <p>
            Add the approved rules for ownership, licenses, client-supplied
            assets and third-party material after they have been reviewed for
            the business and jurisdiction.
          </p>

          <h3>Liability, cancellation and disputes</h3>
          <p>
            These terms have not been supplied. They must be drafted and
            approved by a qualified professional rather than inferred from the
            website.
          </p>

          <h3>Business details and effective date</h3>
          <p>
            The legal business name, registered address, governing jurisdiction
            and effective date are not configured in the project. Supply them
            before this page is made final.
          </p>
        </Reveal>
      </section>
    </main>
  );
}
