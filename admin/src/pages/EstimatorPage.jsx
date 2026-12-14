import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Calculator,
  Check,
  Download,
  Info,
  RefreshCw,
  Sparkles,
} from "lucide-react";

import {
  Button,
  CopyButton,
  PageHeader,
  Panel,
  Segmented,
} from "../components";
import {
  ESTIMATE_CONTENT_OPTIONS,
  ESTIMATE_DESIGN_LEVELS,
  ESTIMATE_INTEGRATIONS,
  ESTIMATE_PROJECT_TYPES,
} from "../constants";
import { downloadText } from "../format";

const STEPS = [
  { id: "type", label: "Project" },
  { id: "scope", label: "Scope" },
  { id: "design", label: "Design" },
  { id: "extras", label: "Extras" },
  { id: "summary", label: "Summary" },
];

const BASE_COMPLEXITY = {
  "New website": 22,
  "Website redesign": 26,
  "Brand identity": 16,
  "Social media campaign": 14,
  "Video production": 18,
  "Ongoing retainer": 12,
};

const PACE_OPTIONS = [
  { id: "relaxed", label: "Relaxed" },
  { id: "standard", label: "Standard" },
  { id: "fast", label: "Accelerated" },
];

function complexityOf(form) {
  let score = BASE_COMPLEXITY[form.projectType] ?? 18;
  score += Math.min(28, Number(form.pages) * 0.9);
  if (form.design === "custom") score += 12;
  if (form.design === "premium") score += 22;
  score += Math.min(24, form.integrations.length * 4);
  score += Math.min(12, form.content.length * 3);
  if (form.timeline === "fast") score += 10;
  if (form.timeline === "relaxed") score -= 6;
  return Math.max(8, Math.min(100, Math.round(score)));
}

function buildSummary(form) {
  const score = complexityOf(form);
  const weeksLow = Math.max(2, Math.round(2 + score / 9));
  const weeksHigh = weeksLow + 2;
  const design =
    ESTIMATE_DESIGN_LEVELS.find((level) => level.id === form.design)?.label ||
    "Custom design";

  const lines = [
    "NEXCRAFT — PROJECT SCOPE SUMMARY",
    "Planning aid only. Not a quote and not a price.",
    "",
    `Project type: ${form.projectType}`,
    `Pages / screens: ${form.pages}`,
    `Design level: ${design}`,
    `Integrations: ${form.integrations.length ? form.integrations.join(", ") : "None selected"}`,
    `Content support: ${form.content.length ? form.content.join("; ") : "None selected"}`,
    `Pace: ${form.timeline}`,
    `Complexity score: ${score}/100`,
    `Indicative effort: ${weeksLow}–${weeksHigh} weeks`,
  ];

  if (form.notes.trim()) {
    lines.push("", "Notes:", form.notes.trim());
  }

  lines.push(
    "",
    "Final scope, timeline and pricing are confirmed by the studio in writing.",
  );

  return { score, weeksLow, weeksHigh, design, text: lines.join("\n") };
}

