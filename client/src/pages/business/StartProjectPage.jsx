import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { AlertCircle, Compass, Rocket, Sparkles } from "lucide-react";
import { serviceCatalog } from "../../data/serviceCatalog";
import Reveal from "../../lib/motion/Reveal";
import { StaggerGroup, StaggerItem } from "../../lib/motion/Stagger";
import { submitEnquiry } from "../../store/apiSlice";

const serviceOptions = [
  ...serviceCatalog.map((service) => service.category),
  "Multiple Services",
  "Not Sure Yet",
];

const budgetOptions = ["Not sure yet", "Prefer not to say", "To be discussed"];

const timelineOptions = ["Flexible", "I have a target date", "To be discussed"];

function FormField({ label, name, error, children, required = false }) {
  const errorId = `${name}-error`;

  return (
    <div className="business-form-field">
      <label htmlFor={name}>
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      {children({
        id: name,
        name,
        required,
        "aria-invalid": error ? "true" : undefined,
        "aria-describedby": error ? errorId : undefined,
      })}
      {error && (
        <span className="business-field-error" id={errorId}>
          {error}
        </span>
      )}
    </div>
  );
}

export default function StartProjectPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const submissionStatus = useSelector((state) => state.api.submission.status);
  const isSubmitting = submissionStatus === "loading";
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const nextErrors = {};

    ["fullName", "email", "service", "description"].forEach((name) => {
      if (!String(values.get(name) || "").trim()) {
        nextErrors[name] = "This field is required.";
      }
    });

    const email = String(values.get("email") || "").trim();
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = "Enter a valid email address.";
    }

    const referenceUrl = String(values.get("referenceUrl") || "").trim();
    if (referenceUrl) {
      try {
        const parsedUrl = new URL(referenceUrl);
        if (!["http:", "https:"].includes(parsedUrl.protocol)) {
          throw new Error("Unsupported URL protocol");
        }
      } catch {
        nextErrors.referenceUrl = "Enter a valid http or https URL.";
      }
    }

    const privacyConsent = values.get("privacyConsent") === "on";
    if (!privacyConsent) {
      nextErrors.privacyConsent = "Please confirm privacy consent to submit.";
    }

    setErrors(nextErrors);
    setStatus("");

    const firstInvalidField = Object.keys(nextErrors)[0];
    if (firstInvalidField) {
      form.elements.namedItem(firstInvalidField)?.focus();
      return;
    }

    const service = String(values.get("service") || "").trim();
    const payload = {
      clientName: String(values.get("fullName") || "").trim(),
      email,
      phone: String(values.get("phone") || "").trim() || undefined,
      company: String(values.get("company") || "").trim() || undefined,
      selectedServices: service ? [service] : [],
      projectDescription: String(values.get("description") || "").trim(),
      budget: String(values.get("budget") || "").trim() || undefined,
      timeline: String(values.get("timeline") || "").trim() || undefined,
      referenceUrls: referenceUrl ? [referenceUrl] : [],
      privacyConsent: true,
    };

    try {
      const result = await dispatch(submitEnquiry(payload)).unwrap();
      const reference =
        result?.data?.referenceId || result?.data?.id || "NC-ENQ";
      const confirmation = {
        submissionConfirmed: true,
        reference,
      };
      try {
        sessionStorage.setItem(
          "nexcraft_enquiry_confirmation",
          JSON.stringify(confirmation),
        );
      } catch {
        // Private mode may block storage; the router state still works.
      }
      navigate("/enquiry-confirmation", {
        state: confirmation,
      });
    } catch (error) {
      const rawMessage = error?.message || "";
      const isNetworkFailure =
        !rawMessage ||
        rawMessage === "Network Error" ||
        rawMessage.toLowerCase().includes("failed to fetch");
      setStatus(
        isNetworkFailure
          ? "Unable to connect. Please try again."
          : rawMessage,
      );
    }
  }

  function clearFieldError(event) {
    const { name } = event.target;
    if (errors[name]) {
      setErrors((previous) => {
        const next = { ...previous };
        delete next[name];
        return next;
      });
    }
    if (status) {
      setStatus("");
    }
  }

  return (
    <main className="business-page start-project-page">
      <section
        className="start-project-stage"
        aria-labelledby="start-project-title"
      >
        <div className="start-project-bg" aria-hidden="true">
          <div className="start-project-wave start-project-wave--one" />
          <div className="start-project-wave start-project-wave--two" />
          <div className="start-project-grain" />
        </div>

        <div className="business-container start-project-grid">
          <StaggerGroup className="start-project-intro" amount={0.08}>
            <StaggerItem as="span" className="start-project-eyebrow">
              START A PROJECT
            </StaggerItem>
            <StaggerItem
              as="h1"
              className="start-project-title"
              id="start-project-title"
            >
              Have an idea?
              <span className="start-project-highlight">
                Let's make it happen.
              </span>
            </StaggerItem>
            <StaggerItem as="p" className="start-project-description">
              Share your project goals, timeline, and what you have in mind. Our
              team will review your brief and follow up with clear next steps.
            </StaggerItem>

            <StaggerItem as="ul" className="start-project-highlights">
              <li>
                <span className="start-project-highlight-icon" aria-hidden="true">
                  <Compass size={18} />
                </span>
                <span>Strategy &amp; Planning</span>
              </li>
              <li>
                <span className="start-project-highlight-icon" aria-hidden="true">
                  <Sparkles size={18} />
                </span>
                <span>Creative &amp; Development</span>
              </li>
              <li>
                <span className="start-project-highlight-icon" aria-hidden="true">
                  <Rocket size={18} />
                </span>
                <span>Launch &amp; Support</span>
              </li>
            </StaggerItem>
          </StaggerGroup>

          <Reveal className="start-project-panel" amount={0.05} delay={0.1}>
            <div className="start-project-panel-head">
              <h2>Project Enquiry</h2>
              <p>
                Required fields are marked. Optional details help provide
                context.
              </p>
            </div>

            <form
              className="business-enquiry-form start-project-form"
              onChange={clearFieldError}
              onSubmit={handleSubmit}
              noValidate
            >
            <div className="business-form-grid">
              <FormField
                label="Full Name"
                name="fullName"
                error={errors.fullName}
                required
              >
                {(props) => <input autoComplete="name" {...props} />}
              </FormField>

              <FormField
                label="Email Address"
                name="email"
                error={errors.email}
                required
              >
                {(props) => (
                  <input type="email" autoComplete="email" {...props} />
                )}
              </FormField>

              <FormField label="Phone / WhatsApp (optional)" name="phone">
                {(props) => <input type="tel" autoComplete="tel" {...props} />}
              </FormField>

              <FormField label="Company / Brand Name (optional)" name="brand">
                {(props) => <input autoComplete="organization" {...props} />}
              </FormField>

              <FormField
                label="Service Required"
                name="service"
                error={errors.service}
                required
              >
                {(props) => (
                  <select defaultValue="" {...props}>
                    <option value="" disabled>
                      Select a service
                    </option>
                    {serviceOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                )}
              </FormField>

              <FormField label="Estimated Budget (optional)" name="budget">
                {(props) => (
                  <select defaultValue="" {...props}>
                    <option value="">Choose if known</option>
                    {budgetOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                )}
              </FormField>

              <FormField label="Expected Timeline (optional)" name="timeline">
                {(props) => (
                  <select defaultValue="" {...props}>
                    <option value="">Choose if known</option>
                    {timelineOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                )}
              </FormField>

              <FormField
                label="Reference Website URL (optional)"
                name="referenceUrl"
                error={errors.referenceUrl}
              >
                {(props) => (
                  <input
                    type="url"
                    placeholder="https://"
                    inputMode="url"
                    {...props}
                  />
                )}
              </FormField>

              <div className="business-form-field business-form-field--full">
                <label htmlFor="description">
                  Project Description <span aria-hidden="true">*</span>
                </label>
                <textarea
                  id="description"
                  name="description"
                  rows="6"
                  required
                  aria-invalid={errors.description ? "true" : undefined}
                  aria-describedby={
                    errors.description ? "description-error" : undefined
                  }
                />
                {errors.description && (
                  <span className="business-field-error" id="description-error">
                    {errors.description}
                  </span>
                )}
              </div>
              <div className="business-form-field business-form-field--full">
                <label
                  className="business-checkbox-label"
                  htmlFor="privacyConsent"
                >
                  <input
                    id="privacyConsent"
                    name="privacyConsent"
                    type="checkbox"
                    required
                    aria-invalid={errors.privacyConsent ? "true" : undefined}
                    aria-describedby={
                      errors.privacyConsent ? "privacyConsent-error" : undefined
                    }
                  />{" "}
                  I agree to NexCraft storing and reviewing these project
                  details to respond to my enquiry.{" "}
                  <span aria-hidden="true">*</span>
                </label>
                {errors.privacyConsent && (
                  <span
                    className="business-field-error"
                    id="privacyConsent-error"
                  >
                    {errors.privacyConsent}
                  </span>
                )}
              </div>
            </div>

            {Boolean(status && status.trim()) && (
              <p className="start-project-error" role="alert">
                <AlertCircle size={15} aria-hidden="true" />
                <span>{status}</span>
              </p>
            )}

            <button
              className="business-action start-project-submit"
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting
                ? "Submitting enquiry..."
                : "Submit Project Enquiry"}
            </button>
          </form>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
