import { useMemo, useState } from "react";
import {
  Download,
  FileText,
  Info,
  RefreshCw,
  Save,
  Sparkles,
  Wand2,
} from "lucide-react";

import {
  Button,
  CopyButton,
  EmptyState,
  Field,
  LocalBadge,
  Notice,
  PageHeader,
  Panel,
} from "../components";
import { downloadText } from "../format";
import { useWorkspace } from "../workspace";

const EMPTY_FORM = {
  clientName: "",
  projectName: "",
  objective: "",
  audience: "",
  deliverables: "",
  tone: "",
  timeline: "",
  budget: "",
  references: "",
  notes: "",
};

const TONES = [
  "Premium and considered",
  "Warm and human",
  "Bold and direct",
  "Technical and precise",
  "Playful and creative",
];

export default function BriefAssistantPage() {
  const { brief, saveBrief } = useWorkspace();
  const [form, setForm] = useState(() => ({ ...EMPTY_FORM, ...(brief || {}) }));
  const [notice, setNotice] = useState("");

  const hasContent = Object.entries(form).some(
    ([key, value]) => key !== "savedAt" && String(value || "").trim(),
  );

  const sections = useMemo(() => {
    const rows = [
      ["The project", [form.projectName, form.clientName && `for ${form.clientName}`].filter(Boolean).join(" ")],
      ["Objective", form.objective],
      ["Audience", form.audience],
      ["Deliverables", form.deliverables],
      ["Tone of voice", form.tone],
      ["Timeline", form.timeline],
      ["Budget reference", form.budget],
      ["References", form.references],
      ["Additional context", form.notes],
    ];
    return rows.filter(([, value]) => String(value || "").trim());
  }, [form]);

  const briefText = useMemo(() => {
    const lines = ["NEXCRAFT — PROJECT BRIEF", ""];
    sections.forEach(([label, value]) => {
      lines.push(label.toUpperCase());
      lines.push(value);
      lines.push("");
    });
    lines.push("Prepared with the NexCraft brief assistant. Review before sending.");
    return lines.join("\n");
  }, [sections]);

  function update(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function handleSave() {
    saveBrief(form);
    setNotice("Brief saved to the local workspace.");
  }

  function handleDownload() {
    downloadText(
      `nexcraft-brief-${new Date().toISOString().slice(0, 10)}.txt`,
      briefText,
    );
  }

  function handleReset() {
    setForm(EMPTY_FORM);
    setNotice("");
  }

  return (
    <>
      <PageHeader
        eyebrow="GROWTH"
        title="Turn a conversation into a clear brief."
        description="A structured brief builder that runs entirely in your browser. It shapes your notes into a consistent format for human review — no external AI service is called."
        meta={
          <>
            <span>{sections.length} completed section{sections.length === 1 ? "" : "s"}</span>
            <span>{brief?.savedAt ? `Saved ${new Date(brief.savedAt).toLocaleDateString("en-GB")}` : "Not saved yet"}</span>
          </>
        }
        actions={
          <>
            <Button variant="ghost" icon={RefreshCw} onClick={handleReset}>
              Clear
            </Button>
            <Button icon={Save} onClick={handleSave} disabled={!hasContent}>
              Save brief
            </Button>
          </>
        }
      />

      {notice && (
        <div style={{ marginBottom: 14 }}>
          <Notice
            tone="success"
            action={
              <button type="button" className="button button--plain button--sm" onClick={() => setNotice("")}>
                Dismiss
              </button>
            }
          >
            {notice}
          </Notice>
        </div>
      )}

      <div className="brief-layout">
        <Panel
          title="Brief inputs"
          description="Write in plain language. The preview updates as you type."
          actions={<LocalBadge />}
        >
          <div className="form-grid">
            <Field label="Client name">
              <input
                name="clientName"
                value={form.clientName}
                onChange={update}
                maxLength={150}
                placeholder="Who is the brief for?"
              />
            </Field>
            <Field label="Project name">
              <input
                name="projectName"
                value={form.projectName}
                onChange={update}
                maxLength={160}
                placeholder="e.g. Brand and website refresh"
              />
            </Field>
            <Field label="Objective" className="field--full">
              <textarea
                name="objective"
                rows={4}
                value={form.objective}
                onChange={update}
                maxLength={2000}
                placeholder="What does this project need to achieve?"
              />
            </Field>
            <Field label="Audience" className="field--full">
              <textarea
                name="audience"
                rows={3}
                value={form.audience}
                onChange={update}
                maxLength={1000}
                placeholder="Who are we speaking to, and what do they care about?"
              />
            </Field>
            <Field label="Deliverables" className="field--full" hint="One per line works well.">
              <textarea
                name="deliverables"
                rows={4}
                value={form.deliverables}
                onChange={update}
                maxLength={2000}
                placeholder={"Homepage and 5 inner pages\nBrand refresh\nLaunch assets"}
              />
            </Field>
            <Field label="Tone of voice">
              <select name="tone" value={form.tone} onChange={update}>
                <option value="">Not specified</option>
                {TONES.map((tone) => (
                  <option key={tone} value={tone}>
                    {tone}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Timeline">
              <input
                name="timeline"
                value={form.timeline}
                onChange={update}
                maxLength={120}
                placeholder="e.g. Ready before the spring launch"
              />
            </Field>
            <Field label="Budget reference" className="field--full" hint="Text only. This assistant does not calculate or imply pricing.">
              <input
                name="budget"
                value={form.budget}
                onChange={update}
                maxLength={120}
                placeholder="e.g. Fixed budget agreed verbally"
              />
            </Field>
            <Field label="References" className="field--full">
              <textarea
                name="references"
                rows={3}
                value={form.references}
                onChange={update}
                maxLength={1500}
                placeholder="Links, examples, competitors or inspiration"
              />
            </Field>
            <Field label="Additional context" className="field--full">
              <textarea
                name="notes"
                rows={3}
                value={form.notes}
                onChange={update}
                maxLength={2000}
                placeholder="Constraints, must-haves, decisions already made…"
              />
            </Field>
          </div>
        </Panel>

        <div className="stack">
          {hasContent ? (
            <div className="brief-preview">
              <div className="brief-preview-head">
                <span>PROJECT BRIEF</span>
                <h2>{form.projectName || "Untitled project"}</h2>
                <p>
                  {form.clientName ? `Prepared for ${form.clientName}` : "Client not specified"}
                </p>
              </div>
              <div className="brief-body">
                {sections.length === 0 ? (
                  <p className="subtle" style={{ margin: 0 }}>
                    Start writing on the left and the brief will take shape here.
                  </p>
                ) : (
                  sections.map(([label, value]) => (
                    <div className="brief-section" key={label}>
                      <h3>{label}</h3>
                      <p>{value}</p>
                    </div>
                  ))
                )}

                <div className="brief-note">
                  <Info size={14} aria-hidden="true" />
                  <span>
                    This is a template-based draft for human review. No AI model,
                    external service or automatic send is involved.
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="brief-empty">
              <EmptyState
                icon={Sparkles}
                title="Your brief will appear here"
                description="Fill in any section to see a structured project brief built from your own words."
                compact
              />
            </div>
          )}

          <div className="row wrap">
            <CopyButton value={briefText} label="Copy brief" />
            <Button variant="ghost" size="sm" icon={Download} onClick={handleDownload} disabled={!hasContent}>
              Download
            </Button>
            <Button variant="ghost" size="sm" icon={Wand2} onClick={handleSave} disabled={!hasContent}>
              Save to workspace
            </Button>
          </div>

          <div className="local-banner">
            <FileText size={16} aria-hidden="true" />
            <span>
              <strong>Offline assistant.</strong> Saved briefs live in this browser.
              A future AI integration would need a backend proxy and explicit review
              before sending anything to a client.
            </span>
          </div>
        </div>
      </div>
    </>
  );
}
