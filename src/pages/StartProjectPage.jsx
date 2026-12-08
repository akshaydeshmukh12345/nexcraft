import { useState } from "react";
import {
  EmptyState,
  PageHero,
} from "../components/site/BusinessPageComponents";
import { serviceCatalog } from "../data/serviceCatalog";

const serviceOptions = [
  ...serviceCatalog.map((service) => service.category),
  "Multiple Services",
  "Not Sure Yet",
];

const budgetOptions = [
  "Not sure yet",
  "Prefer not to say",
  "To be discussed",
];

const timelineOptions = [
  "Flexible",
  "I have a target date",
  "To be discussed",
];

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
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");

  function handleSubmit(event) {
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

    setErrors(nextErrors);
    setStatus("");

    const firstInvalidField = Object.keys(nextErrors)[0];
    if (firstInvalidField) {
      form.elements.namedItem(firstInvalidField)?.focus();
      return;
    }

    setStatus(
      "Your details passed the on-page checks, but this form is not connected to a submission service. Nothing was sent or stored; your entries remain on this page.",
    );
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
    <main className="business-page">
      <PageHero
        eyebrow="START A PROJECT"
        title="Have an idea? Let's make it happen."
        description="Share your project goals and what you have in mind. The current form is a frontend preview; submissions are not sent or stored until a backend endpoint is approved and connected."
      />

      <section className="business-section editorial-paper-surface">
        <div className="business-container business-form-layout">
          <div className="business-form-intro">
            <span className="business-eyebrow">PROJECT ENQUIRY</span>
            <h2>Tell us a little about it.</h2>
            <p>
              Required fields are marked. Optional details can help provide
              context, but no prices, timelines or service package are implied.
            </p>
            <EmptyState
              eyebrow="NOT CONNECTED"
              title="This form does not submit yet."
            >
              It currently validates input in your browser only. Do not enter
              sensitive or confidential information.
            </EmptyState>
          </div>

          <form
            className="business-enquiry-form"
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
                {(props) => (
                  <input type="tel" autoComplete="tel" {...props} />
                )}
              </FormField>

              <FormField label="Company / Brand Name (optional)" name="brand">
                {(props) => (
                  <input autoComplete="organization" {...props} />
                )}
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
            </div>

            {status && (
              <p className="business-form-status" role="alert">
                {status}
              </p>
            )}

            <button className="business-action" type="submit">
              Validate enquiry details
            </button>
            <p className="business-form-footnote">
              No information leaves this page when you submit this form.
            </p>
          </form>
        </div>
      </section>
    </main>
  );
}
