import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  GaugeCircle,
  Globe2,
  Plus,
  Search,
  Sparkles,
  Trash2,
  TrendingUp,
} from "lucide-react";

import {
  Button,
  Drawer,
  EmptyState,
  Field,
  IconButton,
  Kpi,
  LocalBadge,
  Notice,
  PageHeader,
  Panel,
  StatusPill,
} from "../components";
import { AUDIT_METRICS, CORE_VITALS, scoreTone } from "../constants";
import { formatDate } from "../format";
import { useWorkspace } from "../workspace";

const EMPTY_AUDIT = {
  label: "",
  url: "",
  auditor: "",
  scores: { performance: "", accessibility: "", bestPractices: "", seo: "" },
  vitals: { lcp: "", inp: "", cls: "" },
  findings: "",
  notes: "",
};

function measuredScores(audit) {
  return AUDIT_METRICS.map((metric) => audit.scores?.[metric.id])
    .filter((value) => value !== "" && value !== null && value !== undefined)
    .map(Number)
    .filter((value) => Number.isFinite(value));
}

function AuditForm({ onCancel, onSubmit }) {
  const [form, setForm] = useState(EMPTY_AUDIT);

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

  function submit(event) {
    event.preventDefault();
    onSubmit({
      ...form,
      label: form.label.trim() || form.url.trim(),
      url: form.url.trim(),
    });
  }

  return (
    <form id="audit-form" className="stack" onSubmit={submit}>
      <div className="form-section">
        <div className="form-section-head">
          <h3>Website</h3>
          <p>Manual Lighthouse-style audit record</p>
        </div>
        <div className="form-grid">
          <Field label="URL" required className="field--full">
            <input
              name="url"
              value={form.url}
              onChange={update}
              required
              maxLength={300}
              placeholder="https://example.com"
            />
          </Field>
          <Field label="Report label">
            <input
              name="label"
              value={form.label}
              onChange={update}
              maxLength={160}
              placeholder="Homepage review"
            />
          </Field>
          <Field label="Auditor">
            <input
              name="auditor"
              value={form.auditor}
              onChange={update}
              maxLength={120}
              placeholder="Who ran the audit?"
            />
          </Field>
        </div>
      </div>

      <div className="form-section">
        <div className="form-section-head">
          <h3>Scores</h3>
          <p>Leave blank for anything you did not measure.</p>
        </div>
        <div className="form-grid">
          {AUDIT_METRICS.map((metric) => (
            <Field key={metric.id} label={metric.label} hint={metric.hint}>
              <input
                name={metric.id}
                type="number"
                min="0"
                max="100"
                value={form.scores[metric.id]}
                onChange={updateScore}
                placeholder="—"
              />
            </Field>
          ))}
        </div>
      </div>

      <div className="form-section">
        <div className="form-section-head">
          <h3>Core vitals</h3>
          <p>Record the measured value with its unit.</p>
        </div>
        <div className="form-grid form-grid--3">
          {CORE_VITALS.map((vital) => (
            <Field key={vital.id} label={vital.label} hint={vital.hint}>
              <input
                name={vital.id}
                value={form.vitals[vital.id]}
                onChange={updateVital}
                maxLength={40}
                placeholder="e.g. 1.8 s"
              />
            </Field>
          ))}
        </div>
      </div>

      <div className="form-section">
        <div className="form-section-head">
          <h3>Findings</h3>
          <p>What needs attention, and what to do next.</p>
        </div>
        <div className="form-grid">
          <Field label="Findings" className="field--full">
            <textarea
              name="findings"
              rows={4}
              value={form.findings}
              onChange={update}
              maxLength={4000}
              placeholder="Largest opportunities, quick wins, blockers…"
            />
          </Field>
          <Field label="Internal notes" className="field--full">
            <textarea
              name="notes"
              rows={3}
              value={form.notes}
              onChange={update}
              maxLength={2000}
            />
          </Field>
        </div>
      </div>

      <div className="form-actions">
        <Button variant="ghost" type="button" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" icon={Plus}>
          Save audit
        </Button>
      </div>
    </form>
  );
}

