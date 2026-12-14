import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  BadgeCheck,
  Download,
  Eye,
  FilterX,
  Image as ImageIcon,
  Pencil,
  Plus,
  Search,
} from "lucide-react";

import { adminApi } from "../api";
import useAdminData from "../hooks/useAdminData";
import useAdminMutation from "../hooks/useAdminMutation";
import useDebouncedValue from "../hooks/useDebouncedValue";
import {
  AdminPagination,
  AdminState,
  Button,
  Drawer,
  EmptyState,
  Field,
  Kpi,
  Modal,
  Notice,
  PageHeader,
  Panel,
  StatusPill,
} from "../components";
import { initials } from "../constants";
import { formatDate } from "../format";
import { getAdminUser } from "../auth";
import { ADMIN_PERMISSION, hasPermission } from "../permissions";

const PAGE_SIZE = 10;

const EMPTY_FORM = {
  title: "",
  slug: "",
  category: "",
  client: "",
  order: 0,
  tagline: "",
  description: "",
  targetAudience: "",
  timeline: "",
  budget: "",
  caseStudy: "",
  heroImage: "",
  technologies: "",
  goals: "",
};

const STATE_CHIPS = [
  { id: "", label: "All projects" },
  { id: "published", label: "Published" },
  { id: "draft", label: "Drafts" },
];

