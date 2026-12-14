import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  Archive,
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  Check,
  ClipboardList,
  Clock3,
  FileText,
  FolderKanban,
  Mail,
  Pencil,
  Plus,
  Sparkles,
  Users,
} from "lucide-react";

import {
  Avatar,
  Button,
  EmptyState,
  Field,
  IconButton,
  LocalBadge,
  Modal,
  Notice,
  Progress,
  StatusPill,
} from "../components";
import { PROJECT_STAGES, findStage, todayISO } from "../constants";
import { formatDate, formatDateTime, percent } from "../format";
import { useWorkspace } from "../workspace";

function EditProjectModal({ open, onClose, project, clients, team, onSave }) {
  const [form, setForm] = useState({});

  useEffect(() => {
    if (!open || !project) return;
    setForm({
      name: project.name || "",
      client: project.client || "",
      clientId: project.clientId || "",
      service: project.service || "",
      dueDate: project.dueDate || "",
      budget: project.budget || "",
      ownerId: project.ownerId || "",
      description: project.description || "",
      scope: project.scope || "",
    });
  }, [open, project]);

  if (!project) return null;

  function update(event) {
    const { name, value } = event.target;
    if (name === "clientId") {
      const client = clients.find((item) => item.id === value);
      setForm((current) => ({ ...current, clientId: value, client: client ? client.name : current.client }));
      return;
    }
    setForm((current) => ({ ...current, [name]: value }));
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Edit project"
      description="Updates the local delivery record and adds an activity entry."
      size="wide"
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          <Button type="submit" form="detail-project-form">Save changes</Button>
        </>
      }
    >
      <form
        id="detail-project-form"
        className="form-grid"
        onSubmit={(event) => {
          event.preventDefault();
          onSave(form);
        }}
      >
        <Field label="Project name" required className="field--full">
          <input name="name" value={form.name || ""} onChange={update} required maxLength={160} />
        </Field>
        <Field label="Client">
          <input name="client" value={form.client || ""} onChange={update} maxLength={150} />
        </Field>
        <Field label="Link to client">
          <select name="clientId" value={form.clientId || ""} onChange={update}>
            <option value="">No linked client</option>
            {clients.map((client) => (
              <option key={client.id} value={client.id}>{client.name}</option>
            ))}
          </select>
        </Field>
        <Field label="Primary service">
          <input name="service" value={form.service || ""} onChange={update} maxLength={120} />
        </Field>
        <Field label="Owner">
          <select name="ownerId" value={form.ownerId || ""} onChange={update}>
            <option value="">Unassigned</option>
            {team.map((member) => (
              <option key={member.id} value={member.id}>{member.name} · {member.role}</option>
            ))}
          </select>
        </Field>
        <Field label="Budget">
          <input name="budget" value={form.budget || ""} onChange={update} maxLength={100} />
        </Field>
        <Field label="Due date">
          <input name="dueDate" type="date" value={form.dueDate || ""} onChange={update} />
        </Field>
        <Field label="Description" className="field--full">
          <textarea name="description" rows={4} value={form.description || ""} onChange={update} maxLength={4000} />
        </Field>
        <Field label="Scope" className="field--full">
          <textarea name="scope" rows={3} value={form.scope || ""} onChange={update} maxLength={4000} />
        </Field>
      </form>
    </Modal>
  );
}

