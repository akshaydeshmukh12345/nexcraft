import { useCallback, useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CalendarClock,
  Check,
  CheckCircle2,
  ClipboardList,
  FolderKanban,
  Mail,
  MessageSquare,
  Pencil,
  Phone,
  Plus,
  Sparkles,
  UserRound,
} from "lucide-react";

import { adminApi } from "../api";
import useAdminData from "../hooks/useAdminData";
import useAdminMutation from "../hooks/useAdminMutation";
import {
  AdminState,
  Avatar,
  Button,
  CopyButton,
  EmptyState,
  Field,
  LocalBadge,
  Modal,
  Notice,
  StatusPill,
  Tabs,
} from "../components";
import { ENQUIRY_STAGES, PROJECT_STAGES, findStage, todayISO } from "../constants";
import { formatDate, formatDateTime, formatRelative, percent } from "../format";
import { useWorkspace } from "../workspace";

const BRIEF_FIELDS = [
  ["clientName", "Client name"],
  ["company", "Company"],
  ["email", "Email"],
  ["phone", "Phone"],
  ["budget", "Budget"],
  ["timeline", "Timeline"],
  ["targetAudience", "Target audience"],
];

function EditEnquiryModal({ open, onClose, enquiry, onSave }) {
  const [form, setForm] = useState({});

  useEffect(() => {
    if (!open) return;
    setForm({
      clientName: enquiry.clientName || "",
      company: enquiry.company || "",
      email: enquiry.email || "",
      phone: enquiry.phone || "",
      budget: enquiry.budget || "",
      timeline: enquiry.timeline || "",
      targetAudience: enquiry.targetAudience || "",
      projectDescription: enquiry.projectDescription || "",
      projectGoals: enquiry.projectGoals || "",
      additionalNotes: enquiry.additionalNotes || "",
    });
  }, [open, enquiry]);

  function update(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function submit(event) {
    event.preventDefault();
    onSave(form);
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Edit enquiry details"
      description="The API does not expose an enquiry-detail update route, so these changes are kept as a local edit overlay in this browser."
      size="wide"
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" form="edit-enquiry-form">
            Save local edit
          </Button>
        </>
      }
    >
      <form id="edit-enquiry-form" className="form-grid" onSubmit={submit}>
        <Field label="Client name" required>
          <input name="clientName" value={form.clientName || ""} onChange={update} required maxLength={150} />
        </Field>
        <Field label="Company">
          <input name="company" value={form.company || ""} onChange={update} maxLength={150} />
        </Field>
        <Field label="Email">
          <input name="email" type="email" value={form.email || ""} onChange={update} />
        </Field>
        <Field label="Phone">
          <input name="phone" value={form.phone || ""} onChange={update} />
        </Field>
        <Field label="Budget">
          <input name="budget" value={form.budget || ""} onChange={update} maxLength={100} />
        </Field>
        <Field label="Timeline">
          <input name="timeline" value={form.timeline || ""} onChange={update} maxLength={100} />
        </Field>
        <Field label="Target audience" className="field--full">
          <input name="targetAudience" value={form.targetAudience || ""} onChange={update} maxLength={200} />
        </Field>
        <Field label="Project description" className="field--full">
          <textarea name="projectDescription" rows={5} value={form.projectDescription || ""} onChange={update} maxLength={2000} />
        </Field>
        <Field label="Project goals" className="field--full">
          <textarea name="projectGoals" rows={3} value={form.projectGoals || ""} onChange={update} maxLength={2000} />
        </Field>
        <Field label="Additional notes" className="field--full">
          <textarea name="additionalNotes" rows={3} value={form.additionalNotes || ""} onChange={update} maxLength={1000} />
        </Field>
      </form>
    </Modal>
  );
}

