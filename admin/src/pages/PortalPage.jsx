import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Download,
  FolderKanban,
  MonitorSmartphone,
  ShieldCheck,
} from "lucide-react";

import {
  Avatar,
  Button,
  EmptyState,
  LocalBadge,
  PageHeader,
  Panel,
} from "../components";
import { PROJECT_STAGES, findStage, todayISO } from "../constants";
import { formatDate } from "../format";
import { useWorkspace } from "../workspace";

export default function PortalPage() {
  const { projects, clients, team } = useWorkspace();
  const [selectedId, setSelectedId] = useState(() => projects[0]?.id || "");

  const project = useMemo(
    () => projects.find((item) => item.id === selectedId) || projects[0] || null,
    [projects, selectedId],
  );
  const client = clients.find((item) => item.id === project?.clientId);
  const owner = team.find((member) => member.id === project?.ownerId);
  const projectTeam = (project?.teamIds || [])
    .map((id) => team.find((member) => member.id === id))
    .filter(Boolean);

  if (!project) {
    return (
      <>
        <PageHeader
          eyebrow="DELIVERY"
          title="Client portal preview."
          description="See exactly what a client would see for a live project — built from your local workspace records only."
          meta={<><span>No projects yet</span><span>Preview is empty until work exists</span></>}
          actions={
            <Button to="/projects?new=1" icon={FolderKanban}>
              Create a project
            </Button>
          }
        />
        <EmptyState
          icon={MonitorSmartphone}
          title="The portal preview needs a project"
          description="Create a delivery project in the local workspace and the client-facing portal will render it here. No sample clients or fabricated projects are used."
          action={
            <div className="row wrap" style={{ justifyContent: "center" }}>
              <Button to="/projects" variant="ghost">
                View projects
              </Button>
              <Button to="/projects?new=1">Create project</Button>
            </div>
          }
        />
        <div className="local-banner" style={{ marginTop: 16 }}>
          <MonitorSmartphone size={16} aria-hidden="true" />
          <span>
            <strong>Design preview.</strong> The portal does not exist for clients yet.
            Once a project is created locally, its real record powers this preview.
          </span>
        </div>
      </>
    );
  }

  const stage = findStage(PROJECT_STAGES, project.stage);
  const stageIndex = PROJECT_STAGES.findIndex((item) => item.id === project.stage);
  const milestones =
    (project.milestones || []).length > 0
      ? project.milestones.map((milestone, index) => ({
          id: milestone.id,
          label: milestone.label,
          done: Boolean(milestone.done),
          meta: milestone.due
            ? formatDate(milestone.due)
            : index <= stageIndex
              ? "Complete"
              : "Upcoming",
        }))
      : PROJECT_STAGES.map((item, index) => ({
          id: item.id,
          label: item.label,
          done: index < stageIndex || project.stage === "support",
          meta: index < stageIndex ? "Complete" : index === stageIndex ? "In progress" : "Upcoming",
        }));

  const openTasks = (project.tasks || []).filter((task) => !task.done).slice(0, 4);
  const updates = (project.activity || []).slice(0, 4);
  const deliverables = (project.deliverables || []).slice(0, 5);
  const approvals = (project.approvals || []).slice(0, 3);
  const dueSoon =
    project.dueDate && project.dueDate >= todayISO() && project.dueDate
      ? formatDate(project.dueDate)
      : project.dueDate
        ? `${formatDate(project.dueDate)} (passed)`
        : "To be confirmed";

  return (
    <>
      <PageHeader
        eyebrow="DELIVERY"
        title="Client portal preview."
        description="The read-only experience a client will receive. It is generated from the selected local project, with no sample data."
        meta={
          <>
            <span>{projects.length} local project{projects.length === 1 ? "" : "s"}</span>
            <span>{stage.label} stage</span>
            <span>{project.progress || 0}% complete</span>
          </>
        }
        actions={
          <>
            {projects.length > 1 && (
              <label className="select-field">
                <span className="visually-hidden">Choose project</span>
                <select
                  value={project.id}
                  onChange={(event) => setSelectedId(event.target.value)}
                  aria-label="Choose project"
                >
                  {projects.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </label>
            )}
            <Button to={`/projects/${project.id}`} variant="ghost" icon={ArrowUpRight}>
              Open project
            </Button>
          </>
        }
      />

      <div className="portal-preview-shell">
        <div className="portal-preview-bar">
          <span>
            <MonitorSmartphone size={13} aria-hidden="true" /> Client portal · browser
            preview
          </span>
          <span>
            <LocalBadge label="Design preview · local data" />
          </span>
        </div>

        <div className="portal-top">
          <div className="portal-brand">
            <span className="portal-brand-mark">NC</span>
            <div>
              <strong>NexCraft</strong>
              <span>Client studio</span>
            </div>
          </div>
          <div className="portal-user">
            <Avatar name={client?.company || client?.name || project.client || "Client"} size="sm" />
            <span>{client?.company || client?.name || project.client || "Client"}</span>
          </div>
        </div>

        <div className="portal-body">
          <div className="portal-hero">
            <div>
              <span>PROJECT PORTAL</span>
              <h2>
                {project.name} <em>{stage.label.toLowerCase()}</em>
              </h2>
              <p>
                {project.description ||
                  project.scope ||
                  "Your project workspace, kept simple and up to date."}
              </p>
            </div>
            <div className="portal-progress-card">
              <span>
                Overall progress <strong>{project.progress || 0}%</strong>
              </span>
              <div className="progress">
                <span
                  className="progress-fill"
                  style={{ width: `${Math.max(0, Math.min(100, project.progress || 0))}%` }}
                />
              </div>
              <span style={{ marginTop: 7 }}>
                Target date <strong>{dueSoon}</strong>
              </span>
            </div>
          </div>

          <div className="portal-grid">
            <div className="portal-card">
              <h3>Project timeline</h3>
              <ul className="portal-timeline">
                {milestones.map((milestone) => (
                  <li key={milestone.id} className={milestone.done ? "is-done" : ""}>
                    <span className="portal-dot" aria-hidden="true" />
                    <div>
                      <strong>{milestone.label}</strong>
                      <span>{milestone.meta}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="portal-card">
              <h3>Next steps</h3>
              {openTasks.length === 0 ? (
                <p>No open tasks are shared right now.</p>
              ) : (
                <ul className="portal-list">
                  {openTasks.map((task) => (
                    <li key={task.id}>
                      <span>{task.title}</span>
                      <span className="portal-dot" aria-hidden="true" style={{ marginTop: 0 }} />
                    </li>
                  ))}
                </ul>
              )}

              <h3 style={{ marginTop: 18 }}>Your team</h3>
              <ul className="portal-list">
                {owner && (
                  <li>
                    <span>{owner.name}</span>
                    <span>{owner.role} · lead</span>
                  </li>
                )}
                {projectTeam.map((member) => (
                  <li key={member.id}>
                    <span>{member.name}</span>
                    <span>{member.role}</span>
                  </li>
                ))}
                {!owner && projectTeam.length === 0 && (
                  <li>
                    <span>Team assignment</span>
                    <span>To be confirmed</span>
                  </li>
                )}
              </ul>
            </div>
          </div>

          <div className="portal-grid">
            <div className="portal-card">
              <h3>Latest updates</h3>
              {updates.length === 0 ? (
                <p>No project updates have been shared yet.</p>
              ) : (
                updates.map((item) => (
                  <div className="portal-update" key={item.id}>
                    <strong>{item.text}</strong>
                    <span>{formatDate(item.at)}</span>
                  </div>
                ))
              )}
            </div>

            <div className="portal-card">
              <h3>Files and deliverables</h3>
              {deliverables.length === 0 ? (
                <p>No files have been shared yet.</p>
              ) : (
                <ul className="portal-list">
                  {deliverables.map((file, index) => {
                    const label = typeof file === "string" ? file : file.title || file.name;
                    return (
                      <li key={file.id || `${label}-${index}`}>
                        <span>{label}</span>
                        <span>
                          <Download size={12} aria-hidden="true" />
                        </span>
                      </li>
                    );
                  })}
                </ul>
              )}

              <h3 style={{ marginTop: 18 }}>Approvals</h3>
              {approvals.length === 0 ? (
                <p>Nothing is waiting for your approval.</p>
              ) : (
                approvals.map((approval, index) => (
                  <div className="portal-approval" key={approval.id || index} style={{ marginBottom: 8 }}>
                    <span>{approval.title || approval.label || "Approval"}</span>
                    <span className="pill pill--emerald" style={{ padding: "3px 8px" }}>
                      <Check size={10} aria-hidden="true" />
                      {approval.status || "Requested"}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="local-banner" style={{ marginTop: 16 }}>
        <ShieldCheck size={16} aria-hidden="true" />
        <span>
          <strong>Design preview only.</strong> This portal is not yet available to
          clients. It reads the selected local project and never exposes internal notes,
          budget references or private admin data.
        </span>
      </div>

      <div style={{ marginTop: 16 }}>
        <Panel
          title="What the client sees"
          description="A deliberate, limited view of the project so nothing internal leaks."
        >
          <ul className="check-list">
            <li>Project status, progress and timeline</li>
            <li>Open next steps and the assigned team</li>
            <li>Shared updates, files and approvals</li>
            <li>No internal notes, budget references, leads or admin controls</li>
          </ul>
          <p className="subtle" style={{ margin: "12px 0 0" }}>
            A full portal needs authentication, per-client access and a backend read
            endpoint. This screen demonstrates the intended experience.
          </p>
        </Panel>
      </div>
    </>
  );
}
