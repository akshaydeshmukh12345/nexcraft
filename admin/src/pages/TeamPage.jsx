import { useMemo, useState } from "react";
import {
  Briefcase,
  FilterX,
  Mail,
  Pencil,
  Phone,
  Plus,
  Search,
  UserCheck,
  UsersRound,
} from "lucide-react";

import {
  Avatar,
  Button,
  Drawer,
  EmptyState,
  Field,
  LocalBadge,
  Modal,
  Notice,
  PageHeader,
  Progress,
  StatusPill,
} from "../components";
import { TEAM_ROLES } from "../constants";
import { percent } from "../format";
import { useWorkspace } from "../workspace";

const EMPTY_MEMBER = {
  name: "",
  role: "Designer",
  email: "",
  phone: "",
  status: "active",
  capacity: 3,
  skills: "",
  notes: "",
};

function MemberForm({ initial, submitLabel, onSubmit, onCancel }) {
  const [form, setForm] = useState(() => ({ ...EMPTY_MEMBER, ...(initial || {}) }));

  function update(event) {
    const { name, value } = event.target;
    setForm((current) => ({
      ...current,
      [name]: name === "capacity" ? Number(value) || 1 : value,
    }));
  }

  return (
    <form
      id="team-form"
      className="stack"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit({ ...form, name: form.name.trim() });
      }}
    >
      <div className="form-grid">
        <Field label="Name" required>
          <input name="name" value={form.name} onChange={update} required maxLength={120} />
        </Field>
        <Field label="Role">
          <select name="role" value={form.role} onChange={update}>
            {TEAM_ROLES.map((role) => <option key={role} value={role}>{role}</option>)}
          </select>
        </Field>
        <Field label="Email">
          <input name="email" type="email" value={form.email} onChange={update} />
        </Field>
        <Field label="Phone">
          <input name="phone" value={form.phone} onChange={update} maxLength={40} />
        </Field>
        <Field label="Availability">
          <select name="status" value={form.status} onChange={update}>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </Field>
        <Field label="Project capacity" hint="Used for the local workload bar.">
          <input name="capacity" type="number" min="1" max="20" value={form.capacity} onChange={update} />
        </Field>
        <Field label="Skills" className="field--full" hint="Comma separated, e.g. Webflow, brand identity, motion.">
          <input name="skills" value={form.skills} onChange={update} maxLength={300} />
        </Field>
        <Field label="Notes" className="field--full">
          <textarea name="notes" rows={3} value={form.notes} onChange={update} maxLength={2000} />
        </Field>
      </div>
      <div className="form-actions">
        <Button variant="ghost" type="button" onClick={onCancel}>Cancel</Button>
        <Button type="submit">{submitLabel}</Button>
      </div>
    </form>
  );
}