export default function EstimatorPage() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    projectType: ESTIMATE_PROJECT_TYPES[0],
    pages: 8,
    design: "custom",
    integrations: [],
    content: [],
    timeline: "standard",
    notes: "",
  });

  const summary = useMemo(() => buildSummary(form), [form]);
  const activeStep = STEPS[step];

  function setValue(key, value) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function toggleList(key, value) {
    setForm((current) => ({
      ...current,
      [key]: current[key].includes(value)
        ? current[key].filter((item) => item !== value)
        : [...current[key], value],
    }));
  }

  function reset() {
    setForm({
      projectType: ESTIMATE_PROJECT_TYPES[0],
      pages: 8,
      design: "custom",
      integrations: [],
      content: [],
      timeline: "standard",
      notes: "",
    });
    setStep(0);
  }

  function download() {
    downloadText(
      `nexcraft-scope-${new Date().toISOString().slice(0, 10)}.txt`,
      summary.text,
    );
  }

  return (
    <>
      <PageHeader
        eyebrow="REVENUE"
        title="Scope the work before the proposal."
        description="A guided planning aid that turns project inputs into a complexity score and effort band. It is not a quote and never invents a price."
        meta={
          <>
            <span>Step {step + 1} of {STEPS.length}</span>
            <span>Complexity {summary.score}/100</span>
            <span>Indicative {summary.weeksLow}–{summary.weeksHigh} weeks</span>
          </>
        }
        actions={
          <>
            <Button variant="ghost" icon={RefreshCw} onClick={reset}>
              Start over
            </Button>
            <Button to="/brief-assistant" icon={Sparkles}>
              Build a brief
            </Button>
          </>
        }
      />

      <div className="estimator-layout">
        <div className="stack">
          <Panel>
            <ol className="step-list">
              {STEPS.map((item, index) => (
                <li
                  key={item.id}
                  className={`step-item${index < step ? " is-done" : ""}${index === step ? " is-active" : ""}`}
                >
                  <span className="step-num">{index < step ? <Check size={10} /> : index + 1}</span>
                  {item.label}
                </li>
              ))}
            </ol>

            {activeStep.id === "type" && (
              <div>
                <h2 className="settings-section-title">What kind of work is this?</h2>
                <p className="settings-section-sub">
                  The project type sets the baseline complexity. Choose the closest fit.
                </p>
                <div className="choice-grid">
                  {ESTIMATE_PROJECT_TYPES.map((type) => (
                    <button
                      key={type}
                      type="button"
                      className={form.projectType === type ? "choice-card is-selected" : "choice-card"}
                      onClick={() => setValue("projectType", type)}
                    >
                      <span className="choice-check">{form.projectType === type && <Check size={10} />}</span>
                      <strong>{type}</strong>
                      <span>
                        {type.includes("website") || type.includes("redesign")
                          ? "Design and build engagement"
                          : type.includes("Brand")
                            ? "Identity and visual system"
                            : type.includes("Social")
                              ? "Campaign and content support"
                              : type.includes("Video")
                                ? "Production and post"
                                : "Longer-term partnership"}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {activeStep.id === "scope" && (
              <div>
                <h2 className="settings-section-title">How large is the scope?</h2>
                <p className="settings-section-sub">
                  Count the pages, screens or deliverables you expect to produce.
                </p>
                <div className="range-row-input">
                  <input
                    type="range"
                    min="1"
                    max="60"
                    value={form.pages}
                    onChange={(event) => setValue("pages", Number(event.target.value))}
                    aria-label="Pages or screens"
                  />
                  <span className="range-output">{form.pages}</span>
                </div>
                <div className="row row--between" style={{ marginTop: 6 }}>
                  <span className="subtle">1 page</span>
                  <span className="subtle">60 pages</span>
                </div>

                <div className="divider" style={{ margin: "18px 0" }} />

                <h3 className="settings-section-title" style={{ fontSize: "0.86rem" }}>
                  Delivery pace
                </h3>
                <p className="settings-section-sub">
                  A faster timeline adds coordination pressure to the engagement.
                </p>
                <Segmented
                  label="Delivery pace"
                  value={form.timeline}
                  onChange={(value) => setValue("timeline", value)}
                  options={PACE_OPTIONS}
                />
              </div>
            )}

            {activeStep.id === "design" && (
              <div>
                <h2 className="settings-section-title">How custom should the design be?</h2>
                <p className="settings-section-sub">
                  Premium experiences add original art direction, motion and detail.
                </p>
                <div className="choice-grid">
                  {ESTIMATE_DESIGN_LEVELS.map((level) => (
                    <button
                      key={level.id}
                      type="button"
                      className={form.design === level.id ? "choice-card is-selected" : "choice-card"}
                      onClick={() => setValue("design", level.id)}
                    >
                      <span className="choice-check">{form.design === level.id && <Check size={10} />}</span>
                      <strong>{level.label}</strong>
                      <span>{level.hint}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {activeStep.id === "extras" && (
              <div>
                <h2 className="settings-section-title">Integrations and content</h2>
                <p className="settings-section-sub">
                  Select every integration and content requirement that applies.
                </p>

                <h3 className="settings-section-title" style={{ fontSize: "0.82rem", marginTop: 4 }}>
                  Integrations
                </h3>
                <div className="choice-grid" style={{ marginTop: 8 }}>
                  {ESTIMATE_INTEGRATIONS.map((item) => (
                    <button
                      key={item}
                      type="button"
                      className={form.integrations.includes(item) ? "choice-card is-selected" : "choice-card"}
                      onClick={() => toggleList("integrations", item)}
                    >
                      <span className="choice-check">{form.integrations.includes(item) && <Check size={10} />}</span>
                      <strong>{item}</strong>
                    </button>
                  ))}
                </div>

                <div className="divider" style={{ margin: "18px 0" }} />

                <h3 className="settings-section-title" style={{ fontSize: "0.82rem" }}>
                  Content support
                </h3>
                <div className="choice-grid" style={{ marginTop: 8 }}>
                  {ESTIMATE_CONTENT_OPTIONS.map((item) => (
                    <button
                      key={item}
                      type="button"
                      className={form.content.includes(item) ? "choice-card is-selected" : "choice-card"}
                      onClick={() => toggleList("content", item)}
                    >
                      <span className="choice-check">{form.content.includes(item) && <Check size={10} />}</span>
                      <strong>{item}</strong>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {activeStep.id === "summary" && (
              <div>
                <h2 className="settings-section-title">Scope summary</h2>
                <p className="settings-section-sub">
                  Review the inputs, add context and download the scope for the proposal.
                </p>

                <div className="summary-list" style={{ marginTop: 4 }}>
                  <li><span>Project type</span><strong>{form.projectType}</strong></li>
                  <li><span>Pages / screens</span><strong>{form.pages}</strong></li>
                  <li><span>Design level</span><strong>{summary.design}</strong></li>
                  <li><span>Pace</span><strong>{form.timeline}</strong></li>
                  <li>
                    <span>Integrations</span>
                    <strong>{form.integrations.length ? form.integrations.join(", ") : "None"}</strong>
                  </li>
                  <li>
                    <span>Content support</span>
                    <strong>{form.content.length ? `${form.content.length} selected` : "None"}</strong>
                  </li>
                  <li><span>Complexity score</span><strong>{summary.score}/100</strong></li>
                  <li><span>Indicative effort</span><strong>{summary.weeksLow}–{summary.weeksHigh} weeks</strong></li>
                </div>

                <div className="field" style={{ marginTop: 16 }}>
                  <span className="field-label">Scope notes</span>
                  <textarea
                    rows={4}
                    value={form.notes}
                    onChange={(event) => setValue("notes", event.target.value)}
                    maxLength={1200}
                    placeholder="Risks, assumptions, exclusions to carry into the proposal…"
                  />
                </div>

                <div className="row wrap" style={{ marginTop: 12 }}>
                  <CopyButton value={summary.text} label="Copy scope" />
                  <Button variant="ghost" size="sm" icon={Download} onClick={download}>
                    Download scope
                  </Button>
                </div>

                <div className="estimate-lock">
                  <strong>
                    <Info size={13} aria-hidden="true" /> Planning aid, not a quote
                  </strong>
                  Complexity and effort are a transparent calculation of the inputs you
                  selected. No currency amount is shown or implied. Final scope, timeline
                  and pricing are confirmed by the studio in writing.
                </div>
              </div>
            )}

            <div className="stepper-actions">
              <Button
                variant="ghost"
                icon={ArrowLeft}
                onClick={() => setStep((current) => Math.max(0, current - 1))}
                disabled={step === 0}
              >
                Back
              </Button>
              {step < STEPS.length - 1 ? (
                <Button
                  icon={ArrowRight}
                  onClick={() => setStep((current) => Math.min(STEPS.length - 1, current + 1))}
                >
                  Continue
                </Button>
              ) : (
                <Button icon={Download} onClick={download}>
                  Download scope
                </Button>
              )}
            </div>
          </Panel>
        </div>

        <aside className="stack">
          <section className="panel summary-box">
            <h3>Live scope estimate</h3>
            <p>Updates as you choose inputs. Nothing is sent anywhere.</p>

            <div className="stat-row">
              <span>Complexity</span>
              <strong>{summary.score}/100</strong>
            </div>
            <div className="progress" style={{ margin: "6px 0 14px" }}>
              <span
                className={`progress-fill${summary.score > 70 ? "" : " progress-fill--emerald"}`}
                style={{ width: `${summary.score}%` }}
              />
            </div>

            <div className="stat-row">
              <span>Indicative effort</span>
              <strong>{summary.weeksLow}–{summary.weeksHigh} weeks</strong>
            </div>
            <div className="stat-row">
              <span>Project type</span>
              <strong style={{ textAlign: "right" }}>{form.projectType}</strong>
            </div>
            <div className="stat-row">
              <span>Pages / screens</span>
              <strong>{form.pages}</strong>
            </div>
            <div className="stat-row">
              <span>Design</span>
              <strong>{summary.design}</strong>
            </div>
            <div className="stat-row">
              <span>Integrations</span>
              <strong>{form.integrations.length}</strong>
            </div>
            <div className="stat-row">
              <span>Content add-ons</span>
              <strong>{form.content.length}</strong>
            </div>
          </section>

          <section className="panel summary-box">
            <h3>How this is calculated</h3>
            <p>
              A visible, deterministic score from six inputs. There is no AI call, no
              hidden pricing model and no external service.
            </p>
            <ul className="summary-list">
              <li><span>Base by project type</span><strong>12–26</strong></li>
              <li><span>Pages / screens</span><strong>up to 28</strong></li>
              <li><span>Design ambition</span><strong>0–22</strong></li>
              <li><span>Integrations</span><strong>up to 24</strong></li>
              <li><span>Content support</span><strong>up to 12</strong></li>
              <li><span>Delivery pace</span><strong>−6 to 10</strong></li>
            </ul>
          </section>

          <div className="local-banner">
            <Calculator size={16} aria-hidden="true" />
            <span>
              <strong>Planning aid.</strong> The estimator stores nothing. Download or
              copy the scope to include it in a proposal or brief.
            </span>
          </div>
        </aside>
      </div>
    </>
  );
}
