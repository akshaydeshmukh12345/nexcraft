import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  FilterX,
  FolderKanban,
  LayoutGrid,
  List,
  Plus,
  Search,
  Users,
} from "lucide-react";

import {
  Avatar,
  Button,
  Drawer,
  EmptyState,
  Field,
  LocalBadge,
  PageHeader,
  Progress,
  Segmented,
  StatusPill,
} from "../components";
import { PROJECT_STAGES, findStage, todayISO } from "../constants";
import { formatDate, percent } from "../format";
import { useWorkspace } from "../workspace";

const EMPTY_PROJECT = {
  name: "",
  client: "",
  clientId: "",
  service: "",
  stage: "discovery",
  budget: "",
  startDate: todayISO(),
  dueDate: "",
  description: "",
  scope: "",
  ownerId: "",
  teamIds: [],
  progress: 0,
};

function ProjectForm({ initial, clients, team, submitLabel, onSubmit, onCancel, pending }) {
  const [form, setForm] = useState(() => ({ ...EMPTY_PROJECT, ...(initial || {}) }));

  function update(event) {
    const { name, value, type, options } = event.target;
    if (type === "select-multiple") {
      setForm((current) => ({
        ...current,
        [name]: Array.from(options)
          .filter((option) => option.selected)
          .map((option) => option.value),
      }));
      return;
    }
    setForm((current) => ({
      ...current,
      [name]: name === "progress" ? Number(value) || 0 : value,
    }));
  }

  function updateClient(event) {
    const clientId = event.target.value;
    const client = clients.find((item) => item.id === clientId);
    setForm((current) => ({
      ...current,
      clientId,
      client: client ? client.name : current.client,
    }));
  }

  function submit(event) {
    event.preventDefault();
    onSubmit({
      ...form,
      name: form.name.trim(),
      client: form.client.trim(),
    });
  }

  return (
    <form id="project-form" onSubmit={submit} className="stack">
      <div className="form-section">
        <div className="form-section-head">
          <h3>Project identity</h3>
          <p>Local workspace record</p>
        </div>
        <div className="form-grid">
          <Field label="Project name" required className="field--full">
            <input name="name" value={form.name} onChange={update} required maxLength={160} placeholder="e.g. Northwind website rebuild" />
          </Field>
          <Field label="Client name">
            <input name="client" value={form.client} onChange={update} maxLength={150} placeholder="Who is this for?" />
          </Field>
          <Field label="Link to a client">
            <select value={form.clientId} onChange={updateClient}>
              <option value="">No linked client</option>
              {clients.map((client) => (
                <option key={client.id} value={client.id}>
                  {client.name}{client.company ? ` · ${client.company}` : ""}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Primary service">
            <input name="service" value={form.service} onChange={update} maxLength={120} placeholder="Web development, brand, video…" />
          </Field>
          <Field label="Stage">
            <select name="stage" value={form.stage} onChange={update}>
              {PROJECT_STAGES.map((stage) => (
                <option key={stage.id} value={stage.id}>
                  {stage.label}
                </option>
              ))}
            </select>
          </Field>
        </div>
      </div>

      <div className="form-section">
        <div className="form-section-head">
          <h3>Commercials and dates</h3>
          <p>Kept alongside the project record</p>
        </div>
        <div className="form-grid">
          <Field label="Budget reference">
            <input name="budget" value={form.budget} onChange={update} maxLength={100} placeholder="₹0 or scope note" />
          </Field>
          <Field label="Owner">
            <select name="ownerId" value={form.ownerId} onChange={update}>
              <option value="">Unassigned</option>
              {team.map((member) => (
                <option key={member.id} value={member.id}>
                  {member.name} · {member.role}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Start date">
            <input name="startDate" type="date" value={form.startDate} onChange={update} />
          </Field>
          <Field label="Due date">
            <input name="dueDate" type="date" value={form.dueDate} onChange={update} />
          </Field>
          <Field label="Progress" hint={`${form.progress}% complete`} className="field--full">
            <input name="progress" type="range" min="0" max="100" step="5" value={form.progress} onChange={update} style={{ padding: 0 }} />
          </Field>
        </div>
      </div>

      <div className="form-section">
        <div className="form-section-head">
          <h3>Brief</h3>
          <p>Description, scope and team</p>
        </div>
        <div className="form-grid">
          <Field label="Description" className="field--full">
            <textarea name="description" rows={4} value={form.description} onChange={update} maxLength={4000} placeholder="What is being delivered and why?" />
          </Field>
          <Field label="Scope notes" className="field--full">
            <textarea name="scope" rows={3} value={form.scope} onChange={update} maxLength={4000} placeholder="Pages, deliverables, exclusions…" />
          </Field>
          <Field label="Team" className="field--full" hint="Stored locally; no assignments are sent to the API.">
            <select name="teamIds" multiple value={form.teamIds} onChange={update} style={{ minHeight: 92 }}>
              {team.length === 0 && <option disabled value="">No team members yet</option>}
              {team.map((member) => (
                <option key={member.id} value={member.id}>
                  {member.name} · {member.role}
                </option>
              ))}
            </select>
          </Field>
        </div>
      </div>

      <div className="form-actions">
        <Button variant="ghost" onClick={onCancel} type="button">
          Cancel
        </Button>
        <Button type="submit" disabled={pending}>
          {pending ? "Saving…" : submitLabel}
        </Button>
      </div>
    </form>
  );
}

function ProjectCard({ project, team }) {
  const stage = findStage(PROJECT_STAGES, project.stage);
  const owner = team.find((member) => member.id === project.ownerId);
  const projectTeam = (project.teamIds || [])
    .map((memberId) => team.find((member) => member.id === memberId))
    .filter(Boolean);
  const overdue = project.dueDate && project.dueDate < todayISO() && !["launch", "support"].includes(project.stage);

  return (
    <Link to={`/projects/${project.id}`} className="project-card">
      <div className="project-card-head">
        <div>
          <h3>{project.name}</h3>
          <p>{project.client || "No client linked"}{project.service ? ` · ${project.service}` : ""}</p>
        </div>
        <StatusPill status={stage.tone} label={stage.label} />
      </div>

      <div className="progress-value">
        <span>Delivery progress</span>
        <strong>{project.progress || 0}%</strong>
      </div>
      <Progress value={project.progress} tone={stage.tone === "emerald" ? "emerald" : "gold"} />

      <div className="project-card-foot">
        <span style={overdue ? { color: "var(--danger)" } : undefined}>
          {project.dueDate ? `Due ${formatDate(project.dueDate)}` : "No due date"}
          {overdue ? " · overdue" : ""}
        </span>
        <span className="team-chips">
          {owner && (
            <span className="team-chip">
              <Avatar name={owner.name} size="sm" /> {owner.name.split(" ")[0]}
            </span>
          )}
          {projectTeam.slice(0, 2).map((member) => (
            <span className="team-chip" key={member.id}>
              <Avatar name={member.name} size="sm" /> {member.name.split(" ")[0]}
            </span>
          ))}
          {projectTeam.length > 2 && <span className="team-chip">+{projectTeam.length - 2}</span>}
        </span>
      </div>
    </Link>
  );
}

export default function ProjectsPage() {
  const { projects, clients, team, addProject, updateProject } = useWorkspace();
  const [search, setSearch] = useState("");
  const [stageFilter, setStageFilter] = useState("");
  const [sort, setSort] = useState("newest");
  const [view, setView] = useState("grid");
  const [formOpen, setFormOpen] = useState(
    () => new URLSearchParams(window.location.search).get("new") === "1",
  );
  const [editing, setEditing] = useState(null);
  const [notice, setNotice] = useState("");

  const counts = useMemo(() => {
    const map = { all: projects.length };
    PROJECT_STAGES.forEach((stage) => {
      map[stage.id] = projects.filter((project) => project.stage === stage.id).length;
    });
    return map;
  }, [projects]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const rows = projects.filter((project) => {
      if (stageFilter && project.stage !== stageFilter) return false;
      if (!q) return true;
      return [project.name, project.client, project.service, project.description]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(q);
    });

    return rows.sort((a, b) => {
      if (sort === "due") {
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return a.dueDate.localeCompare(b.dueDate);
      }
      if (sort === "progress") return (b.progress || 0) - (a.progress || 0);
      if (sort === "name") return a.name.localeCompare(b.name);
      return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
    });
  }, [projects, search, stageFilter, sort]);

  const activeCount = projects.filter((project) => project.stage !== "support").length;
  const overdueCount = projects.filter(
    (project) => project.dueDate && project.dueDate < todayISO() && !["launch", "support"].includes(project.stage),
  ).length;
  const completeCount = projects.filter((project) => (project.progress || 0) >= 100).length;
  const unassigned = projects.filter((project) => !project.ownerId && project.stage !== "support").length;

  function openCreate() {
    setEditing(null);
    setFormOpen(true);
  }

  function openEdit(project) {
    setEditing(project);
    setFormOpen(true);
  }

  function handleCreate(payload) {
    const project = addProject({
      ...payload,
      milestones: PROJECT_STAGES.map((stage, index) => ({
        id: `${stage.id}-${Date.now()}-${index}`,
        label: stage.label,
        done: index === 0,
        due: "",
        order: index,
      })),
    });
    setFormOpen(false);
    setNotice(`“${project.name}” created in the local workspace.`);
  }

  function handleUpdate(payload) {
    updateProject(editing.id, payload, "Project details updated");
    setFormOpen(false);
    setNotice(`“${payload.name}” updated.`);
  }

  const hasFilters = Boolean(search || stageFilter);

  return (
    <>
      <PageHeader
        eyebrow="DELIVERY"
        title="Projects that move the work forward."
        description="A local delivery workspace for every engagement: stage, progress, milestones, tasks and team."
        meta={
          <>
            <span>{projects.length} projects</span>
            <span>{activeCount} active</span>
            <span>{overdueCount} overdue</span>
          </>
        }
        actions={
          <>
            <Link to="/enquiries" className="button button--ghost">
              Convert an enquiry
            </Link>
            <Button icon={Plus} onClick={openCreate}>
              New project
            </Button>
          </>
        }
      />

      {notice && (
        <div style={{ marginBottom: 14 }}>
          <div className="notice notice--success">
            <div>{notice}</div>
            <button type="button" className="button button--plain button--sm" onClick={() => setNotice("")}>
              Dismiss
            </button>
          </div>
        </div>
      )}

      <div className="kpi-grid" style={{ marginBottom: 16 }}>
        <div className="kpi">
          <div className="kpi-top"><span className="kpi-label">Active work</span><span className="kpi-icon"><FolderKanban size={15} /></span></div>
          <strong className="kpi-value">{activeCount}</strong>
          <span className="kpi-hint">Not yet in support</span>
        </div>
        <div className="kpi kpi--danger">
          <div className="kpi-top"><span className="kpi-label">Overdue</span><span className="kpi-icon"><CalendarDays size={15} /></span></div>
          <strong className="kpi-value">{overdueCount}</strong>
          <span className="kpi-hint">Due date has passed</span>
        </div>
        <div className="kpi kpi--amber">
          <div className="kpi-top"><span className="kpi-label">Unassigned</span><span className="kpi-icon"><Users size={15} /></span></div>
          <strong className="kpi-value">{unassigned}</strong>
          <span className="kpi-hint">No owner on the project</span>
        </div>
        <div className="kpi kpi--emerald">
          <div className="kpi-top"><span className="kpi-label">At 100%</span><span className="kpi-icon"><CheckCircle2 size={15} /></span></div>
          <strong className="kpi-value">{completeCount}</strong>
          <span className="kpi-hint">Progress marked complete</span>
        </div>
      </div>

      <div className="filter-chips" style={{ marginBottom: 12 }}>
        <button type="button" className={stageFilter === "" ? "chip is-active" : "chip"} onClick={() => setStageFilter("")}>
          All stages <span className="chip-count">{counts.all}</span>
        </button>
        {PROJECT_STAGES.map((stage) => (
          <button
            key={stage.id}
            type="button"
            className={stageFilter === stage.id ? "chip is-active" : "chip"}
            onClick={() => setStageFilter(stage.id)}
          >
            {stage.label} <span className="chip-count">{counts[stage.id] || 0}</span>
          </button>
        ))}
      </div>

      <div className="toolbar" style={{ marginBottom: 16 }}>
        <label className="search-field">
          <span className="visually-hidden">Search projects</span>
          <Search size={15} aria-hidden="true" />
          <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search project, client or service…" />
        </label>
        <label className="select-field">
          <span className="visually-hidden">Sort projects</span>
          <select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort projects">
            <option value="newest">Newest first</option>
            <option value="due">Due date</option>
            <option value="progress">Progress</option>
            <option value="name">Project name</option>
          </select>
        </label>
        {hasFilters && (
          <Button variant="ghost" size="sm" icon={FilterX} onClick={() => { setSearch(""); setStageFilter(""); }}>
            Clear
          </Button>
        )}
        <Segmented
          label="View"
          value={view}
          onChange={setView}
          options={[
            { id: "grid", label: "Grid" },
            { id: "list", label: "List" },
          ]}
        />
        <span className="toolbar-meta">{filtered.length} shown · <LocalBadge /></span>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={FolderKanban}
          title={hasFilters ? "No projects match this view" : "No delivery projects yet"}
          description={
            hasFilters
              ? "Try another stage, or clear the search to see every local project."
              : "Create the first project here, or convert a won enquiry to spin up a client and project together."
          }
          action={
            hasFilters ? (
              <Button variant="ghost" size="sm" onClick={() => { setSearch(""); setStageFilter(""); }}>
                Clear filters
              </Button>
            ) : (
              <div className="row wrap" style={{ justifyContent: "center" }}>
                <Button icon={Plus} onClick={openCreate}>New project</Button>
                <Button to="/enquiries?status=won" variant="ghost">Open won enquiries</Button>
              </div>
            )
          }
        />
      ) : view === "grid" ? (
        <div className="project-grid">
          {filtered.map((project) => (
            <div key={project.id}>
              <ProjectCard project={project} team={team} />
              <div className="row" style={{ justifyContent: "flex-end", marginTop: 6 }}>
                <button type="button" className="button button--plain button--sm" onClick={() => openEdit(project)}>
                  Edit details
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Project</th>
                <th>Client</th>
                <th>Stage</th>
                <th>Progress</th>
                <th>Due</th>
                <th aria-label="Actions" />
              </tr>
            </thead>
            <tbody>
              {filtered.map((project) => {
                const stage = findStage(PROJECT_STAGES, project.stage);
                const owner = team.find((member) => member.id === project.ownerId);
                return (
                  <tr key={project.id}>
                    <td>
                      <Link to={`/projects/${project.id}`} className="table-link">
                        <span className="cell-title">{project.name}</span>
                        <span className="cell-sub">{project.service || "Delivery project"}</span>
                      </Link>
                    </td>
                    <td>{project.client || <span className="muted">—</span>}</td>
                    <td><StatusPill status={stage.tone} label={stage.label} /></td>
                    <td className="progress-cell">
                      <div className="progress-value"><span>{project.progress || 0}%</span><span>{owner ? owner.name.split(" ")[0] : "Unassigned"}</span></div>
                      <Progress value={project.progress} />
                    </td>
                    <td>{project.dueDate ? formatDate(project.dueDate) : "—"}</td>
                    <td className="cell-actions">
                      <Button variant="ghost" size="sm" onClick={() => openEdit(project)}>Edit</Button>
                      <Link to={`/projects/${project.id}`} className="button button--ghost button--sm">
                        Open <ArrowUpRight size={13} />
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <div className="local-banner" style={{ marginTop: 16 }}>
        <FolderKanban size={16} aria-hidden="true" />
        <span>
          <strong>Local workspace.</strong> Projects, milestones and tasks are stored in
          this browser only. No Mongo record is created until delivery endpoints exist.
          {projects.length > 0 && ` ${completeCount} of ${projects.length} projects are at 100%.`}
        </span>
      </div>

      <Drawer
        open={formOpen}
        onClose={() => setFormOpen(false)}
        title={editing ? "Edit project" : "Create a project"}
        subtitle={editing ? editing.name : "A local delivery record, ready for milestones and tasks."}
        footer={
          <>
            <Button variant="ghost" onClick={() => setFormOpen(false)}>Cancel</Button>
            <Button type="submit" form="project-form">{editing ? "Save changes" : "Create project"}</Button>
          </>
        }
      >
        <ProjectForm
          key={editing?.id || "new"}
          initial={editing}
          clients={clients}
          team={team}
          submitLabel={editing ? "Save changes" : "Create project"}
          onSubmit={editing ? handleUpdate : handleCreate}
          onCancel={() => setFormOpen(false)}
        />
      </Drawer>
    </>
  );
}