function ConvertModal({ open, onClose, enquiry, onConvert, pending, error }) {
  const [name, setName] = useState("");
  const [clientName, setClientName] = useState("");
  const [budget, setBudget] = useState("");

  useEffect(() => {
    if (!open) return;
    setName(
      [enquiry.company || enquiry.clientName, enquiry.serviceNames?.[0]]
        .filter(Boolean)
        .join(" — ") || "New project",
    );
    setClientName(enquiry.company || enquiry.clientName || "");
    setBudget(enquiry.budget || "");
  }, [open, enquiry]);

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Convert to a delivery project"
      description="Creates a local project and client record, then marks the enquiry as won. Portfolio publishing stays a separate decision."
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button
            type="submit"
            form="convert-enquiry-form"
            disabled={pending}
            icon={FolderKanban}
          >
            {pending ? "Creating…" : "Create project"}
          </Button>
        </>
      }
    >
      <form
        id="convert-enquiry-form"
        className="form-grid"
        onSubmit={(event) => {
          event.preventDefault();
          onConvert({ name, clientName, budget });
        }}
      >
        <Field label="Project name" required className="field--full">
          <input value={name} onChange={(event) => setName(event.target.value)} required maxLength={160} />
        </Field>
        <Field label="Client name" required>
          <input value={clientName} onChange={(event) => setClientName(event.target.value)} required maxLength={150} />
        </Field>
        <Field label="Budget reference">
          <input value={budget} onChange={(event) => setBudget(event.target.value)} maxLength={100} />
        </Field>
        <div className="field field--full">
          <Notice tone="info">
            This writes two local records (client and project) and updates the real
            enquiry status to <strong>won</strong> through the existing API.
          </Notice>
        </div>
        {error && (
          <div className="field field--full">
            <Notice tone="danger">{error}</Notice>
          </div>
        )}
      </form>
    </Modal>
  );
}

