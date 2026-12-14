import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  Building2,
  CalendarDays,
  FolderKanban,
  Mail,
  MessageSquare,
  Pencil,
  Phone,
  Plus,
  Users,
} from "lucide-react";

import {
  Avatar,
  Button,
  EmptyState,
  Field,
  LocalBadge,
  Modal,
  Notice,
  PageHeader,
  StatusPill,
  Tabs,
} from "../components";
import { CLIENT_STATUSES, PROJECT_STAGES, findStage } from "../constants";
import { formatDate, formatDateTime } from "../format";
import { useWorkspace } from "../workspace";

const CHANNELS = ["Email", "Call", "Meeting", "Note", "Project"];

function EditClientModal({ open, onClose, client, team, onSave }) {
  const [form, setForm] = useState({});

  if (!client) return null;

  function seed() {
    if (Object.keys(form).length === 0) {
      return {
        name: client.name || "",
        company: client.company || "",
        email: client.email || "",
        phone: client.phone || "",
        website: client.website || "",
        industry: client.industry || "",
        location: client.location || "",
        status: client.status || "prospect",
        ownerId: client.ownerId || "",
        since: client.since || "",
      };
    }
    return form;
  }

  const values = seed();

  function update(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...seed(), ...current, [name]: value }));
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Edit client"
      description="Updates the local client record."
      size="wide"
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          <Button type="submit" form="edit-client-form">Save changes</Button>
        </>
      }
    >
      <form
        id="edit-client-form"
        className="form-grid"
        onSubmit={(event) => {
          event.preventDefault();
          onSave(values);
        }}
      >
        <Field label="Name" required>
          <input name="name" value={values.name} onChange={update} required maxLength={150} />
        </Field>
        <Field label="Company">
          <input name="company" value={values.company} onChange={update} maxLength={150} />
        </Field>
        <Field label="Email">
          <input name="email" type="email" value={values.email} onChange={update} />
        </Field>
        <Field label="Phone">
          <input name="phone" value={values.phone} onChange={update} maxLength={40} />
        </Field>
        <Field label="Website">
          <input name="website" value={values.website} onChange={update} maxLength={300} />
        </Field>
        <Field label="Industry">
          <input name="industry" value={values.industry} onChange={update} maxLength={100} />
        </Field>
        <Field label="Location">
          <input name="location" value={values.location} onChange={update} maxLength={120} />
        </Field>
        <Field label="Status">
          <select name="status" value={values.status} onChange={update}>
            {CLIENT_STATUSES.map((status) => (
              <option key={status.id} value={status.id}>{status.label}</option>
            ))}
          </select>
        </Field>
        <Field label="Owner">
          <select name="ownerId" value={values.ownerId} onChange={update}>
            <option value="">Unassigned</option>
            {team.map((member) => (
              <option key={member.id} value={member.id}>{member.name}</option>
            ))}
          </select>
        </Field>
        <Field label="Client since">
          <input name="since" type="date" value={values.since} onChange={update} />
        </Field>
      </form>
    </Modal>
  );
}