export default function TeamPage() {
  const { team, projects, addTeamMember, updateTeamMember } = useWorkspace();
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [notice, setNotice] = useState("");

  const roleOptions = useMemo(
    () => Array.from(new Set([...TEAM_ROLES, ...team.map((member) => member.role)])),
    [team],
  );

  const workloadFor = (member) =>
    projects.filter(
      (project) =>
        project.ownerId === member.id ||
        (project.teamIds || []).includes(member.id),
    );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return team.filter((member) => {
      if (role && member.role !== role) return false;
      if (!q) return true;
      return [member.name, member.role, member.email, member.skills]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [team, search, role]);

  const active = team.filter((member) => member.status !== "inactive");
  const assignedProjects = new Set(
    projects.flatMap((project) => [
      project.ownerId,
      ...(project.teamIds || []),
    ]),
  );
  const rolesCovered = new Set(team.map((member) => member.role)).size;

  function openCreate() {
    setEditing(null);
    setFormOpen(true);
  }

  function openEdit(member) {
    setEditing(member);
    setFormOpen(true);
  }

  function handleCreate(payload) {
    const member = addTeamMember(payload);
    setFormOpen(false);
    setNotice(`${member.name} added to the local team.`);
  }

  function handleUpdate(payload) {
    updateTeamMember(editing.id, payload);
    setFormOpen(false);
    setNotice(`${payload.name} updated.`);
  }

  function toggleStatus(member) {
    const next = member.status === "inactive" ? "active" : "inactive";
    updateTeamMember(member.id, { status: next });
    setNotice(`${member.name} marked ${next}.`);
  }

  const hasFilters = Boolean(search || role);

  return (
    <>
      <PageHeader
        eyebrow="TEAM"
        title="The people behind the work."
        description="A local team directory with roles, availability and workload derived from the projects you have created."
        meta={
          <>
            <span>{team.length} people</span>
            <span>{active.length} active</span>
            <span>{rolesCovered} roles covered</span>
          </>
        }
        actions={<Button icon={Plus} onClick={openCreate}>Add team member</Button>}
      />

      {notice && (
        <div style={{ marginBottom: 14 }}>
          <div className="notice notice--success">
            <div>{notice}</div>
            <button type="button" className="button button--plain button--sm" onClick={() => setNotice("")}>Dismiss</button>
          </div>
        </div>
      )}

      <div className="kpi-grid" style={{ marginBottom: 16 }}>
        <div className="kpi">
          <div className="kpi-top"><span className="kpi-label">Team size</span><span className="kpi-icon"><UsersRound size={15} /></span></div>
          <strong className="kpi-value">{team.length}</strong>
          <span className="kpi-hint">Local directory</span>
        </div>
        <div className="kpi kpi--emerald">
          <div className="kpi-top"><span className="kpi-label">Available</span><span className="kpi-icon"><UserCheck size={15} /></span></div>
          <strong className="kpi-value">{active.length}</strong>
          <span className="kpi-hint">Not marked inactive</span>
        </div>
        <div className="kpi kpi--sky">
          <div className="kpi-top"><span className="kpi-label">Assigned</span><span className="kpi-icon"><Briefcase size={15} /></span></div>
          <strong className="kpi-value">{Array.from(assignedProjects).filter(Boolean).length}</strong>
          <span className="kpi-hint">People on at least one project</span>
        </div>
        <div className="kpi kpi--violet">
          <div className="kpi-top"><span className="kpi-label">Roles</span><span className="kpi-icon"><UsersRound size={15} /></span></div>
          <strong className="kpi-value">{rolesCovered}</strong>
          <span className="kpi-hint">Distinct roles in the team</span>
        </div>
      </div>

      <div className="toolbar" style={{ marginBottom: 16 }}>
        <label className="search-field">
          <span className="visually-hidden">Search team</span>
          <Search size={15} aria-hidden="true" />
          <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search name, role, skill or email…" />
        </label>
        <label className="select-field">
          <span className="visually-hidden">Filter by role</span>
          <select value={role} onChange={(event) => setRole(event.target.value)} aria-label="Filter by role">
            <option value="">All roles</option>
            {roleOptions.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </label>
        {hasFilters && (
          <Button variant="ghost" size="sm" icon={FilterX} onClick={() => { setSearch(""); setRole(""); }}>Clear</Button>
        )}
        <span className="toolbar-meta">{filtered.length} shown · <LocalBadge /></span>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={UsersRound}
          title={hasFilters ? "No team members match this view" : "No team members yet"}
          description={
            hasFilters
              ? "Try another role or clear the search to see everyone."
              : "Add your first team member to assign project owners and build the workload view."
          }
          action={
            hasFilters ? (
              <Button variant="ghost" size="sm" onClick={() => { setSearch(""); setRole(""); }}>Clear filters</Button>
            ) : (
              <Button icon={Plus} onClick={openCreate}>Add team member</Button>
            )
          }
        />
      ) : (
        <div className="team-grid">
          {filtered.map((member) => {
            const memberProjects = workloadFor(member);
            const capacity = Number(member.capacity) || 1;
            const load = percent(memberProjects.length, capacity);
            return (
              <article className="team-card" key={member.id}>
                <div className="team-card-head">
                  <Avatar name={member.name} tone="forest" />
                  <div>
                    <h3>{member.name}</h3>
                    <p>{member.role}{member.status === "inactive" ? " · inactive" : ""}</p>
                  </div>
                  <StatusPill status={member.status === "inactive" ? "slate" : "emerald"} label={member.status === "inactive" ? "Inactive" : "Active"} />
                </div>

                <div className="client-contact">
                  {member.email && <span><Mail size={12} style={{ display: "inline", marginRight: 5 }} />{member.email}</span>}
                  {member.phone && <span><Phone size={12} style={{ display: "inline", marginRight: 5 }} />{member.phone}</span>}
                  {member.skills && <span className="tag-list" style={{ marginTop: 4 }}>{member.skills.split(",").map((skill) => <span className="tag" key={skill}>{skill.trim()}</span>)}</span>}
                </div>

                <div className="team-workload">
                  <div className="workload-head">
                    <span>{memberProjects.length} of {capacity} project slots</span>
                    <span>{load}%</span>
                  </div>
                  <Progress value={load} tone={load > 100 ? "danger" : load > 75 ? "gold" : "emerald"} />
                </div>

                <div className="project-card-foot">
                  <button type="button" className="button button--plain button--sm" onClick={() => openEdit(member)}>
                    <Pencil size={12} style={{ display: "inline", marginRight: 4 }} /> Edit
                  </button>
                  <button type="button" className="button button--plain button--sm" onClick={() => toggleStatus(member)}>
                    {member.status === "inactive" ? "Mark active" : "Mark inactive"}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {team.length > 0 && (
        <div style={{ marginTop: 16 }}>
          <section className="panel">
            <header className="panel-head">
              <div>
                <h2>Workload view</h2>
                <p>Derived only from the local projects you have assigned. No utilisation is invented.</p>
              </div>
              <LocalBadge />
            </header>
            <div className="panel-body">
              <ul className="workload-list">
                {team.map((member) => {
                  const count = workloadFor(member).length;
                  const capacity = Number(member.capacity) || 1;
                  const load = percent(count, capacity);
                  return (
                    <li className="health-row" key={member.id}>
                      <div className="health-head">
                        <span style={{ color: "var(--ink-2)", fontWeight: 600 }}>{member.name} · {member.role}</span>
                        <span>{count}/{capacity} slots · {load}%</span>
                      </div>
                      <div className="health-track" aria-hidden="true">
                        <span className={`health-fill${load > 100 ? "" : " health-fill--emerald"}`} style={{ width: `${Math.min(load, 100)}%` }} />
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>
        </div>
      )}

      <div className="local-banner" style={{ marginTop: 16 }}>
        <UsersRound size={16} aria-hidden="true" />
        <span>
          <strong>Local workspace.</strong> Team records, roles and workload live in this
          browser. Real admin accounts remain managed through the existing auth system.
        </span>
      </div>

      <Drawer
        open={formOpen}
        onClose={() => setFormOpen(false)}
        title={editing ? "Edit team member" : "Add a team member"}
        subtitle={editing ? editing.name : "A local directory record for project ownership."}
        footer={
          <>
            <Button variant="ghost" onClick={() => setFormOpen(false)}>Cancel</Button>
            <Button type="submit" form="team-form">{editing ? "Save changes" : "Add member"}</Button>
          </>
        }
      >
        <MemberForm key={editing?.id || "new"} initial={editing} submitLabel={editing ? "Save changes" : "Add member"} onSubmit={editing ? handleUpdate : handleCreate} onCancel={() => setFormOpen(false)} />
      </Drawer>

      <Modal
        open={Boolean(editing) && false}
        onClose={() => setEditing(null)}
        title="Member"
        footer={null}
      >
        <p />
      </Modal>
    </>
  );
}