export default function EnquiryDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    enquiryMeta,
    enquiryEdits,
    clients,
    team,
    projects,
    setEnquiryMeta,
    setEnquiryEdit,
    addEnquiryNoteLog,
    addFollowUp,
    recordEnquiryStatus,
    addClient,
    addProject,
  } = useWorkspace();

  const [tab, setTab] = useState("brief");
  const [editOpen, setEditOpen] = useState(false);
  const [convertOpen, setConvertOpen] = useState(false);
  const [notesDraft, setNotesDraft] = useState("");
  const [noteBody, setNoteBody] = useState("");
  const [followDate, setFollowDate] = useState(todayISO());
  const [followTitle, setFollowTitle] = useState("");
  const [assignee, setAssignee] = useState("");
  const [localNotice, setLocalNotice] = useState("");

  const loader = useCallback(async () => {
    const [result, services] = await Promise.all([
      adminApi.enquiry(id),
      adminApi.services({ limit: 100 }).catch(() => ({ data: [] })),
    ]);
    const serviceMap = Object.fromEntries(
      (services.data || []).map((service) => [service._id, service.title]),
    );
    return {
      enquiry: result.data,
      serviceMap,
    };
  }, [id]);

  const { data, loading, error, reload } = useAdminData(loader);
  const enquiry = data?.enquiry;
  const serviceMap = data?.serviceMap || {};

  const meta = enquiryMeta[id] || {
    assignee: "",
    followUpDate: "",
    followUps: [],
    statusHistory: [],
    notesLog: [],
  };
  const edits = enquiryEdits[id] || {};
  const merged = useMemo(() => ({ ...(enquiry || {}), ...edits }), [enquiry, edits]);
  const stage = findStage(ENQUIRY_STAGES, merged.status);
  const services = (merged.selectedServices || [])
    .map((serviceId) => serviceMap[serviceId])
    .filter(Boolean);
  const statusMutation = useAdminMutation();
  const notesMutation = useAdminMutation();
  const convertMutation = useAdminMutation();
  const convertedProject = projects.find((project) => project.id === meta.convertedProjectId);
  const matchedClient = clients.find(
    (client) =>
      (merged.email && client.email?.toLowerCase() === merged.email.toLowerCase()) ||
      (merged.clientName && client.name?.toLowerCase() === merged.clientName.toLowerCase()),
  );

  useEffect(() => {
    if (enquiry) {
      setNotesDraft(enquiry.adminNotes || "");
      setAssignee(meta.assignee || "");
    }
    // Only reseed when the record id changes, not on every workspace update.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, enquiry?._id]);

  if (!loading && !error && !enquiry) {
    return (
      <EmptyState
        icon={ClipboardList}
        title="Enquiry not found"
        description="This record may have been removed, or the link is incomplete."
        action={
          <Button to="/enquiries" variant="ghost">
            Back to enquiries
          </Button>
        }
      />
    );
  }

  async function changeStage(next) {
    if (!enquiry || next === merged.status) return;
    const result = await statusMutation.run(() =>
      adminApi.updateEnquiryStatus(enquiry._id, next),
    );
    if (result.ok) {
      recordEnquiryStatus(enquiry._id, next, merged.status);
      setLocalNotice(`Stage moved to ${findStage(ENQUIRY_STAGES, next).label}.`);
      await reload();
    }
  }

  async function saveServerNotes() {
    const result = await notesMutation.run(
      () => adminApi.addEnquiryNotes(enquiry._id, notesDraft),
      { successMessage: "Internal notes saved to the enquiry." },
    );
    if (result.ok) await reload();
  }

  function addLocalNote(event) {
    event.preventDefault();
    if (!noteBody.trim()) return;
    addEnquiryNoteLog(id, noteBody.trim());
    setNoteBody("");
    setLocalNotice("Local note added to the workspace history.");
  }

  function addFollowUpEntry(event) {
    event.preventDefault();
    if (!followDate) return;
    addFollowUp(id, {
      title: followTitle.trim() || "Follow up with the client",
      date: followDate,
      done: false,
    });
    setFollowTitle("");
    setLocalNotice("Follow-up scheduled in the local CRM.");
  }

  function toggleFollowUp(followUp) {
    setEnquiryMeta(id, {
      followUps: (meta.followUps || []).map((item) =>
        item.id === followUp.id ? { ...item, done: !item.done } : item,
      ),
    });
  }

  function saveAssignee(value) {
    setAssignee(value);
    setEnquiryMeta(id, { assignee: value });
  }

  function saveLocalEdit(form) {
    setEnquiryEdit(id, form);
    setEditOpen(false);
    setLocalNotice("Enquiry details updated as a local overlay.");
  }

  async function convertEnquiry({ name, clientName, budget }) {
    if (!enquiry) return;

    const result = await convertMutation.run(async () => {
      const statusResult = await adminApi.updateEnquiryStatus(enquiry._id, "won");

      let client = clients.find(
        (item) =>
          (merged.email && item.email?.toLowerCase() === merged.email.toLowerCase()) ||
          item.name?.toLowerCase() === clientName.toLowerCase(),
      );

      if (!client) {
        client = addClient({
          name: clientName,
          company: merged.company || clientName,
          email: merged.email || "",
          phone: merged.phone || "",
          status: "active",
          source: "Enquiry conversion",
          notes: merged.projectDescription || "",
        });
      }

      const project = addProject({
        name,
        clientId: client.id,
        client: client.name,
        service: services[0] || "",
        stage: "discovery",
        progress: 0,
        budget,
        startDate: todayISO(),
        dueDate: "",
        description: merged.projectDescription || "",
        scope: merged.projectGoals || "",
        ownerId: team.find((member) => member.name === assignee)?.id || "",
        teamIds: [],
        milestones: PROJECT_STAGES.map((projectStage, index) => ({
          id: `${projectStage.id}-${Date.now()}`,
          label: projectStage.label,
          done: false,
          due: "",
          order: index,
        })),
      });

      setEnquiryMeta(id, {
        convertedProjectId: project.id,
        convertedClientId: client.id,
      });
      recordEnquiryStatus(id, "won", merged.status);
      return { project, status: statusResult.data };
    });

    if (result.ok) {
      setConvertOpen(false);
      navigate(`/projects/${result.result.project.id}`);
    }
  }

  const history = [
    ...(meta.statusHistory || []).map((item) => ({
      id: item.id,
      at: item.at,
      icon: CheckCircle2,
      tone: "emerald",
      title: `Moved to ${findStage(ENQUIRY_STAGES, item.to).label}`,
      body: item.from
        ? `From ${findStage(ENQUIRY_STAGES, item.from).label}`
        : "First recorded stage",
    })),
    ...(meta.followUps || []).map((item) => ({
      id: item.id,
      at: item.createdAt,
      icon: CalendarClock,
      tone: "violet",
      title: item.done ? `Completed: ${item.title}` : `Follow-up: ${item.title}`,
      body: formatDate(item.date),
    })),
    ...(meta.notesLog || []).map((item) => ({
      id: item.id,
      at: item.at,
      icon: MessageSquare,
      tone: "gold",
      title: "Local note added",
      body: item.body,
    })),
  ].sort((a, b) => new Date(b.at) - new Date(a.at));

  const tabs = [
    { id: "brief", label: "Brief" },
    { id: "notes", label: "Notes & follow-ups", count: (meta.followUps || []).length + (meta.notesLog || []).length },
    { id: "activity", label: "Activity", count: history.length },
  ];

  return (
    <AdminState loading={loading} error={error} onRetry={reload}>
      <Link to="/enquiries" className="back-link">
        <ArrowLeft size={14} aria-hidden="true" /> Back to enquiries
      </Link>

      {localNotice && (
        <div style={{ marginBottom: 14 }}>
          <Notice tone="success" action={<button type="button" className="button button--plain button--sm" onClick={() => setLocalNotice("")}>Dismiss</button>}>
            {localNotice}
          </Notice>
        </div>
      )}

      {(statusMutation.error || notesMutation.error || convertMutation.error) && (
        <div style={{ marginBottom: 14 }}>
          <Notice tone="danger">
            {statusMutation.error || notesMutation.error || convertMutation.error}
          </Notice>
        </div>
      )}

      <div className="detail-hero">
        <div className="detail-identity">
          <Avatar name={merged.clientName} size="lg" tone="forest" />
          <div>
            <span className="eyebrow">ENQUIRY {merged.referenceId || ""}</span>
            <h1>{merged.clientName || "Unnamed enquiry"}</h1>
            <p>
              {[merged.company, merged.email].filter(Boolean).join(" · ") || "No company or email"}
            </p>
            <div className="inline-meta" style={{ marginTop: 8 }}>
              <span>
                <span className="inline-meta-label">Received</span>
                {formatDate(merged.createdAt)}
              </span>
              <span>
                <span className="inline-meta-label">Budget</span>
                {merged.budget || "Not specified"}
              </span>
              <span>
                <span className="inline-meta-label">Timeline</span>
                {merged.timeline || "Not specified"}
              </span>
            </div>
          </div>
        </div>

        <div className="detail-hero-actions">
          <StatusPill status={stage.tone} label={stage.label} />
          {Object.keys(edits).length > 0 && <LocalBadge label="Locally edited" />}
          {convertedProject ? (
            <Button to={`/projects/${convertedProject.id}`} variant="ghost" icon={FolderKanban}>
              Open project
            </Button>
          ) : (
            <Button variant="gold" icon={FolderKanban} onClick={() => setConvertOpen(true)}>
              Convert to project
            </Button>
          )}
          <Button variant="ghost" icon={Pencil} onClick={() => setEditOpen(true)}>
            Edit details
          </Button>
        </div>
      </div>

      <div className="stage-rail" style={{ margin: "14px 0 18px" }}>
        {ENQUIRY_STAGES.map((option, index) => {
          const activeIndex = ENQUIRY_STAGES.findIndex((item) => item.id === merged.status);
          const isDone = option.id !== "lost" && merged.status !== "lost" && index < activeIndex;
          const isLost = option.id === "lost" && merged.status === "lost";
          return (
            <button
              key={option.id}
              type="button"
              className={[
                "stage-step",
                isDone ? "is-done" : "",
                merged.status === option.id ? (isLost ? "is-lost" : "is-active") : "",
              ]
                .filter(Boolean)
                .join(" ")}
              onClick={() => changeStage(option.id)}
              disabled={statusMutation.pending}
              title={option.hint}
            >
              <span className="stage-step-dot">
                {isDone ? <Check size={10} aria-hidden="true" /> : index + 1}
              </span>
              {option.label}
            </button>
          );
        })}
      </div>

      <div className="detail-layout">
        <div className="detail-main">
          <Tabs tabs={tabs} value={tab} onChange={setTab} />

          {tab === "brief" && (
            <>
              <section className="panel">
                <header className="panel-head">
                  <div>
                    <h2>Project brief</h2>
                    <p>Exactly what the client submitted, with local edits merged in.</p>
                  </div>
                </header>
                <div className="panel-body">
                  <div className="description-block">
                    {merged.projectDescription || "The client did not include a written project description."}
                  </div>

                  <div className="kv-grid" style={{ marginTop: 18 }}>
                    {BRIEF_FIELDS.map(([key, label]) => (
                      <div className="kv" key={key}>
                        <span className="kv-label">{label}</span>
                        <span className="kv-value">
                          {key === "email" && merged.email ? (
                            <a href={`mailto:${merged.email}`}>{merged.email}</a>
                          ) : (
                            merged[key] || "—"
                          )}
                        </span>
                      </div>
                    ))}
                    <div className="kv">
                      <span className="kv-label">Services</span>
                      <span className="kv-value">
                        {services.length > 0 ? services.join(", ") : (merged.selectedServices || []).length > 0 ? "Selected service (name unavailable)" : "Not specified"}
                      </span>
                    </div>
                    <div className="kv">
                      <span className="kv-label">Privacy consent</span>
                      <span className="kv-value">
                        {merged.privacyConsent ? (
                          <span className="consent-ok">Consent recorded</span>
                        ) : (
                          <span className="consent-missing">Not recorded</span>
                        )}
                      </span>
                    </div>
                  </div>

                  {merged.projectGoals && (
                    <div style={{ marginTop: 18 }}>
                      <span className="kv-label">Project goals</span>
                      <div className="description-block">{merged.projectGoals}</div>
                    </div>
                  )}

                  {merged.additionalNotes && (
                    <div style={{ marginTop: 14 }}>
                      <span className="kv-label">Additional notes from the client</span>
                      <div className="description-block">{merged.additionalNotes}</div>
                    </div>
                  )}

                  {(merged.referenceUrls || []).length > 0 && (
                    <div style={{ marginTop: 16 }}>
                      <span className="kv-label">Reference links</span>
                      <ul className="link-list" style={{ marginTop: 6 }}>
                        {merged.referenceUrls.map((url) => (
                          <li key={url}>
                            <a href={url} target="_blank" rel="noreferrer">
                              {url}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </section>

              <section className="panel">
                <header className="panel-head">
                  <div>
                    <h2>Internal notes</h2>
                    <p>Saved to the real enquiry record through the existing notes endpoint.</p>
                  </div>
                  {notesMutation.success && <StatusPill status="emerald" label="Saved" />}
                </header>
                <div className="panel-body">
                  <Field label="Admin notes" hint="Visible to admins only. Maximum 1,000 characters.">
                    <textarea
                      rows={5}
                      value={notesDraft}
                      maxLength={1000}
                      onChange={(event) => setNotesDraft(event.target.value)}
                      placeholder="Add context for the team…"
                    />
                  </Field>
                  <div className="form-actions" style={{ marginTop: 12 }}>
                    <Button variant="ghost" onClick={() => setNotesDraft(enquiry.adminNotes || "")}>
                      Reset
                    </Button>
                    <Button onClick={saveServerNotes} disabled={notesMutation.pending}>
                      {notesMutation.pending ? "Saving…" : "Save to enquiry"}
                    </Button>
                  </div>
                </div>
              </section>
            </>
          )}

          {tab === "notes" && (
            <>
              <section className="panel">
                <header className="panel-head">
                  <div>
                    <h2>Follow-ups</h2>
                    <p>Scheduled in the local CRM workspace, not sent to the client.</p>
                  </div>
                  <LocalBadge />
                </header>
                <div className="panel-body">
                  <form className="form-grid" onSubmit={addFollowUpEntry}>
                    <Field label="Due date" required>
                      <input
                        type="date"
                        value={followDate}
                        onChange={(event) => setFollowDate(event.target.value)}
                        required
                      />
                    </Field>
                    <Field label="What needs to happen?">
                      <input
                        value={followTitle}
                        onChange={(event) => setFollowTitle(event.target.value)}
                        placeholder="Send the proposal, book a call…"
                        maxLength={160}
                      />
                    </Field>
                    <div className="field field--full" style={{ flexDirection: "row", justifyContent: "flex-end" }}>
                      <Button type="submit" icon={Plus}>
                        Add follow-up
                      </Button>
                    </div>
                  </form>

                  <div className="divider" style={{ margin: "16px 0" }} />

                  {(meta.followUps || []).length === 0 ? (
                    <EmptyState
                      icon={CalendarClock}
                      title="No follow-ups scheduled"
                      description="Add the next action so the overview can surface it when it becomes due."
                      compact
                    />
                  ) : (
                    <ul className="followup-list">
                      {meta.followUps.map((followUp) => (
                        <li className="followup-item" key={followUp.id}>
                          <span className="followup-date">
                            {followUp.date?.slice(8, 10)}
                            <em>{formatDate(followUp.date).slice(3, 6)}</em>
                          </span>
                          <div className="followup-body">
                            <strong style={followUp.done ? { textDecoration: "line-through", color: "var(--faint)" } : undefined}>
                              {followUp.title}
                            </strong>
                            <span>
                              {formatDate(followUp.date)}
                              {followUp.done ? " · completed" : followUp.date < todayISO() ? " · overdue" : ""}
                            </span>
                          </div>
                          <Button variant="ghost" size="sm" onClick={() => toggleFollowUp(followUp)}>
                            {followUp.done ? "Reopen" : "Mark done"}
                          </Button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </section>

              <section className="panel">
                <header className="panel-head">
                  <div>
                    <h2>Working notes</h2>
                    <p>A dated local log for context the enquiry record cannot store.</p>
                  </div>
                  <LocalBadge />
                </header>
                <div className="panel-body">
                  <form onSubmit={addLocalNote} className="note-form">
                    <textarea
                      rows={3}
                      value={noteBody}
                      onChange={(event) => setNoteBody(event.target.value)}
                      placeholder="Call summary, scope change, decision…"
                      maxLength={1200}
                    />
                    <div className="row row--between">
                      <span className="subtle">{noteBody.length}/1200</span>
                      <Button type="submit" icon={MessageSquare} disabled={!noteBody.trim()}>
                        Add note
                      </Button>
                    </div>
                  </form>

                  <div className="divider" style={{ margin: "16px 0" }} />

                  {(meta.notesLog || []).length === 0 ? (
                    <p className="subtle" style={{ margin: 0 }}>
                      No local notes yet.
                    </p>
                  ) : (
                    <ul className="note-list">
                      {meta.notesLog.map((note) => (
                        <li className="note-item" key={note.id}>
                          <div className="note-head">
                            <span>Local note</span>
                            <span>{formatRelative(note.at)}</span>
                          </div>
                          <p>{note.body}</p>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </section>
            </>
          )}

          {tab === "activity" && (
            <section className="panel">
              <header className="panel-head">
                <div>
                  <h2>Activity history</h2>
                  <p>Real status changes plus locally recorded follow-ups and notes.</p>
                </div>
                <LocalBadge label="Mixed sources" />
              </header>
              <div className="panel-body">
                {history.length === 0 ? (
                  <EmptyState
                    icon={Sparkles}
                    title="No activity recorded yet"
                    description="Stage changes, follow-ups and local notes will build a timeline here."
                    compact
                  />
                ) : (
                  <ul className="timeline">
                    {history.map((item) => {
                      const Icon = item.icon;
                      return (
                        <li className="timeline-item" key={item.id}>
                          <span className={`timeline-dot${item.tone && item.tone !== "gold" ? ` timeline-dot--${item.tone}` : ""}`} />
                          <div className="timeline-body">
                            <strong>
                              <Icon size={13} style={{ display: "inline", marginRight: 6 }} aria-hidden="true" />
                              {item.title}
                            </strong>
                            <p>{item.body}</p>
                            <time>{formatDateTime(item.at)}</time>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            </section>
          )}
        </div>

        <aside className="detail-side">
          <section className="side-card">
            <h3>Stage</h3>
            <StatusPill status={stage.tone} label={stage.label} />
            <p className="subtle" style={{ margin: "8px 0 10px" }}>
              {stage.hint}
            </p>
            <Field label="Move to">
              <select
                value={merged.status}
                onChange={(event) => changeStage(event.target.value)}
                disabled={statusMutation.pending}
              >
                {ENQUIRY_STAGES.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.label}
                  </option>
                ))}
              </select>
            </Field>
          </section>

          <section className="side-card">
            <h3>Ownership</h3>
            <Field label="Assignee" hint={team.length === 0 ? "No team members yet. Type a name or add the team first." : "Local workspace assignment."}>
              <input
                value={assignee}
                onChange={(event) => saveAssignee(event.target.value)}
                placeholder="Unassigned"
                list="team-assignees"
                maxLength={80}
              />
              <datalist id="team-assignees">
                {team.map((member) => (
                  <option key={member.id} value={member.name}>
                    {member.role}
                  </option>
                ))}
              </datalist>
            </Field>
            {team.length === 0 && (
              <Link to="/team" className="text-link" style={{ display: "inline-block", marginTop: 8 }}>
                Add a team member <ArrowRight size={12} aria-hidden="true" />
              </Link>
            )}
          </section>

          <section className="side-card">
            <h3>Contact</h3>
            <div className="side-list">
              <div className="side-list-item">
                <span>Email</span>
                <strong>{merged.email ? <a href={`mailto:${merged.email}`} className="text-link">{merged.email}</a> : "—"}</strong>
              </div>
              <div className="side-list-item">
                <span>Phone</span>
                <strong>{merged.phone || "—"}</strong>
              </div>
              <div className="side-list-item">
                <span>Company</span>
                <strong>{merged.company || "—"}</strong>
              </div>
            </div>
            <div className="row wrap" style={{ marginTop: 10 }}>
              {merged.email && (
                <>
                  <a href={`mailto:${merged.email}`} className="button button--ghost button--sm">
                    <Mail size={14} aria-hidden="true" /> Email
                  </a>
                  <CopyButton value={merged.email} label="Copy" />
                </>
              )}
              {merged.phone && (
                <a href={`tel:${merged.phone}`} className="button button--ghost button--sm">
                  <Phone size={14} aria-hidden="true" /> Call
                </a>
              )}
            </div>
          </section>

          <section className="side-card">
            <h3>Client record</h3>
            {matchedClient ? (
              <>
                <p className="subtle" style={{ margin: "0 0 8px" }}>
                  Matched to a local client record.
                </p>
                <Button to={`/clients/${matchedClient.id}`} variant="ghost" size="sm" icon={UserRound}>
                  Open client
                </Button>
              </>
            ) : (
              <>
                <p className="subtle" style={{ margin: "0 0 8px" }}>
                  Not in the client directory yet. Converting the enquiry creates one
                  automatically.
                </p>
                <Button variant="ghost" size="sm" icon={Plus} onClick={() => setConvertOpen(true)}>
                  Create client via project
                </Button>
              </>
            )}
          </section>

          <section className="side-card">
            <h3>At a glance</h3>
            <div className="stat-row">
              <span>Stage progress</span>
              <strong>
                {merged.status === "lost"
                  ? "Closed"
                  : `${percent(
                      ENQUIRY_STAGES.findIndex((item) => item.id === merged.status),
                      ENQUIRY_STAGES.length - 2,
                    )}%`}
              </strong>
            </div>
            <div className="stat-row">
              <span>Follow-ups</span>
              <strong>{(meta.followUps || []).length}</strong>
            </div>
            <div className="stat-row">
              <span>Local notes</span>
              <strong>{(meta.notesLog || []).length}</strong>
            </div>
            <div className="stat-row">
              <span>Reference</span>
              <strong>{merged.referenceId || "—"}</strong>
            </div>
            <div className="quote-preview" style={{ marginTop: 12, padding: 14 }}>
              <p className="subtle" style={{ margin: 0 }}>
                Enquiry details and internal notes write through the existing API.
                Assignment, follow-ups, local edits and the working-note log stay in
                this browser until the backend phase.
              </p>
            </div>
          </section>
        </aside>
      </div>

      <EditEnquiryModal
        open={editOpen}
        onClose={() => setEditOpen(false)}
        enquiry={merged}
        onSave={saveLocalEdit}
      />

      <ConvertModal
        open={convertOpen}
        onClose={() => setConvertOpen(false)}
        enquiry={{ ...merged, serviceNames: services }}
        onConvert={convertEnquiry}
        pending={convertMutation.pending}
        error={convertMutation.error}
      />
    </AdminState>
  );
}
