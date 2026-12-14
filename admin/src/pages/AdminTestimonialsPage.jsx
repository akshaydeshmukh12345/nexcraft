import { useCallback, useEffect, useMemo, useState } from "react";
import {
  BadgeCheck,
  FilterX,
  MessageSquareQuote,
  Plus,
  Search,
  Star,
  Trash2,
} from "lucide-react";

import { adminApi } from "../api";
import useAdminData from "../hooks/useAdminData";
import useAdminMutation from "../hooks/useAdminMutation";
import useDebouncedValue from "../hooks/useDebouncedValue";
import {
  AdminPagination,
  AdminState,
  Avatar,
  Button,
  Drawer,
  EmptyState,
  Field,
  Kpi,
  Notice,
  PageHeader,
  StatusPill,
} from "../components";
import { formatDate } from "../format";
import { getAdminUser } from "../auth";
import { ADMIN_PERMISSION, hasPermission } from "../permissions";

const PAGE_SIZE = 10;

const EMPTY_FORM = {
  name: "",
  title: "",
  company: "",
  content: "",
  rating: 5,
  order: 0,
};

const STATE_CHIPS = [
  { id: "", label: "All feedback" },
  { id: "published", label: "Published" },
  { id: "hidden", label: "Hidden" },
];

function seedForm(initial) {
  const form = { ...EMPTY_FORM };
  if (!initial) return form;
  Object.keys(EMPTY_FORM).forEach((key) => {
    if (initial[key] !== undefined && initial[key] !== null) {
      form[key] = initial[key];
    }
  });
  return form;
}

function Stars({ rating, size = 13 }) {
  const value = Math.max(0, Math.min(5, Number(rating) || 0));
  return (
    <span className="stars" aria-label={`${value} out of 5`}>
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          size={size}
          fill={index < value ? "currentColor" : "none"}
          strokeWidth={index < value ? 0 : 1.4}
          aria-hidden="true"
        />
      ))}
    </span>
  );
}

