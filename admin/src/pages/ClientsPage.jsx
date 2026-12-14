import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Building2,
  FilterX,
  FolderKanban,
  Mail,
  Phone,
  Plus,
  Search,
  UserRound,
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
  StatusPill,
} from "../components";
import { CLIENT_STATUSES, findStage, todayISO } from "../constants";
import { formatDate } from "../format";
import { useWorkspace } from "../workspace";

const EMPTY_CLIENT = {
  name: "",
  company: "",
  email: "",
  phone: "",
  website: "",
  industry: "",
  location: "",
  status: "prospect",
  ownerId: "",
  notes: "",
  since: todayISO(),
};

function ClientForm({ initial, team, submitLabel, onSubmit, onCancel }) {
  const [form, setForm] = useState(() => ({ ...EMPTY_CLIENT, ...(initial || {}) }));

  function update(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  return (
    <form
      id="client-form"
      className="stack"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit({ ...form, name: form.name.trim() });
      }}
    >
      <div className="form-section">
        <div className="form-section-head">
          <h3>Client identity</h3>
          <p>Local directory record</p>
        </div>
        <div className="form-grid">
          <Field label="Name" required>
            <input name="name" value={form.name} onChange={update} required maxLength={150} placeholder="Primary contact" />
          </Field>
          <Field label="Company">
            <input name="company" value={form.company} onChange={update} maxLength={150} />
          </Field>
          <Field label="Email">
            <input name="email" type="email" value={form.email} onChange={update} />
          </Field>
          <Field label="Phone">
            <input name="phone" value={form.phone} onChange={update} maxLength={40} />
          </Field>
          <Field label="Website">
            <input name="website" value={form.website} onChange={update} maxLength={300} placeholder="https://" />
          </Field>
          <Field label="Industry">
            <input name="industry" value={form.industry} onChange={update} maxLength={100} />
          </Field>
          <Field label="Location">
            <input name="location" value={form.location} onChange={update} maxLength={120} />
          </Field>
          <Field label="Relationship status">
            <select name="status" value={form.status} onChange={update}>
              {CLIENT_STATUSES.map((status) => (
                <option key={status.id} value={status.id}>{status.label}</option>
              ))}
            </select>
          </Field>
          <Field label="Relationship owner">
            <select name="ownerId" value={form.ownerId} onChange={update}>
              <option value="">Unassigned</option>
              {team.map((member) => (
                <option key={member.id} value={member.id}>{member.name}</option>
              ))}
            </select>
          </Field>
          <Field label="Client since">
            <input name="since" type="date" value={form.since} onChange={update} />
          </Field>
          <Field label="Internal notes" className="field--full">
            <textarea name="notes" rows={4} value={form.notes} onChange={update} maxLength={2000} placeholder="Relationship context, preferences, history…" />
          </Field>
        </div>
      </div>

      <div className="form-actions">
        <Button variant="ghost" type="button" onClick={onCancel}>Cancel</Button>
        <Button type="submit">{submitLabel}</Button>
      </div>
    </form>
  );
}

function ClientCard({ client, projects, team }) {
  const status = findStage(CLIENT_STATUSES, client.status);
  const owner = team.find((member) => member.id === client.ownerId);
  const clientProjects = projects.filter((project) => project.clientId === client.id);
  const activeProjects = clientProjects.filter((project) => project.stage !== "support");

  return (
    <Link to={`/clients/${client.id}`} className="client-card">
      <div className="client-card-head">
        <Avatar name={client.company || client.name} tone="forest" />
        <div>
          <h3>{client.company || client.name}</h3>
          <p>{client.company ? client.name : client.industry || "Client record"}</p>
        </div>
        <StatusPill status={status.tone} label={status.label} />
      </div>

      <div className="client-contact">
        {client.email && (
          <span><Mail size={12} aria-hidden="true" style={{ display: "inline", marginRight: 5 }} />{client.email}</span>
        )}
        {client.phone && (
          <span><Phone size={12} aria-hidden="true" style={{ display: "inline", marginRight: 5 }} />{client.phone}</span>
        )}
        {!client.email && !client.phone && <span>No contact details yet</span>}
      </div>

      <div className="client-stats">
        <div className="client-stat">
          <strong>{clientProjects.length}</strong>
          <span>Projects</span>
        </div>
        <div className="client-stat">
          <strong>{activeProjects.length}</strong>
          <span>Active</span>
        </div>
        <div className="client-stat">
          <strong>{owner ? owner.name.split(" ")[0] : "—"}</strong>
          <span>Owner</span>
        </div>
      </div>

      <div className="project-card-foot">
        <span>{client.since ? `Client since ${formatDate(client.since)}` : `Added ${formatDate(client.createdAt)}`}</span>
        <span className="text-link">Open <ArrowUpRight size={12} aria-hidden="true" /></span>
      </div>
    </Link>
  );
}