export default function ProjectDetailPage() {
  const { id } = useParams();
  const {
    projects,
    clients,
    team,
    enquiryMeta,
    updateProject,
    toggleProjectTask,
    addProjectTask,
    addClientCommunication,
  } = useWorkspace();
  const [editOpen, setEditOpen] = useState(false);
  const [notes, setNotes] = useState("");
  const [taskTitle, setTaskTitle] = useState("");
  const [taskError, setTaskError] = useState("");
  const [notice, setNotice] = useState("");

  const project = projects.find((item) => item.id === id);

  useEffect(() => {
    if (project) setNotes(project.notes || "");
  }, [project?.id, project?.notes]);

  const client = clients.find((item) => item.id === project?.clientId);
  const owner = team.find((member) => member.id === project?.ownerId);
  const projectTeam = (project?.teamIds || [])
    .map((memberId) => team.find((member) => member.id === memberId))
    .filter(Boolean);

  const sourceEnquiryId = useMemo(
    () =>
      Object.entries(enquiryMeta || {}).find(
        ([, meta]) => meta.convertedProjectId === id,
      )?.[0],
    [enquiryMeta, id],
  );

  if (!project) {
    return (
      <EmptyState
        icon={FolderKanban}
        title="Project not found in this browser"
        description="Local workspace records only exist on the device where they were created. Try the projects list or create a new project."
        action={
          <div className="row wrap" style={{ justifyContent: "center" }}>
            <Button to="/projects" variant="ghost">Back to projects</Button>
            <Button to="/projects?new=1">Create project</Button>
          </div>
        }
      />
    );
  }

  const stage = findStage(PROJECT_STAGES, project.stage);
  const stageIndex = PROJECT_STAGES.findIndex((item) => item.id === project.stage);
  const milestones = project.milestones || [];
  const doneMilestones = milestones.filter((milestone) => milestone.done).length;
  const tasks = project.tasks || [];
  const openTasks = tasks.filter((task) => !task.done).length;
  const overdue = project.dueDate && project.dueDate < todayISO() && !["launch", "support"].includes(project.stage);
  const activity = project.activity || [];

  function save(patch, message, activityNote) {
    updateProject(project.id, patch, activityNote);
    setNotice(message);
  }

  function moveStage(nextStage) {
    const index = PROJECT_STAGES.findIndex((item) => item.id === nextStage);
    const nextProgress = Math.round(percent(index, PROJECT_STAGES.length - 1));
    const nextMilestones = milestones.map((milestone, milestoneIndex) => ({
      ...milestone,
      done: milestoneIndex <= index,
    }));
    save(
      { stage: nextStage, progress: nextProgress, milestones: nextMilestones },
      `Stage moved to ${findStage(PROJECT_STAGES, nextStage).label}.`,
      `Stage moved to ${findStage(PROJECT_STAGES, nextStage).label}`,
    );
  }

  function toggleMilestone(milestone) {
    const nextMilestones = milestones.map((item) =>
      item.id === milestone.id ? { ...item, done: !item.done } : item,
    );
    const done = nextMilestones.filter((item) => item.done).length;
    save(
      { milestones: nextMilestones, progress: Math.round(percent(done, nextMilestones.length)) },
      "Milestone updated.",
      `${milestone.label} marked ${milestone.done ? "open" : "complete"}`,
    );
  }

  function handleAddTask(event) {
    event.preventDefault();
    if (!taskTitle.trim()) return;
    addProjectTask(project.id, taskTitle.trim());
    setTaskTitle("");
    setTaskError("");
    setNotice("Task added to the project board.");
  }

  function handleNoteSave() {
    save({ notes }, "Project notes saved.", "Project notes updated");
  }

  function archiveProject() {
    updateProject(project.id, { archived: !project.archived }, project.archived ? "Project restored" : "Project archived");
    setNotice(project.archived ? "Project restored." : "Project archived.");
  }

  function logClientUpdate() {
    if (!client) return;
    addClientCommunication(client.id, {
      channel: "Project",
      subject: `Project update: ${project.name}`,
      body: notes || "Project record reviewed from the delivery workspace.",
    });
    setNotice("A copy of the notes was added to the client communication log.");
  }

  return (
    <>
      <Link to="/projects" className="back-link">
        <ArrowLeft size={14} aria-hidden="true" /> Back to projects
      </Link>

      {notice && (
        <div style={{ marginBottom: 14 }}>
          <Notice tone="success" action={<button type="button" className="button button--plain button--sm" onClick={() => setNotice("")}>Dismiss</button>}>
            {notice}
          </Notice>
        </div>
      )}

      {taskError && (
        <div style={{ marginBottom: 14 }}>
          <Notice tone="danger">{taskError}</Notice>
        </div>
      )}

      <div className="detail-hero detail-hero--project">
        <div className="project-hero-top">
          <div className="detail-identity">
            <Avatar name={project.name} size="lg" tone="forest" />
            <div>
              <span className="eyebrow">DELIVERY PROJECT</span>
              <h1>{project.name}</h1>
              <p>
                {project.client || "No client linked"}
                {project.service ? ` · ${project.service}` : ""}
              </p>
              <div className="inline-meta" style={{ marginTop: 8 }}>
                <span>
                  <span className="inline-meta-label">Owner</span>
                  {owner?.name || "Unassigned"}
                </span>
                <span>
                  <span className="inline-meta-label">Start</span>
                  {project.startDate ? formatDate(project.startDate) : "—"}
                </span>
                <span style={overdue ? { color: "var(--danger)" } : undefined}>
                  <span className="inline-meta-label">Due</span>
                  {project.dueDate ? formatDate(project.dueDate) : "—"}
                  {overdue ? " · overdue" : ""}
                </span>
              </div>
            </div>
          </div>

          <div className="detail-hero-actions">
            <StatusPill status={stage.tone} label={stage.label} />
            <LocalBadge />
            {project.archived && <StatusPill status="slate" label="Archived" />}
            <Button variant="ghost" icon={Pencil} onClick={() => setEditOpen(true)}>Edit</Button>
            <Button variant={project.archived ? "ghost" : "subtle"} icon={Archive} onClick={archiveProject}>
              {project.archived ? "Restore" : "Archive"}
            </Button>
          </div>
        </div>

        <div className="project-hero-progress">
          <div>
            <div className="progress-value">
              <span>Overall progress</span>
              <strong>{project.progress || 0}%</strong>
            </div>
            <Progress value={project.progress} tone={stage.tone === "emerald" ? "emerald" : "gold"} />
          </div>
          <span className="subtle">{doneMilestones}/{milestones.length} milestones · {openTasks} open tasks</span>
        </div>
      </div>

      <div className="stage-rail" style={{ margin: "14px 0 18px" }}>
        {PROJECT_STAGES.map((option, index) => {
          const done = index < stageIndex && project.stage !== "support";
          return (
            <button
              key={option.id}
              type="button"
              className={[
                "stage-step",
                done ? "is-done" : "",
                project.stage === option.id ? "is-active" : "",
              ].filter(Boolean).join(" ")}
              onClick={() => moveStage(option.id)}
              title={`Move to ${option.label}`}
            >
              <span className="stage-step-dot">{done ? <Check size={10} /> : index + 1}</span>
              {option.label}
            </button>
          );
        })}
      </div>

      <div className="detail-layout">
        <div className="detail-main">
          <section className="panel">
            <header className="panel-head">
              <div>
                <h2>Milestones</h2>
                <p>Toggle each deliverable checkpoint. Progress recalculates from the milestones.</p>
              </div>
              <StatusPill status="gold" label={`${doneMilestones}/${milestones.length} done`} />
            </header>
            <div className="panel-body">
              {milestones.length === 0 ? (
                <EmptyState icon={ClipboardList} title="No milestones yet" description="This project was created before milestones existed. Regenerate it from the edit flow or add tasks below." compact />
              ) : (
                <ul className="milestone-list">
                  {milestones.map((milestone) => (
                    <li className={milestone.done ? "milestone-item is-done" : "milestone-item"} key={milestone.id}>
                      <button
                        type="button"
                        className="milestone-marker"
                        onClick={() => toggleMilestone(milestone)}
                        aria-label={`${milestone.done ? "Reopen" : "Complete"} ${milestone.label}`}
                      >
                        {milestone.done ? <Check size={11} /> : ""}
                      </button>
                      <div className="milestone-body">
                        <div>
                          <strong>{milestone.label}</strong>
                          {milestone.due && <span>{formatDate(milestone.due)}</span>}
                        </div>
                        <button type="button" className="button button--plain button--sm" onClick={() => toggleMilestone(milestone)}>
                          {milestone.done ? "Reopen" : "Complete"}
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>

          <section className="panel">
            <header className="panel-head">
              <div>
                <h2>Task board</h2>
                <p>Small next actions for the delivery team. Stored locally.</p>
              </div>
              <StatusPill status="sky" label={`${openTasks} open`} />
            </header>
            <div className="panel-body">
              {tasks.length === 0 ? (
                <p className="subtle" style={{ margin: "0 0 8px" }}>
                  No tasks yet. Add the first next action below.
                </p>
              ) : (
                <ul className="task-list">
                  {tasks.map((task) => (
                    <li className={task.done ? "task-item is-done" : "task-item"} key={task.id}>
                      <input
                        type="checkbox"
                        checked={Boolean(task.done)}
                        onChange={() => toggleProjectTask(project.id, task.id)}
                        aria-label={`Toggle ${task.title}`}
                      />
                      <span>{task.title}</span>
                    </li>
                  ))}
                </ul>
              )}

              <form className="inline-form" onSubmit={handleAddTask}>
                <input
                  className="input"
                  value={taskTitle}
                  onChange={(event) => setTaskTitle(event.target.value)}
                  placeholder="Add a task and press Enter…"
                  maxLength={200}
                />
                <Button type="submit" size="sm" icon={Plus}>Add</Button>
              </form>
            </div>
          </section>

          <section className="panel">
            <header className="panel-head">
              <div>
                <h2>Scope and notes</h2>
                <p>Working context for this project, saved in the local workspace.</p>
              </div>
            </header>
            <div className="panel-body">
              <div className="kv-grid">
                <div className="kv">
                  <span className="kv-label">Description</span>
                  <span className="kv-value">{project.description || "No description yet."}</span>
                </div>
                <div className="kv">
                  <span className="kv-label">Scope</span>
                  <span className="kv-value">{project.scope || "No scope notes yet."}</span>
                </div>
              </div>

              <Field label="Project notes" hint="Only visible in this local admin." className="field--full">
                <textarea rows={5} value={notes} onChange={(event) => setNotes(event.target.value)} maxLength={4000} placeholder="Decisions, risks, client feedback…" />
              </Field>
              <div className="row row--between" style={{ marginTop: 10 }}>
                <span className="subtle">{notes.length}/4000</span>
                <div className="row">
                  {client && (
                    <Button variant="ghost" size="sm" onClick={logClientUpdate} icon={Mail}>
                      Copy to client log
                    </Button>
                  )}
                  <Button size="sm" onClick={handleNoteSave}>Save notes</Button>
                </div>
              </div>
            </div>
          </section>

          <section className="panel">
            <header className="panel-head">
              <div>
                <h2>Activity</h2>
                <p>Project-local events, newest first.</p>
              </div>
              <LocalBadge />
            </header>
            <div className="panel-body">
              {activity.length === 0 ? (
                <p className="subtle" style={{ margin: 0 }}>No activity recorded yet.</p>
              ) : (
                <ul className="activity-list">
                  {activity.map((item) => (
                    <li className="activity-item" key={item.id}>
                      <span className={`activity-icon${item.type === "update" ? " activity-icon--sky" : ""}`}>
                        <Sparkles size={14} aria-hidden="true" />
                      </span>
                      <div className="activity-body">
                        <p>{item.text}</p>
                        <span>{formatDateTime(item.at)}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        </div>

        <aside className="detail-side">
          <section className="side-card">
            <h3>Client</h3>
            {client ? (
              <>
                <div className="side-list-item" style={{ marginBottom: 8 }}>
                  <span>{client.company || "Client record"}</span>
                  <strong>{client.name}</strong>
                </div>
                <Button to={`/clients/${client.id}`} variant="ghost" size="sm" icon={ArrowUpRight}>
                  Open client profile
                </Button>
              </>
            ) : (
              <>
                <p className="subtle" style={{ margin: "0 0 8px" }}>
                  No client is linked to this project yet.
                </p>
                <Button to="/clients?new=1" variant="ghost" size="sm" icon={Plus}>
                  Create client
                </Button>
              </>
            )}
            {sourceEnquiryId && (
              <Link to={`/enquiries/${sourceEnquiryId}`} className="text-link" style={{ display: "inline-block", marginTop: 10 }}>
                Source enquiry <ArrowUpRight size={12} aria-hidden="true" />
              </Link>
            )}
          </section>

          <section className="side-card">
            <h3>Team</h3>
            {owner ? (
              <div className="side-list-item" style={{ marginBottom: 8 }}>
                <span>Owner</span>
                <strong>{owner.name}</strong>
              </div>
            ) : (
              <p className="subtle" style={{ margin: "0 0 8px" }}>No owner assigned.</p>
            )}
            <div className="team-chips">
              {projectTeam.length === 0 ? (
                <span className="subtle">No additional team members.</span>
              ) : (
                projectTeam.map((member) => (
                  <span className="team-chip" key={member.id}>
                    <Avatar name={member.name} size="sm" /> {member.name}
                  </span>
                ))
              )}
            </div>
            {team.length === 0 && (
              <Button to="/team" variant="ghost" size="sm" icon={Users} style={{ marginTop: 10 }}>
                Add the team
              </Button>
            )}
          </section>

          <section className="side-card">
            <h3>Commercials</h3>
            <div className="side-list">
              <div className="side-list-item"><span>Budget reference</span><strong>{project.budget || "—"}</strong></div>
              <div className="side-list-item"><span>Start date</span><strong>{project.startDate ? formatDate(project.startDate) : "—"}</strong></div>
              <div className="side-list-item"><span>Due date</span><strong style={overdue ? { color: "var(--danger)" } : undefined}>{project.dueDate ? formatDate(project.dueDate) : "—"}</strong></div>
              <div className="side-list-item"><span>Service</span><strong>{project.service || "—"}</strong></div>
              <div className="side-list-item"><span>Created</span><strong>{formatDate(project.createdAt)}</strong></div>
            </div>
            <p className="subtle" style={{ margin: "10px 0 0" }}>
              No revenue or invoice record is implied. Budget is a text reference saved with the local project.
            </p>
          </section>

          <section className="side-card">
            <h3>Quick actions</h3>
            <div className="stack" style={{ gap: 8 }}>
              <Button variant="ghost" size="sm" icon={Pencil} onClick={() => setEditOpen(true)}>Edit project details</Button>
              <Button variant="ghost" size="sm" icon={CalendarDays} onClick={() => moveStage("review")}>Send to review</Button>
              <Button variant="ghost" size="sm" icon={FileText} onClick={() => setNotes(notes)}>Review notes</Button>
              <Button variant="ghost" size="sm" icon={Clock3} onClick={() => save({ stage: "support", progress: 100 }, "Project moved to support.", "Project moved to support")}>Move to support</Button>
            </div>
          </section>
        </aside>
      </div>

      <EditProjectModal
        open={editOpen}
        onClose={() => setEditOpen(false)}
        project={project}
        clients={clients}
        team={team}
        onSave={(form) => {
          updateProject(project.id, form, "Project details updated");
          setEditOpen(false);
          setNotice("Project details updated.");
        }}
      />
    </>
  );
}
