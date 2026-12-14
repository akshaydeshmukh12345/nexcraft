import {
  PageHero,
  SectionHeading,
} from "../../components/ui";
import Reveal from "../../lib/motion/Reveal";

export default function PrivacyPolicyPage() {
  return (
    <main className="business-page">
      <PageHero
        eyebrow="LEGAL / PRIVACY"
        title="Privacy policy draft."
        description="This draft describes the current frontend preview and must be reviewed against the final hosting, storage and contact setup before publication."
      />

      <section className="business-section editorial-paper-surface">
        <Reveal className="business-container business-legal-copy" amount={0.04}>
          <div className="business-legal-notice" role="note">
            DRAFT FOR REVIEW — confirm the responsible business details,
            jurisdiction, hosting logs and retention practices before
            publishing.
          </div>

          <SectionHeading eyebrow="CURRENT SITE" title="Information and use" />
          <h3>Project enquiry form</h3>
          <p>
            The project enquiry form currently performs browser-side validation
            only. It does not send or store the information entered. Do not
            submit confidential or sensitive information through this preview.
          </p>

          <h3>Third-party font request</h3>
          <p>
            The site loads fonts from Google Fonts. A visitor's browser requests
            those font resources from Google; consult Google's current privacy
            information for details about that service.
          </p>

          <h3>Hosting and server logs</h3>
          <p>
            The hosting provider may create operational logs, such as request
            metadata. The provider, data location and retention period have not
            been confirmed in this project and must be added after deployment
            details are known.
          </p>

          <h3>Future enquiries</h3>
          <p>
            No enquiry storage or email integration is active. If one is
            connected later, this notice must be updated to identify the data
            collected, purpose, storage location, retention period and relevant
            service providers before the form is published.
          </p>

          <h3>Contact and policy updates</h3>
          <p>
            A verified privacy contact and effective date have not been
            supplied. Add them and obtain appropriate legal review before
            publishing this policy.
          </p>
        </Reveal>
      </section>
    </main>
  );
}