function splitList(value) {
  return String(value || "")
    .split(/[\n,]/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function joinList(value) {
  return Array.isArray(value) ? value.join(", ") : value || "";
}

function seedForm(initial) {
  const form = { ...EMPTY_FORM };
  if (!initial) return form;

  Object.keys(EMPTY_FORM).forEach((key) => {
    if (key === "technologies" || key === "goals") {
      form[key] = joinList(initial[key]);
    } else if (initial[key] !== undefined && initial[key] !== null) {
      form[key] = initial[key];
    }
  });
  return form;
}

function PortfolioForm({ initial, submitLabel, pending, onSubmit, onCancel }) {
  const [form, setForm] = useState(() => seedForm(initial));

  function update(event) {
    const { name, value } = event.target;
    setForm((current) => ({
      ...current,
      [name]: name === "order" ? Number(value) || 0 : value,
    }));
  }

  function submit(event) {
    event.preventDefault();
    const payload = {
      title: form.title.trim(),
      category: form.category.trim(),
      client: form.client.trim(),
      order: Number(form.order) || 0,
      tagline: form.tagline.trim(),
      description: form.description.trim(),
      targetAudience: form.targetAudience.trim(),
      timeline: form.timeline.trim(),
      budget: form.budget.trim(),
      caseStudy: form.caseStudy.trim(),
      heroImage: form.heroImage.trim(),
      technologies: splitList(form.technologies),
      goals: splitList(form.goals),
    };

    if (form.slug.trim()) payload.slug = form.slug.trim();
    onSubmit(payload);
  }

  return (
    <form id="portfolio-form" className="stack" onSubmit={submit}>
      <div className="form-section">
        <div className="form-section-head">
          <h3>Project identity</h3>
          <p>Shown on the public portfolio</p>
        </div>
        <div className="form-grid">
          <Field label="Title" required className="field--full">
            <input name="title" value={form.title} onChange={update} required maxLength={200} />
          </Field>
          <Field label="Slug" hint="Leave blank to derive it from the title.">
            <input name="slug" value={form.slug} onChange={update} maxLength={200} placeholder="auto-from-title" />
          </Field>
          <Field label="Display order">
            <input name="order" type="number" min="0" value={form.order} onChange={update} />
          </Field>
          <Field label="Category">
            <input name="category" value={form.category} onChange={update} maxLength={100} />
          </Field>
          <Field label="Client">
            <input name="client" value={form.client} onChange={update} maxLength={200} />
          </Field>
          <Field label="Tagline" className="field--full">
            <input name="tagline" value={form.tagline} onChange={update} maxLength={300} />
          </Field>
        </div>
      </div>

      <div className="form-section">
        <div className="form-section-head">
          <h3>The story</h3>
          <p>Description, audience and commercial context</p>
        </div>
        <div className="form-grid">
          <Field label="Description" className="field--full">
            <textarea name="description" rows={4} value={form.description} onChange={update} maxLength={5000} />
          </Field>
          <Field label="Target audience" className="field--full">
            <input name="targetAudience" value={form.targetAudience} onChange={update} maxLength={300} />
          </Field>
          <Field label="Timeline">
            <input name="timeline" value={form.timeline} onChange={update} maxLength={100} placeholder="e.g. 6 weeks" />
          </Field>
          <Field label="Budget band">
            <input name="budget" value={form.budget} onChange={update} maxLength={100} placeholder="Text reference only" />
          </Field>
          <Field label="Case study" className="field--full" hint="Long-form story for the project page.">
            <textarea name="caseStudy" rows={6} value={form.caseStudy} onChange={update} maxLength={20000} />
          </Field>
        </div>
      </div>

      <div className="form-section">
        <div className="form-section-head">
          <h3>Media and tags</h3>
          <p>Optional visual and technical detail</p>
        </div>
        <div className="form-grid">
          <Field label="Hero image URL" className="field--full">
            <input name="heroImage" value={form.heroImage} onChange={update} maxLength={500} placeholder="https://" />
          </Field>
          <Field label="Technologies" className="field--full" hint="Comma separated.">
            <input name="technologies" value={form.technologies} onChange={update} maxLength={1200} />
          </Field>
          <Field label="Goals" className="field--full" hint="Comma or newline separated.">
            <textarea name="goals" rows={3} value={form.goals} onChange={update} maxLength={2000} />
          </Field>
        </div>
      </div>

      <div className="form-actions">
        <Button variant="ghost" type="button" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={pending}>
          {pending ? "Saving…" : submitLabel}
        </Button>
      </div>
    </form>
  );
}

function PortfolioPreview({ project }) {
  if (!project) return null;
  return (
    <div className="case-preview">
      <div className="case-cover">
        {project.heroImage ? (
          <img src={project.heroImage} alt="" />
        ) : (
          <div>
            <span>{project.category || "PORTFOLIO STORY"}</span>
            <h3>{project.title}</h3>
          </div>
        )}
      </div>
      <div className="case-body">
        {project.tagline && <p>{project.tagline}</p>}
        {project.description && (
          <>
            <h4>Overview</h4>
            <p>{project.description}</p>
          </>
        )}
        {project.caseStudy && (
          <>
            <h4>Case study</h4>
            <p>{project.caseStudy}</p>
          </>
        )}
        {project.targetAudience && (
          <>
            <h4>Audience</h4>
            <p>{project.targetAudience}</p>
          </>
        )}
        {(project.technologies || []).length > 0 && (
          <>
            <h4>Technologies</h4>
            <div className="case-meta">
              {project.technologies.map((tech) => (
                <span className="tag" key={tech}>{tech}</span>
              ))}
            </div>
          </>
        )}
        {(project.goals || []).length > 0 && (
          <>
            <h4>Goals</h4>
            <ul className="check-list">
              {project.goals.map((goal) => (
                <li key={goal}>{goal}</li>
              ))}
            </ul>
          </>
        )}
        <div className="case-meta">
          {project.client && <span className="tag">Client · {project.client}</span>}
          {project.timeline && <span className="tag">Timeline · {project.timeline}</span>}
          {project.budget && <span className="tag">Budget · {project.budget}</span>}
        </div>
      </div>
    </div>
  );
}

export default function AdminPortfolioPage() {
  const canPublish = hasPermission(getAdminUser(), ADMIN_PERMISSION.contentPublish);
  const [search, setSearch] = useState("");
  const [state, setState] = useState("");
  const [sort, setSort] = useState("updated");
  const [page, setPage] = useState(1);
  const [creating, setCreating] = useState(false);
  const [editing, setEditing] = useState(null);
  const [previewing, setPreviewing] = useState(null);
  const [notice, setNotice] = useState("");
  const debouncedSearch = useDebouncedValue(search, 350);
  const mutation = useAdminMutation();

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, state]);

  const loader = useCallback(
    () =>
      adminApi.portfolio({
        page,
        limit: PAGE_SIZE,
        state,
        search: debouncedSearch,
      }),
    [page, state, debouncedSearch],
  );

  const { data, loading, refreshing, error, reload } = useAdminData(loader);
  const projects = data?.data || [];

  const sorted = useMemo(() => {
    const rows = [...projects];
    rows.sort((a, b) => {
      if (sort === "title") return (a.title || "").localeCompare(b.title || "");
      if (sort === "order") return (a.order || 0) - (b.order || 0);
      return new Date(b.updatedAt || b.createdAt || 0) - new Date(a.updatedAt || a.createdAt || 0);
    });
    return rows;
  }, [projects, sort]);

  const publishedHere = projects.filter((project) => project.isPublished).length;
  const filtered = Boolean(debouncedSearch || state);

  async function handleCreate(payload) {
    const result = await mutation.run(() => adminApi.createPortfolio(payload), {
      successMessage: "Project created as a draft.",
    });
    if (result.ok) {
      setCreating(false);
      setNotice("Portfolio draft created.");
      await reload();
    }
  }

  async function handleUpdate(payload) {
    if (!editing) return;
    const result = await mutation.run(
      () => adminApi.updatePortfolio(editing._id, payload),
      { successMessage: "Project updated." },
    );
    if (result.ok) {
      setEditing(null);
      setNotice("Portfolio project updated.");
      await reload();
    }
  }

  async function handleToggle(project) {
    const result = await mutation.run(
      () => adminApi.togglePortfolioPublish(project._id),
      { successMessage: project.isPublished ? "Project unpublished." : "Project published." },
    );
    if (result.ok) {
      setNotice(project.isPublished ? "Project unpublished." : "Project published.");
      await reload();
    }
  }

  function startEditing(project) {
    setCreating(false);
    setPreviewing(null);
    mutation.reset();
    setEditing(project);
  }

  return (
    <AdminState loading={loading} error={error} onRetry={reload}>
      <PageHeader
        eyebrow="CONTENT"
        title="Portfolio stories, carefully told."
        description="Draft, edit and publish the case studies that represent the studio. Publishing here updates the public website through the existing API."
        meta={
          <>
            <span>{data?.total ?? 0} total records</span>
            <span>{publishedHere} published in this view</span>
            <span>{filtered ? "Filtered" : "Unfiltered"}</span>
          </>
        }
        actions={
          <Button
            icon={Plus}
            onClick={() => {
              setEditing(null);
              setPreviewing(null);
              mutation.reset();
              setCreating(true);
            }}
          >
            New project
          </Button>
        }
      />

      {mutation.error && (
        <div style={{ marginBottom: 14 }}>
          <Notice tone="danger">{mutation.error}</Notice>
        </div>
      )}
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
        <Kpi label="Total records" value={data?.total ?? 0} hint="Across the portfolio" icon={ImageIcon} />
        <Kpi label="Published here" value={publishedHere} hint="Live case studies in this view" icon={BadgeCheck} tone="emerald" />
        <Kpi label="Drafts here" value={projects.length - publishedHere} hint="Not visible to the public" icon={Pencil} tone="amber" />
        <Kpi label="Pages" value={data?.pages ?? 1} hint={`${PAGE_SIZE} records per page`} icon={Eye} tone="sky" />
      </div>

      <div className="filter-chips" style={{ marginBottom: 12 }}>
        {STATE_CHIPS.map((chip) => (
          <button
            key={chip.id || "all"}
            type="button"
            className={state === chip.id ? "chip is-active" : "chip"}
            onClick={() => setState(chip.id)}
          >
            {chip.label}
          </button>
        ))}
      </div>

      <div className="toolbar" style={{ marginBottom: 14 }}>
        <label className="search-field">
          <span className="visually-hidden">Search portfolio</span>
          <Search size={15} aria-hidden="true" />
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search title, client or slug…"
          />
        </label>
        <label className="select-field">
          <span className="visually-hidden">Sort portfolio</span>
          <select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort portfolio">
            <option value="updated">Recently updated</option>
            <option value="title">Title</option>
            <option value="order">Display order</option>
          </select>
        </label>
        {filtered && (
          <Button
            variant="ghost"
            size="sm"
            icon={FilterX}
            onClick={() => {
              setSearch("");
              setState("");
            }}
          >
            Clear
          </Button>
        )}
        <span className="toolbar-meta">{projects.length} shown</span>
      </div>

      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Project</th>
              <th>Category</th>
              <th>Client</th>
              <th>State</th>
              <th>Updated</th>
              <th aria-label="Actions" />
            </tr>
          </thead>
          <tbody>
            {sorted.length === 0 ? (
              <tr>
                <td className="table-empty" colSpan={6}>
                  <EmptyState
                    icon={ImageIcon}
                    title={filtered ? "No projects match this view" : "No portfolio projects yet"}
                    description={
                      filtered
                        ? "Try a different state or clear the search."
                        : "Create the first draft to start building the public case study library."
                    }
                    action={
                      filtered ? (
                        <Button variant="ghost" size="sm" onClick={() => { setSearch(""); setState(""); }}>
                          Clear filters
                        </Button>
                      ) : (
                        <Button size="sm" icon={Plus} onClick={() => setCreating(true)}>
                          New project
                        </Button>
                      )
                    }
                    compact
                  />
                </td>
              </tr>
            ) : (
              sorted.map((project) => (
                <tr key={project._id}>
                  <td>
                    <div className="row" style={{ gap: 10, flexWrap: "nowrap" }}>
                      <span className="case-thumb">
                        {project.heroImage ? <img src={project.heroImage} alt="" /> : initials(project.title)}
                      </span>
                      <div>
                        <span className="cell-title">{project.title}</span>
                        <span className="cell-sub">/{project.slug}</span>
                      </div>
                    </div>
                  </td>
                  <td>{project.category || <span className="muted">—</span>}</td>
                  <td>{project.client || <span className="muted">—</span>}</td>
                  <td>
                    <StatusPill
                      status={project.isPublished ? "emerald" : "slate"}
                      label={project.isPublished ? "Published" : "Draft"}
                    />
                  </td>
                  <td>{formatDate(project.updatedAt || project.createdAt)}</td>
                  <td className="cell-actions">
                    <Button variant="ghost" size="sm" onClick={() => setPreviewing(project)}>
                      Preview
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => startEditing(project)}>
                      Edit
                    </Button>
                    {canPublish && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleToggle(project)}
                        disabled={mutation.pending}
                      >
                        {project.isPublished ? "Unpublish" : "Publish"}
                      </Button>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <AdminPagination
        page={data?.page || page}
        pages={data?.pages || 1}
        total={data?.total || 0}
        onChange={setPage}
        disabled={loading || refreshing}
      />

      <div className="local-banner" style={{ marginTop: 14 }}>
        <Download size={16} aria-hidden="true" />
        <span>
          <strong>Real content.</strong> Create, edit and publish actions write through
          the existing portfolio API. Only the local preview drawer is read-only.
        </span>
      </div>

      <Drawer
        open={creating}
        onClose={() => setCreating(false)}
        title="Create a portfolio project"
        subtitle="Saved as a draft first. Publish when it is ready."
        footer={
          <>
            <Button variant="ghost" onClick={() => setCreating(false)}>
              Cancel
            </Button>
            <Button type="submit" form="portfolio-form" disabled={mutation.pending}>
              {mutation.pending ? "Saving…" : "Create draft"}
            </Button>
          </>
        }
      >
        <PortfolioForm
          initial={null}
          submitLabel="Create draft"
          pending={mutation.pending}
          onSubmit={handleCreate}
          onCancel={() => setCreating(false)}
        />
      </Drawer>

      <Drawer
        open={Boolean(editing)}
        onClose={() => setEditing(null)}
        title="Edit portfolio project"
        subtitle={editing?.title || ""}
        footer={
          <>
            <Button variant="ghost" onClick={() => setEditing(null)}>
              Cancel
            </Button>
            <Button type="submit" form="portfolio-form" disabled={mutation.pending}>
              {mutation.pending ? "Saving…" : "Save changes"}
            </Button>
          </>
        }
      >
        {editing && (
          <PortfolioForm
            key={editing._id}
            initial={editing}
            submitLabel="Save changes"
            pending={mutation.pending}
            onSubmit={handleUpdate}
            onCancel={() => setEditing(null)}
          />
        )}
      </Drawer>

      <Modal
        open={Boolean(previewing)}
        onClose={() => setPreviewing(null)}
        title={previewing?.title || "Portfolio preview"}
        description="How this story reads on its public project page."
        size="wide"
        footer={
          <>
            <Button variant="ghost" onClick={() => setPreviewing(null)}>
              Close
            </Button>
            {previewing && (
              <>
                {canPublish && (
                  <Button
                    variant="ghost"
                    onClick={() => handleToggle(previewing)}
                    disabled={mutation.pending}
                  >
                    {previewing.isPublished ? "Unpublish" : "Publish"}
                  </Button>
                )}
                <Button icon={ArrowUpRight} onClick={() => startEditing(previewing)}>
                  Edit project
                </Button>
              </>
            )}
          </>
        }
      >
        <PortfolioPreview project={previewing} />
      </Modal>
    </AdminState>
  );
}