export default function AuditPage() {
  const { audits, addAudit, removeAudit } = useWorkspace();
  const [search, setSearch] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [notice, setNotice] = useState("");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return audits;
    return audits.filter((audit) =>
      [audit.label, audit.url, audit.auditor, audit.findings]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(q),
    );
  }, [audits, search]);

  const allScores = audits.flatMap(measuredScores);
  const average = allScores.length
    ? Math.round(allScores.reduce((sum, value) => sum + value, 0) / allScores.length)
    : 0;
  const best = allScores.length ? Math.max(...allScores) : 0;
  const sites = new Set(audits.map((audit) => audit.url).filter(Boolean)).size;
  const withFindings = audits.filter((audit) => audit.findings?.trim()).length;

  function handleCreate(payload) {
    const audit = addAudit({
      ...payload,
      scores: Object.fromEntries(
        AUDIT_METRICS.map((metric) => [
          metric.id,
          payload.scores[metric.id] === "" ? "" : Number(payload.scores[metric.id]),
        ]),
      ),
    });
    setFormOpen(false);
    setNotice(`Audit saved for ${audit.label}.`);
  }

  function handleRemove(audit) {
    if (!window.confirm(`Remove the audit for ${audit.label}?`)) return;
    removeAudit(audit.id);
    setNotice("Audit removed from the local workspace.");
  }

  return (
    <>
      <PageHeader
        eyebrow="GROWTH"
        title="Website audits, recorded properly."
        description="A local log of manual performance, accessibility, best-practice and SEO reviews. Scores are recorded by hand — nothing is scraped or invented."
        meta={
          <>
            <span>{audits.length} audit{audits.length === 1 ? "" : "s"}</span>
            <span>{sites} website{sites === 1 ? "" : "s"}</span>
            <span>{withFindings} with written findings</span>
          </>
        }
        actions={
          <Button icon={Plus} onClick={() => setFormOpen(true)}>
            New audit
          </Button>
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

      <div className="kpi-grid" style={{ marginBottom: 16 }}>
        <Kpi label="Audits recorded" value={audits.length} hint="Local workspace records" icon={GaugeCircle} />
        <Kpi label="Websites covered" value={sites} hint="Distinct URLs audited" icon={Globe2} tone="sky" />
        <Kpi
          label="Average score"
          value={allScores.length ? average : "—"}
          hint={allScores.length ? `Across ${allScores.length} measured metrics` : "No scores recorded yet"}
          icon={TrendingUp}
          tone="gold"
        />
        <Kpi
          label="Best metric"
          value={allScores.length ? best : "—"}
          hint={allScores.length ? "Highest measured score" : "Record a score to see this"}
          icon={Sparkles}
          tone="emerald"
        />
      </div>

      <Panel
        title="Audit history"
        description="Newest first. Open a record for the full scorecard and findings."
        actions={<LocalBadge />}
      >
        <div className="toolbar" style={{ marginBottom: 12 }}>
          <label className="search-field">
            <span className="visually-hidden">Search audits</span>
            <Search size={15} aria-hidden="true" />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search URL, label, auditor or findings…"
            />
          </label>
          <span className="toolbar-meta">{filtered.length} shown</span>
        </div>

        {audits.length === 0 ? (
          <EmptyState
            icon={GaugeCircle}
            title="No website audits yet"
            description="Record the first manual audit to track scores, core vitals and recommended fixes over time."
            action={
              <Button icon={Plus} onClick={() => setFormOpen(true)}>
                Record an audit
              </Button>
            }
            compact
          />
        ) : filtered.length === 0 ? (
          <EmptyState
            icon={Search}
            title="No audits match this search"
            description="Try a different URL, label or auditor."
            action={
              <Button variant="ghost" size="sm" onClick={() => setSearch("")}>
                Clear search
              </Button>
            }
            compact
          />
        ) : (
          <div className="audit-history">
            {filtered.map((audit) => {
              const scores = measuredScores(audit);
              const averageScore = scores.length
                ? Math.round(scores.reduce((sum, value) => sum + value, 0) / scores.length)
                : null;
              return (
                <div
                  className="audit-history-item"
                  key={audit.id}
                  style={{ display: "flex", alignItems: "center", gap: 14 }}
                >
                  <Link
                    to={`/audit/${audit.id}`}
                    style={{ flex: 1, minWidth: 0, textDecoration: "none" }}
                  >
                    <strong>{audit.label || audit.url}</strong>
                    <span>
                      {audit.url} · {formatDate(audit.createdAt)}
                      {audit.auditor ? ` · ${audit.auditor}` : ""}
                    </span>
                  </Link>
                  <div className="audit-history-scores">
                    {AUDIT_METRICS.map((metric) => {
                      const value = audit.scores?.[metric.id];
                      if (value === "" || value === null || value === undefined) {
                        return null;
                      }
                      return (
                        <span className="audit-mini-score" key={metric.id} title={`${metric.label}: ${value}`}>
                          {value}
                        </span>
                      );
                    })}
                    {averageScore === null && (
                      <StatusPill status="slate" label="No scores" />
                    )}
                  </div>
                  <Link to={`/audit/${audit.id}`} className="button button--ghost button--sm">
                    Open <ArrowUpRight size={13} aria-hidden="true" />
                  </Link>
                  <IconButton label={`Remove ${audit.label}`} onClick={() => handleRemove(audit)}>
                    <Trash2 size={15} />
                  </IconButton>
                </div>
              );
            })}
          </div>
        )}
      </Panel>

      <div className="local-banner" style={{ marginTop: 16 }}>
        <GaugeCircle size={16} aria-hidden="true" />
        <span>
          <strong>Manual audit log.</strong> No Lighthouse or third-party API is called
          from this console. Scores and vitals are entered by the team and stored in
          this browser until the backend phase.
      </span>
      </div>

      <Drawer
        open={formOpen}
        onClose={() => setFormOpen(false)}
        title="Record a website audit"
        subtitle="Enter the measurements you have actually taken."
        footer={
          <>
            <Button variant="ghost" onClick={() => setFormOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" form="audit-form">
              Save audit
            </Button>
          </>
        }
      >
        <AuditForm onSubmit={handleCreate} onCancel={() => setFormOpen(false)} />
      </Drawer>
    </>
  );
}