export default function ClientsPage() {
  const { clients, projects, team, addClient } = useWorkspace();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [sort, setSort] = useState("newest");
  const [formOpen, setFormOpen] = useState(
    () => new URLSearchParams(window.location.search).get("new") === "1",
  );
  const [notice, setNotice] = useState("");

  const counts = useMemo(() => {
    const map = { all: clients.length };
    CLIENT_STATUSES.forEach((item) => {
      map[item.id] = clients.filter((client) => client.status === item.id).length;
    });
    return map;
  }, [clients]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const rows = clients.filter((client) => {
      if (status && client.status !== status) return false;
      if (!q) return true;
      return [client.name, client.company, client.email, client.industry, client.location]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(q);
    });

    return rows.sort((a, b) => {
      if (sort === "name") return (a.company || a.name).localeCompare(b.company || b.name);
      if (sort === "projects") {
        const countA = projects.filter((project) => project.clientId === a.id).length;
        const countB = projects.filter((project) => project.clientId === b.id).length;
        return countB - countA;
      }
      return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
    });
  }, [clients, projects, search, status, sort]);

  const withProjects = clients.filter((client) =>
    projects.some((project) => project.clientId === client.id),
  ).length;

  function handleCreate(payload) {
    const client = addClient(payload);
    setFormOpen(false);
    setNotice(`“${client.company || client.name}” added to the local client directory.`);
  }

  const hasFilters = Boolean(search || status);

  return (
    <>
      <PageHeader
        eyebrow="RELATIONSHIPS"
        title="Clients, remembered properly."
        description="A local directory for contacts, relationship status, communication history and every project you deliver for them."
        meta={
          <>
            <span>{clients.length} clients</span>
            <span>{counts.active || 0} active</span>
            <span>{withProjects} with delivery work</span>
          </>
        }
        actions={<Button icon={Plus} onClick={() => setFormOpen(true)}>New client</Button>}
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
          <div className="kpi-top"><span className="kpi-label">All clients</span><span className="kpi-icon"><Users size={15} /></span></div>
          <strong className="kpi-value">{clients.length}</strong>
          <span className="kpi-hint">Local directory records</span>
        </div>
        <div className="kpi kpi--emerald">
          <div className="kpi-top"><span className="kpi-label">Active</span><span className="kpi-icon"><UserRound size={15} /></span></div>
          <strong className="kpi-value">{counts.active || 0}</strong>
          <span className="kpi-hint">Current relationships</span>
        </div>
        <div className="kpi kpi--amber">
          <div className="kpi-top"><span className="kpi-label">Prospects</span><span className="kpi-icon"><Building2 size={15} /></span></div>
          <strong className="kpi-value">{counts.prospect || 0}</strong>
          <span className="kpi-hint">Potential clients</span>
        </div>
        <div className="kpi kpi--sky">
          <div className="kpi-top"><span className="kpi-label">With projects</span><span className="kpi-icon"><FolderKanban size={15} /></span></div>
          <strong className="kpi-value">{withProjects}</strong>
          <span className="kpi-hint">Linked delivery work</span>
        </div>
      </div>

      <div className="filter-chips" style={{ marginBottom: 12 }}>
        <button type="button" className={status === "" ? "chip is-active" : "chip"} onClick={() => setStatus("")}>
          All <span className="chip-count">{counts.all}</span>
        </button>
        {CLIENT_STATUSES.map((item) => (
          <button key={item.id} type="button" className={status === item.id ? "chip is-active" : "chip"} onClick={() => setStatus(item.id)}>
            {item.label} <span className="chip-count">{counts[item.id] || 0}</span>
          </button>
        ))}
      </div>

      <div className="toolbar" style={{ marginBottom: 16 }}>
        <label className="search-field">
          <span className="visually-hidden">Search clients</span>
          <Search size={15} aria-hidden="true" />
          <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search name, company, email or industry…" />
        </label>
        <label className="select-field">
          <span className="visually-hidden">Sort clients</span>
          <select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort clients">
            <option value="newest">Newest first</option>
            <option value="name">Company name</option>
            <option value="projects">Most projects</option>
          </select>
        </label>
        {hasFilters && (
          <Button variant="ghost" size="sm" icon={FilterX} onClick={() => { setSearch(""); setStatus(""); }}>Clear</Button>
        )}
        <span className="toolbar-meta">{filtered.length} shown · <LocalBadge /></span>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={Users}
          title={hasFilters ? "No clients match this view" : "No clients yet"}
          description={
            hasFilters
              ? "Try another status or clear the search to see the full directory."
              : "Add the first client here, or convert an enquiry to create one automatically."
          }
          action={
            hasFilters ? (
              <Button variant="ghost" size="sm" onClick={() => { setSearch(""); setStatus(""); }}>Clear filters</Button>
            ) : (
              <div className="row wrap" style={{ justifyContent: "center" }}>
                <Button icon={Plus} onClick={() => setFormOpen(true)}>New client</Button>
                <Button to="/enquiries" variant="ghost">Open enquiries</Button>
              </div>
            )
          }
        />
      ) : (
        <div className="client-grid">
          {filtered.map((client) => (
            <ClientCard key={client.id} client={client} projects={projects} team={team} />
          ))}
        </div>
      )}

      <div className="local-banner" style={{ marginTop: 16 }}>
        <Users size={16} aria-hidden="true" />
        <span>
          <strong>Local workspace.</strong> Client records and communication history are
          stored in this browser only. The public contact and enquiry APIs remain the
          source for real inbound messages.
        </span>
      </div>

      <Drawer
        open={formOpen}
        onClose={() => setFormOpen(false)}
        title="Add a client"
        subtitle="Create a local relationship record."
        footer={
          <>
            <Button variant="ghost" onClick={() => setFormOpen(false)}>Cancel</Button>
            <Button type="submit" form="client-form">Add client</Button>
          </>
        }
      >
        <ClientForm initial={null} team={team} submitLabel="Add client" onSubmit={handleCreate} onCancel={() => setFormOpen(false)} />
      </Drawer>
    </>
  );
}