function TestimonialForm({ initial, submitLabel, pending, onSubmit, onCancel }) {
  const [form, setForm] = useState(() => seedForm(initial));

  function update(event) {
    const { name, value } = event.target;
    setForm((current) => ({
      ...current,
      [name]: name === "rating" || name === "order" ? Number(value) || 0 : value,
    }));
  }

  function submit(event) {
    event.preventDefault();
    onSubmit({
      name: form.name.trim(),
      title: form.title.trim(),
      company: form.company.trim(),
      content: form.content.trim(),
      rating: Math.max(1, Math.min(5, Number(form.rating) || 5)),
      order: Number(form.order) || 0,
    });
  }

  return (
    <form id="testimonial-form" className="stack" onSubmit={submit}>
      <div className="form-grid">
        <Field label="Name" required>
          <input name="name" value={form.name} onChange={update} required maxLength={200} />
        </Field>
        <Field label="Role / title">
          <input name="title" value={form.title} onChange={update} maxLength={200} />
        </Field>
        <Field label="Company">
          <input name="company" value={form.company} onChange={update} maxLength={200} />
        </Field>
        <Field label="Rating">
          <select name="rating" value={form.rating} onChange={update}>
            {[5, 4, 3, 2, 1].map((value) => (
              <option key={value} value={value}>
                {value} / 5
              </option>
            ))}
          </select>
        </Field>
        <Field label="Display order">
          <input name="order" type="number" min="0" value={form.order} onChange={update} />
        </Field>
        <Field label="Quote" required className="field--full">
          <textarea
            name="content"
            rows={6}
            value={form.content}
            onChange={update}
            maxLength={5000}
            required
          />
        </Field>
      </div>

      <div>
        <span className="field-label">Preview</span>
        <figure className="quote-preview" style={{ marginTop: 8 }}>
          <Stars rating={form.rating} />
          <blockquote style={{ marginTop: 10, fontSize: "1.1rem" }}>
            “{form.content.trim() || "The client quote will appear here."}”
          </blockquote>
          <figcaption>
            <Avatar name={form.name || "Client"} />
            <div>
              <strong>{form.name || "Client name"}</strong>
              <span>{[form.title, form.company].filter(Boolean).join(" · ") || "Role"}</span>
            </div>
          </figcaption>
        </figure>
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

export default function AdminTestimonialsPage() {
  const admin = getAdminUser();
  const canPublish = hasPermission(admin, ADMIN_PERMISSION.contentPublish);
  const canDelete = hasPermission(admin, ADMIN_PERMISSION.contentDelete);
  const [search, setSearch] = useState("");
  const [state, setState] = useState("");
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);
  const [creating, setCreating] = useState(false);
  const [editing, setEditing] = useState(null);
  const [notice, setNotice] = useState("");
  const debouncedSearch = useDebouncedValue(search, 350);
  const mutation = useAdminMutation();

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, state]);

  const loader = useCallback(
    () =>
      adminApi.testimonials({
        page,
        limit: PAGE_SIZE,
        state,
        search: debouncedSearch,
      }),
    [page, state, debouncedSearch],
  );

  const { data, loading, refreshing, error, reload } = useAdminData(loader);
  const testimonials = data?.data || [];

  const sorted = useMemo(() => {
    const rows = [...testimonials];
    rows.sort((a, b) => {
      if (sort === "rating") return (b.rating || 0) - (a.rating || 0);
      if (sort === "order") return (a.order || 0) - (b.order || 0);
      if (sort === "name") return (a.name || "").localeCompare(b.name || "");
      return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
    });
    return rows;
  }, [testimonials, sort]);

  const publishedHere = testimonials.filter((item) => item.isPublished).length;
  const rated = testimonials.filter((item) => Number(item.rating) > 0);
  const averageRating = rated.length
    ? (rated.reduce((sum, item) => sum + Number(item.rating), 0) / rated.length).toFixed(1)
    : "—";
  const filtered = Boolean(debouncedSearch || state);

  async function handleCreate(payload) {
    const result = await mutation.run(() => adminApi.createTestimonial(payload), {
      successMessage: "Testimonial created.",
    });
    if (result.ok) {
      setCreating(false);
      setNotice("Testimonial created. Publish it when consent is confirmed.");
      await reload();
    }
  }

  async function handleUpdate(payload) {
    if (!editing) return;
    const result = await mutation.run(
      () => adminApi.updateTestimonial(editing._id, payload),
      { successMessage: "Testimonial updated." },
    );
    if (result.ok) {
      setEditing(null);
      setNotice("Testimonial updated.");
      await reload();
    }
  }

  async function handleToggle(testimonial) {
    const result = await mutation.run(
      () => adminApi.toggleTestimonialPublish(testimonial._id),
      { successMessage: testimonial.isPublished ? "Testimonial hidden." : "Testimonial published." },
    );
    if (result.ok) {
      setNotice(testimonial.isPublished ? "Testimonial hidden." : "Testimonial published.");
      await reload();
    }
  }

  async function handleDelete(testimonial) {
    if (!window.confirm(`Delete the testimonial from ${testimonial.name}?`)) return;
    const result = await mutation.run(
      () => adminApi.deleteTestimonial(testimonial._id),
      { successMessage: "Testimonial deleted." },
    );
    if (result.ok) {
      if (editing?._id === testimonial._id) setEditing(null);
      setNotice("Testimonial deleted.");
      await reload();
    }
  }

  return (
    <AdminState loading={loading} error={error} onRetry={reload}>
      <PageHeader
        eyebrow="CONTENT"
        title="Client words, published with care."
        description="Only publish feedback that has been verified and approved by the client. These records write through the existing testimonials API."
        meta={
          <>
            <span>{data?.total ?? 0} total testimonials</span>
            <span>{publishedHere} published in this view</span>
            <span>{averageRating} average rating here</span>
          </>
        }
        actions={
          <Button
            icon={Plus}
            onClick={() => {
              setEditing(null);
              mutation.reset();
              setCreating(true);
            }}
          >
            New testimonial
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
        <Kpi label="Total feedback" value={data?.total ?? 0} hint="All testimonial records" icon={MessageSquareQuote} />
        <Kpi label="Published here" value={publishedHere} hint="Visible on the website" icon={BadgeCheck} tone="emerald" />
        <Kpi label="Hidden here" value={testimonials.length - publishedHere} hint="Awaiting approval or archived" icon={Star} tone="amber" />
        <Kpi label="Average rating" value={averageRating} hint="From records in this view" icon={Star} tone="gold" />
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
          <span className="visually-hidden">Search testimonials</span>
          <Search size={15} aria-hidden="true" />
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search name, company or quote…"
          />
        </label>
        <label className="select-field">
          <span className="visually-hidden">Sort testimonials</span>
          <select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort testimonials">
            <option value="newest">Newest first</option>
            <option value="rating">Highest rating</option>
            <option value="order">Display order</option>
            <option value="name">Name</option>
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
        <span className="toolbar-meta">{testimonials.length} shown</span>
      </div>

      {sorted.length === 0 ? (
        <EmptyState
          icon={MessageSquareQuote}
          title={filtered ? "No testimonials match this view" : "No testimonials yet"}
          description={
            filtered
              ? "Try another state or clear the search to see all feedback."
              : "Add verified client feedback, then publish only what has been approved."
          }
          action={
            filtered ? (
              <Button variant="ghost" size="sm" onClick={() => { setSearch(""); setState(""); }}>
                Clear filters
              </Button>
            ) : (
              <Button size="sm" icon={Plus} onClick={() => setCreating(true)}>
                New testimonial
              </Button>
            )
          }
        />
      ) : (
        <div className="grid-2">
          {sorted.map((testimonial) => (
            <div key={testimonial._id} className="stack" style={{ gap: 8 }}>
              <figure className="quote-preview">
                <Stars rating={testimonial.rating} />
                <blockquote style={{ marginTop: 10 }}>“{testimonial.content}”</blockquote>
                <figcaption>
                  <Avatar name={testimonial.name} />
                  <div style={{ flex: 1 }}>
                    <strong>{testimonial.name}</strong>
                    <span>
                      {[testimonial.title, testimonial.company].filter(Boolean).join(" · ") ||
                        "Client"}
                    </span>
                  </div>
                  <StatusPill
                    status={testimonial.isPublished ? "emerald" : "slate"}
                    label={testimonial.isPublished ? "Published" : "Hidden"}
                  />
                </figcaption>
              </figure>

              <div className="row row--between wrap">
                <span className="subtle">Added {formatDate(testimonial.createdAt)}</span>
                <div className="row wrap">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setCreating(false);
                      mutation.reset();
                      setEditing(testimonial);
                    }}
                  >
                    Edit
                  </Button>
                  {canPublish && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleToggle(testimonial)}
                      disabled={mutation.pending}
                    >
                      {testimonial.isPublished ? "Hide" : "Publish"}
                    </Button>
                  )}
                  {canDelete && (
                    <Button
                      variant="danger"
                      size="sm"
                      icon={Trash2}
                      onClick={() => handleDelete(testimonial)}
                      disabled={mutation.pending}
                    >
                      Delete
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <AdminPagination
        page={data?.page || page}
        pages={data?.pages || 1}
        total={data?.total || 0}
        onChange={setPage}
        disabled={loading || refreshing}
      />

      <div className="local-banner" style={{ marginTop: 14 }}>
        <BadgeCheck size={16} aria-hidden="true" />
        <span>
          <strong>Consent first.</strong> Publishing makes feedback visible on the
          public website. Confirm the client has approved the exact wording before
          toggling it live.
        </span>
      </div>

      <Drawer
        open={creating}
        onClose={() => setCreating(false)}
        title="Add a testimonial"
        subtitle="Saved to the real testimonials collection."
        footer={
          <>
            <Button variant="ghost" onClick={() => setCreating(false)}>
              Cancel
            </Button>
            <Button type="submit" form="testimonial-form" disabled={mutation.pending}>
              {mutation.pending ? "Saving…" : "Create testimonial"}
            </Button>
          </>
        }
      >
        <TestimonialForm
          initial={null}
          submitLabel="Create testimonial"
          pending={mutation.pending}
          onSubmit={handleCreate}
          onCancel={() => setCreating(false)}
        />
      </Drawer>

      <Drawer
        open={Boolean(editing)}
        onClose={() => setEditing(null)}
        title="Edit testimonial"
        subtitle={editing?.name || ""}
        footer={
          <>
            <Button variant="ghost" onClick={() => setEditing(null)}>
              Cancel
            </Button>
            <Button type="submit" form="testimonial-form" disabled={mutation.pending}>
              {mutation.pending ? "Saving…" : "Save changes"}
            </Button>
          </>
        }
      >
        {editing && (
          <TestimonialForm
            key={editing._id}
            initial={editing}
            submitLabel="Save changes"
            pending={mutation.pending}
            onSubmit={handleUpdate}
            onCancel={() => setEditing(null)}
          />
        )}
      </Drawer>
    </AdminState>
  );
}
