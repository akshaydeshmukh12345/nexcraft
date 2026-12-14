import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ExternalLink,
  GaugeCircle,
  Pencil,
  Printer,
  Save,
  Trash2,
  X,
} from "lucide-react";

import {
  Button,
  EmptyState,
  Field,
  LocalBadge,
  Notice,
  Panel,
  StatusPill,
} from "../components";
import { AUDIT_METRICS, CORE_VITALS, scoreTone } from "../constants";
import { formatDate, formatDateTime } from "../format";
import { useWorkspace } from "../workspace";

function ScoreRing({ label, value }) {
  const hasValue = value !== "" && value !== null && value !== undefined;
  const numeric = Number(value) || 0;
  return (
    <div className="score-card">
      <span
        className={`score-ring ${hasValue ? `score-ring--${scoreTone(numeric)}` : ""}`.trim()}
        style={hasValue ? { "--score": Math.max(0, Math.min(100, numeric)) } : undefined}
        aria-hidden="true"
      >
        <span>{hasValue ? numeric : "—"}</span>
      </span>
      <div className="score-copy">
        <strong>{label}</strong>
        <span>{hasValue ? `${scoreTone(numeric)}` : "Not measured"}</span>
      </div>
    </div>
  );
}

export default function AuditDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { audits, updateAudit, removeAudit } = useWorkspace();
  const audit = audits.find((item) => item.id === id);
  const [editing, setEditing] = useState(false);
  const [notice, setNotice] = useState("");
  const [form, setForm] = useState(null);

  if (!audit) {
    return (
      <EmptyState
        icon={GaugeCircle}
        title="Audit not found in this browser"
        description="Local audit records only exist on the device where they were recorded. Return to the audit log or create a new report."
        action={
          <div className="row wrap" style={{ justifyContent: "center" }}>
            <Button to="/audit" variant="ghost">
              Back to audits
            </Button>
            <Button to="/audit">Record an audit</Button>
          </div>
        }
      />
    );
  }

  const measured = AUDIT_METRICS.map((metric) => audit.scores?.[metric.id])
    .filter((value) => value !== "" && value !== null && value !== undefined)
    .map(Number)
    .filter((value) => Number.isFinite(value));
  const average = measured.length
    ? Math.round(measured.reduce((sum, value) => sum + value, 0) / measured.length)
    : null;

  function startEditing() {
    setForm({
      label: audit.label || "",
      url: audit.url || "",
      auditor: audit.auditor || "",
      scores: { ...audit.scores },
      vitals: { ...audit.vitals },
      findings: audit.findings || "",
      notes: audit.notes || "",
    });
    setEditing(true);
  }

  function update(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function updateScore(event) {
    const { name, value } = event.target;
    setForm((current) => ({
      ...current,
      scores: { ...current.scores, [name]: value },
    }));
  }

  function updateVital(event) {
    const { name, value } = event.target;
    setForm((current) => ({
      ...current,
      vitals: { ...current.vitals, [name]: value },
    }));
  }

  function save() {
    updateAudit(audit.id, {
      ...form,
      scores: Object.fromEntries(
        AUDIT_METRICS.map((metric) => [
          metric.id,
          form.scores[metric.id] === "" ? "" : Number(form.scores[metric.id]),
        ]),
      ),
    });
    setEditing(false);
    setNotice("Audit report updated.");
  }

  function handleRemove() {
    if (!window.confirm(`Remove the audit for ${audit.label || audit.url}?`)) return;
    removeAudit(audit.id);
    navigate("/audit");
  }

  return (
    <>
      <Link to="/audit" className="back-link">
        <ArrowLeft size={14} aria-hidden="true" /> Back to website audits
      </Link>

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

      <div className="detail-hero">
        <div className="detail-identity">
          <span className="avatar avatar--lg avatar--forest" aria-hidden="true">
            <GaugeCircle size={22} />
          </span>
          <div>
            <span className="eyebrow">WEBSITE AUDIT</span>
            <h1>{audit.label || audit.url}</h1>
            <p>
              <a href={audit.url} target="_blank" rel="noreferrer" className="text-link">
                {audit.url} <ExternalLink size={11} aria-hidden="true" style={{ display: "inline" }} />
              </a>
            </p>
            <div className="inline-meta" style={{ marginTop: 8 }}>
              <span>
                <span className="inline-meta-label">Recorded</span>
                {formatDate(audit.createdAt)}
              </span>
              <span>
                <span className="inline-meta-label">Auditor</span>
                {audit.auditor || "Not recorded"}
              </span>
              <span>
                <span className="inline-meta-label">Average</span>
                {average === null ? "Not measured" : `${average}/100`}
              </span>
            </div>
          </div>
        </div>
        <div className="detail-hero-actions">
          <LocalBadge />
          <StatusPill
            status={average === null ? "slate" : average >= 90 ? "emerald" : average >= 50 ? "amber" : "danger"}
            label={average === null ? "No scores" : `${average} average`}
          />
          <Button variant="ghost" icon={Printer} onClick={() => window.print()}>
            Print
          </Button>
          {editing ? (
            <>
              <Button variant="ghost" icon={X} onClick={() => setEditing(false)}>
                Cancel
              </Button>
              <Button icon={Save} onClick={save}>
                Save report
              </Button>
            </>
          ) : (
            <Button variant="ghost" icon={Pencil} onClick={startEditing}>
              Edit report
            </Button>
          )}
        </div>
      </div>

      <div style={{ marginTop: 16 }}>
        <Panel
          title="Scorecard"
          description="Lighthouse-style categories. Blank values mean the metric was not measured."
        >
          {editing ? (
            <div className="form-grid">
              {AUDIT_METRICS.map((metric) => (
                <Field key={metric.id} label={metric.label} hint={metric.hint}>
                  <input
                    name={metric.id}
                    type="number"
                    min="0"
                    max="100"
                    value={form.scores[metric.id] ?? ""}
                    onChange={updateScore}
                    placeholder="Not measured"
                  />
                </Field>
              ))}
            </div>
          ) : (
            <div className="score-grid">
              {AUDIT_METRICS.map((metric) => (
                <ScoreRing key={metric.id} label={metric.label} value={audit.scores?.[metric.id]} />
              ))}
            </div>
          )}
        </Panel>
      </div>

      <div style={{ marginTop: 16 }}>
        <Panel title="Core vitals" description="Measured field values recorded with the audit.">
          {editing ? (
            <div className="form-grid form-grid--3">
              {CORE_VITALS.map((vital) => (
                <Field key={vital.id} label={vital.label} hint={vital.hint}>
                  <input
                    name={vital.id}
                    value={form.vitals[vital.id] ?? ""}
                    onChange={updateVital}
                    maxLength={40}
                  />
                </Field>
              ))}
            </div>
          ) : (
            <div className="vitals-grid">
              {CORE_VITALS.map((vital) => (
                <div className="vital-card" key={vital.id}>
                  <span>{vital.label}</span>
                  <strong>{audit.vitals?.[vital.id] || "—"}</strong>
                  <em>{vital.hint}</em>
                </div>
              ))}
            </div>
          )}
        </Panel>
      </div>

      <div className="dash-grid dash-grid--even" style={{ marginTop: 16 }}>
        <Panel title="Findings" description="What the audit found and what to fix first.">
          {editing ? (
            <Field label="Findings" className="field--full">
              <textarea
                name="findings"
                rows={8}
                value={form.findings}
                onChange={update}
                maxLength={4000}
              />
            </Field>
          ) : audit.findings?.trim() ? (
            <div className="description-block">{audit.findings}</div>
          ) : (
            <p className="subtle" style={{ margin: 0 }}>
              No findings written for this report.
            </p>
          )}
        </Panel>

        <Panel title="Report details" description="Record metadata and internal context.">
          {editing ? (
            <div className="form-grid">
              <Field label="URL" required className="field--full">
                <input name="url" value={form.url} onChange={update} maxLength={300} required />
              </Field>
              <Field label="Label">
                <input name="label" value={form.label} onChange={update} maxLength={160} />
              </Field>
              <Field label="Auditor">
                <input name="auditor" value={form.auditor} onChange={update} maxLength={120} />
              </Field>
              <Field label="Internal notes" className="field--full">
                <textarea name="notes" rows={4} value={form.notes} onChange={update} maxLength={2000} />
              </Field>
            </div>
          ) : (
            <div className="kv-grid">
              <div className="kv">
                <span className="kv-label">Label</span>
                <span className="kv-value">{audit.label || "—"}</span>
              </div>
              <div className="kv">
                <span className="kv-label">URL</span>
                <span className="kv-value">
                  <a href={audit.url} target="_blank" rel="noreferrer">{audit.url}</a>
                </span>
              </div>
              <div className="kv">
                <span className="kv-label">Recorded</span>
                <span className="kv-value">{formatDateTime(audit.createdAt)}</span>
              </div>
              <div className="kv">
                <span className="kv-label">Auditor</span>
                <span className="kv-value">{audit.auditor || "—"}</span>
              </div>
              <div className="kv" style={{ gridColumn: "1 / -1" }}>
                <span className="kv-label">Internal notes</span>
                <span className="kv-value">{audit.notes || "—"}</span>
              </div>
            </div>
          )}

          <div className="divider" style={{ margin: "16px 0" }} />

          <div className="row row--between wrap">
            <span className="subtle">Stored in the local workspace only.</span>
            <Button variant="danger" size="sm" icon={Trash2} onClick={handleRemove}>
              Delete report
            </Button>
          </div>
        </Panel>
      </div>
    </>
  );
}