export default function ClientDetailPage() {
  const { id } = useParams();
  const {
    clients,
    projects,
    team,
    updateClient,
    addClientCommunication,
    addProject,
  } = useWorkspace();
  const [tab, setTab] = useState("overview");
  const [editOpen, setEditOpen] = useState(false);
  const [notes, setNotes] = useState("");
  const [notice, setNotice] = useState("");
  const [comm, setComm] = useState({ channel: "Email", subject: "", body: "", at: "" });
  const [quickProject, setQuickProject] = useState(false);
  const [projectName, setProjectName] = useState("");

  const client = clients.find((item) => item.id === id);
  const clientProjects = projects.filter((project) => project.clientId === id);
  const owner = team.find((member) => member.id === client?.ownerId);

  if (!client) {
    return (
      <EmptyState
        icon={Building2}
        title="Client not found in this browser"
        description="Local client records only exist on the device where they were created. Return to the directory or create a new client."
        action={
          <div className="row wrap" style={{ justifyContent: "center" }}>
            <Button to="/clients" variant="ghost">Back to clients</Button>
            <Button to="/clients?new=1">Add client</Button>
          </div>
        }
      />
    );
  }

  const status = findStage(CLIENT_STATUSES, client.status);
  const notesValue = notes || client.notes || "";
  const communications = client.communications || [];

  function saveClient(patch, message) {
    updateClient(client.id, patch);
    setNotice(message);
  }

  function saveNotes() {
    saveClient({ notes }, "Client notes saved.");
  }

  function addCommunication(event) {
    event.preventDefault();
    if (!comm.body.trim()) return;
    addClientCommunication(client.id, {
      channel: comm.channel,
      subject: comm.subject.trim() || `${comm.channel} update`,
      body: comm.body.trim(),
      at: comm.at || new Date().toISOString(),
    });
    setComm({ channel: "Email", subject: "", body: "", at: "" });
    setNotice("Communication added to the client history.");
  }

  function createQuickProject(event) {
    event.preventDefault();
    const name = projectName.trim();
    if (!name) return;
    const project = addProject({
      name,
      clientId: client.id,
      client: client.company || client.name,
      stage: "discovery",
      progress: 0,
      milestones: PROJECT_STAGES.map((stage, index) => ({
        id: `${stage.id}-${Date.now()}-${index}`,
        label: stage.label,
        done: index === 0,
        due: "",
        order: index,
      })),
    });
    setQuickProject(false);
    setProjectName("");
    setNotice(`“${project.name}” created and linked to this client.`);
  }

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "projects", label: "Projects", count: clientProjects.length },
    { id: "comms", label: "Communications", count: communications.length },
    { id: "notes", label: "Notes" },
  ];

  return (
    <>
      <Link to="/clients" className="back-link">
        <ArrowLeft size={14} aria-hidden="true" /> Back to clients
      </Link>

      {notice && (
        <div style={{ marginBottom: 14 }}>
          <Notice tone="success" action={<button type="button" className="button button--plain button--sm" onClick={() => setNotice("")}>Dismiss</button>}>
            {notice}
          </Notice>
        </div>
      )}

      <div className="detail-hero">
        <div className="detail-identity">
          <Avatar name={client.company || client.name} size="lg" tone="forest" />
          <div>
            <span className="eyebrow">CLIENT PROFILE</span>
            <h1>{client.company || client.name}</h1>
            <p>
              {[client.company ? client.name : null, client.industry, client.location]
                .filter(Boolean)
                .join(" · ") || "Client relationship"}
            </p>
            <div className="inline-meta" style={{ marginTop: 8 }}>
              <span><span className="inline-meta-label">Owner</span>{owner?.name || "Unassigned"}</span>
              <span><span className="inline-meta-label">Since</span>{client.since ? formatDate(client.since) : formatDate(client.createdAt)}</span>
              <span><span className="inline-meta-label">Projects</span>{clientProjects.length}</span>
            </div>
          </div>
        </div>
        <div className="detail-hero-actions">
          <StatusPill status={status.tone} label={status.label} />
          <LocalBadge />
          {client.email && (
            <a href={`mailto:${client.email}`} className="button button--ghost">
              <Mail size={14} aria-hidden="true" /> Email
            </a>
          )}
          <Button variant="ghost" icon={Pencil} onClick={() => setEditOpen(true)}>Edit</Button>
          <Button icon={Plus} onClick={() => setQuickProject(true)}>New project</Button>
        </div>
      </div>

      <div style={{ marginTop: 16 }}>
        <Tabs tabs={tabs} value={tab} onChange={setTab} />
      </div>

      <div className="detail-layout" style={{ marginTop: 16 }}>
        <div className="detail-main">
          {tab === "overview" && (
            <>
              <section className="panel">
                <header className="panel-head">
                  <div>
                    <h2>Contact and relationship</h2>
                    <p>Everything currently known about this client, locally.</p>
                  </div>
                </header>
                <div className="panel-body">
                  <div className="kv-grid">
                    <div className="kv"><span className="kv-label">Primary contact</span><span className="kv-value">{client.name}</span></div>
                    <div className="kv"><span className="kv-label">Company</span><span className="kv-value">{client.company || "—"}</span></div>
                    <div className="kv"><span className="kv-label">Email</span><span className="kv-value">{client.email ? <a href={`mailto:${client.email}`}>{client.email}</a> : "—"}</span></div>
                    <div className="kv"><span className="kv-label">Phone</span><span className="kv-value">{client.phone || "—"}</span></div>
                    <div className="kv"><span className="kv-label">Website</span><span className="kv-value">{client.website ? <a href={client.website} target="_blank" rel="noreferrer">{client.website}</a> : "—"}</span></div>
                    <div className="kv"><span className="kv-label">Industry</span><span className="kv-value">{client.industry || "—"}</span></div>
                    <div className="kv"><span className="kv-label">Location</span><span className="kv-value">{client.location || "—"}</span></div>
                    <div className="kv"><span className="kv-label">Status</span><span className="kv-value">{status.label}</span></div>
                  </div>
                </div>
              </section>

              <section className="panel">
                <header className="panel-head">
                  <div>
                    <h2>Delivery history</h2>
                    <p>Projects linked to this client record.</p>
                  </div>
                  <Button to={`/projects?new=1&client=${client.id}`} variant="ghost" size="sm" icon={Plus}>New project</Button>
                </header>
                <div className="panel-body">
                  {clientProjects.length === 0 ? (
                    <EmptyState
                      icon={FolderKanban}
                      title="No projects yet"
                      description="Create a delivery project from this client to start tracking milestones and tasks."
                      action={<Button size="sm" onClick={() => setQuickProject(true)}>Create first project</Button>}
                      compact
                    />
                  ) : (
                    <div className="project-grid">
                      {clientProjects.map((project) => {
                        const projectStage = findStage(PROJECT_STAGES, project.stage);
                        return (
                          <Link to={`/projects/${project.id}`} className="project-card" key={project.id}>
                            <div className="project-card-head">
                              <div>
                                <h3>{project.name}</h3>
                                <p>{project.service || "Delivery project"}</p>
                              </div>
                              <StatusPill status={projectStage.tone} label={projectStage.label} />
                            </div>
                            <div className="progress-value"><span>Progress</span><strong>{project.progress || 0}%</strong></div>
                            <div className="progress"><span className="progress-fill" style={{ width: `${project.progress || 0}%` }} /></div>
                            <div className="project-card-foot">
                              <span>{project.dueDate ? `Due ${formatDate(project.dueDate)}` : "No due date"}</span>
                              <span className="text-link">Open <ArrowUpRight size={12} /></span>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              </section>
            </>
          )}

          {tab === "projects" && (
            <section className="panel" flush>
              <header className="panel-head">
                <div>
                  <h2>All projects</h2>
                  <p>Status, stage and progress for this client.</p>
                </div>
              </header>
              {clientProjects.length === 0 ? (
                <div style={{ padding: 18 }}>
                  <EmptyState icon={FolderKanban} title="No projects yet" description="Create the first delivery project for this client." action={<Button size="sm" onClick={() => setQuickProject(true)}>New project</Button>} compact />
                </div>
              ) : (
                <div className="table-wrap">
                  <table className="data-table">
                    <thead><tr><th>Project</th><th>Stage</th><th>Progress</th><th>Due</th><th /></tr></thead>
                    <tbody>
                      {clientProjects.map((project) => {
                        const projectStage = findStage(PROJECT_STAGES, project.stage);
                        return (
                          <tr key={project.id}>
                            <td><Link to={`/projects/${project.id}`} className="table-link"><span className="cell-title">{project.name}</span><span className="cell-sub">{project.service || "Delivery"}</span></Link></td>
                            <td><StatusPill status={projectStage.tone} label={projectStage.label} /></td>
                            <td className="progress-cell"><div className="progress-value"><span>{project.progress || 0}%</span></div><div className="progress"><span className="progress-fill" style={{ width: `${project.progress || 0}%` }} /></div></td>
                            <td>{project.dueDate ? formatDate(project.dueDate) : "—"}</td>
                            <td className="cell-actions"><Link to={`/projects/${project.id}`} className="button button--ghost button--sm">Open</Link></td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          )}

          {tab === "comms" && (
            <section className="panel">
              <header className="panel-head">
                <div>
                  <h2>Communication log</h2>
                  <p>A local record of calls, emails and meetings. Nothing is sent automatically.</p>
                </div>
                <LocalBadge />
              </header>
              <div className="panel-body">
                <form className="form-grid" onSubmit={addCommunication}>
                  <Field label="Channel">
                    <select value={comm.channel} onChange={(event) => setComm((current) => ({ ...current, channel: event.target.value }))}>
                      {CHANNELS.map((channel) => <option key={channel} value={channel}>{channel}</option>)}
                    </select>
                  </Field>
                  <Field label="Date and time">
                    <input type="datetime-local" value={comm.at} onChange={(event) => setComm((current) => ({ ...current, at: event.target.value }))} />
                  </Field>
                  <Field label="Subject" className="field--full">
                    <input value={comm.subject} onChange={(event) => setComm((current) => ({ ...current, subject: event.target.value }))} maxLength={160} placeholder="Proposal review call…" />
                  </Field>
                  <Field label="What happened?" required className="field--full">
                    <textarea rows={4} value={comm.body} onChange={(event) => setComm((current) => ({ ...current, body: event.target.value }))} maxLength={2000} placeholder="Summary, decisions, next steps…" required />
                  </Field>
                  <div className="field field--full" style={{ flexDirection: "row", justifyContent: "flex-end" }}>
                    <Button type="submit" icon={MessageSquare}>Add communication</Button>
                  </div>
                </form>

                <div className="divider" style={{ margin: "18px 0" }} />

                {communications.length === 0 ? (
                  <p className="subtle" style={{ margin: 0 }}>No communications logged yet.</p>
                ) : (
                  <ul className="comm-list">
                    {communications.map((item) => (
                      <li className="comm-item" key={item.id}>
                        <div className="comm-head">
                          <strong>{item.channel} · {item.subject}</strong>
                          <span>{formatDateTime(item.at)}</span>
                        </div>
                        <p>{item.body}</p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          )}

          {tab === "notes" && (
            <section className="panel">
              <header className="panel-head">
                <div>
                  <h2>Client notes</h2>
                  <p>Relationship context, preferences and internal reminders.</p>
                </div>
              </header>
              <div className="panel-body">
                <Field label="Internal notes" hint="Only visible in this local admin.">
                  <textarea rows={10} value={notesValue} onChange={(event) => setNotes(event.target.value)} maxLength={4000} />
                </Field>
                <div className="form-actions" style={{ marginTop: 12 }}>
                  <Button variant="ghost" onClick={() => setNotes(client.notes || "")}>Reset</Button>
                  <Button onClick={saveNotes}>Save notes</Button>
                </div>
              </div>
            </section>
          )}
        </div>

        <aside className="detail-side">
          <section className="side-card">
            <h3>Relationship status</h3>
            <StatusPill status={status.tone} label={status.label} />
            <Field label="Change status">
              <select value={client.status} onChange={(event) => saveClient({ status: event.target.value }, "Client status updated.")}>
                {CLIENT_STATUSES.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
              </select>
            </Field>
          </section>

          <section className="side-card">
            <h3>Quick contact</h3>
            <div className="side-list">
              <div className="side-list-item"><span>Email</span><strong>{client.email || "—"}</strong></div>
              <div className="side-list-item"><span>Phone</span><strong>{client.phone || "—"}</strong></div>
              <div className="side-list-item"><span>Location</span><strong>{client.location || "—"}</strong></div>
            </div>
            <div className="row wrap" style={{ marginTop: 10 }}>
              {client.email && <a href={`mailto:${client.email}`} className="button button--ghost button--sm"><Mail size={14} /> Email</a>}
              {client.phone && <a href={`tel:${client.phone}`} className="button button--ghost button--sm"><Phone size={14} /> Call</a>}
            </div>
          </section>

          <section className="side-card">
            <h3>Key dates</h3>
            <div className="side-list">
              <div className="side-list-item"><span>Client since</span><strong>{client.since ? formatDate(client.since) : "—"}</strong></div>
              <div className="side-list-item"><span>Added</span><strong>{formatDate(client.createdAt)}</strong></div>
              <div className="side-list-item"><span>Updated</span><strong>{formatDate(client.updatedAt)}</strong></div>
            </div>
          </section>

          <section className="side-card">
            <h3>Team</h3>
            {team.length === 0 ? (
              <>
                <p className="subtle" style={{ margin: "0 0 8px" }}>No team members yet.</p>
                <Button to="/team" variant="ghost" size="sm" icon={Users}>Add team</Button>
              </>
            ) : (
              <div className="team-chips">
                {team.slice(0, 5).map((member) => (
                  <span className="team-chip" key={member.id}><Avatar name={member.name} size="sm" /> {member.name}</span>
                ))}
              </div>
            )}
          </section>
        </aside>
      </div>

      <EditClientModal
        open={editOpen}
        onClose={() => setEditOpen(false)}
        client={client}
        team={team}
        onSave={(form) => {
          updateClient(client.id, form);
          setEditOpen(false);
          setNotice("Client profile updated.");
        }}
      />

      <Modal
        open={quickProject}
        onClose={() => setQuickProject(false)}
        title="Create a project for this client"
        description="Creates a local delivery project with the standard milestone set."
        footer={
          <>
            <Button variant="ghost" onClick={() => setQuickProject(false)}>Cancel</Button>
            <Button type="submit" form="quick-project-form" icon={Plus}>Create project</Button>
          </>
        }
      >
        <form id="quick-project-form" onSubmit={createQuickProject} className="stack">
          <Field label="Project name" required>
            <input value={projectName} onChange={(event) => setProjectName(event.target.value)} required maxLength={160} placeholder={`${client.company || client.name} — new project`} />
          </Field>
          <Notice tone="info">
            This stays in the local workspace. Milestones start at Discovery with 0% progress.
          </Notice>
        </form>
      </Modal>
    </>
  );
}
