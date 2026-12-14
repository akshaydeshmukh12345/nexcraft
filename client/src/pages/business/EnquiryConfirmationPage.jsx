import { Navigate, useLocation } from "react-router-dom";
import {
  ActionLink,
  PageHero,
} from "../../components/ui";

function readStoredConfirmation() {
  try {
    const raw = sessionStorage.getItem("nexcraft_enquiry_confirmation");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export default function EnquiryConfirmationPage() {
  const location = useLocation();
  const confirmation = location.state || readStoredConfirmation();

  if (
    confirmation?.submissionConfirmed !== true ||
    typeof confirmation.reference !== "string"
  ) {
    return <Navigate to="/start-a-project" replace />;
  }

  return (
    <main className="business-page">
      <PageHero
        eyebrow="ENQUIRY RECEIVED"
        title="Your project enquiry has been received."
        description={`Reference: ${confirmation.reference}. Keep this reference for your records.`}
      >
        <ActionLink to="/">Return to NexCraft</ActionLink>
      </PageHero>
    </main>
  );
}
