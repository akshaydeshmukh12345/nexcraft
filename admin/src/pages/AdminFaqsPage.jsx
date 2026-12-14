import { useCallback, useEffect, useMemo, useState } from "react";
import {
  BadgeCheck,
  FilterX,
  HelpCircle,
  MessageSquare,
  Plus,
  Search,
  Tags,
  Trash2,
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
  Notice,
  PageHeader,
  StatusPill,
} from "../components";
import { formatDate } from "../format";
import { getAdminUser } from "../auth";
import { ADMIN_PERMISSION, hasPermission } from "../permissions";

const PAGE_SIZE = 10;

const EMPTY_FORM = {
  question: "",
  answer: "",
  category: "",
  order: 0,
};

const STATE_CHIPS = [
  { id: "", label: "All FAQs" },
  { id: "active", label: "Active" },
  { id: "inactive", label: "Inactive" },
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

function FaqForm({ initial, submitLabel, pending, onSubmit, onCancel }) {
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
    onSubmit({
      question: form.question.trim(),
      answer: form.answer.trim(),
      category: form.category.trim(),
      order: Number(form.order) || 0,
    });
  }

  return (
    <form id="faq-form" className="stack" onSubmit={submit}>
      <div className="form-grid">
        <Field label="Question" required className="field--full">
          <input
            name="question"
            value={form.question}
            onChange={update}
            required
            maxLength={500}
            placeholder="What do clients usually ask?"
          />
        </Field>
        <Field label="Answer" required className="field--full">
          <textarea
            name="answer"
            rows={7}
            value={form.answer}
            onChange={update}
            required
            maxLength={5000}
          />
        </Field>
        <Field label="Category">
          <input name="category" value={form.category} onChange={update} maxLength={100} />
        </Field>
        <Field label="Display order">
          <input name="order" type="number" min="0" value={form.order} onChange={update} />
        </Field>
      </div>

      <div className="faq-preview">
        <div className="faq-preview-item">
          {form.category && <span className="faq-category">{form.category}</span>}
          <strong>{form.question.trim() || "Your question appears here"}</strong>
          <p>{form.answer.trim() || "The answer appears here as you type."}</p>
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

export default function AdminFaqsPage() {
  const admin = getAdminUser();
  const canPublish = hasPermission(admin, ADMIN_PERMISSION.contentPublish);
  const canDelete = hasPermission(admin, ADMIN_PERMISSION.contentDelete);
  const [search, setSearch] = useState("");
  const [state, setState] = useState("");
  const [sort, setSort] = useState("order");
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
      adminApi.faqs({
        page,
        limit: PAGE_SIZE,
        state,
        search: debouncedSearch,
      }),
    [page, state, debouncedSearch],
  );

  const { data, loading, refreshing, error, reload } = useAdminData(loader);
  const faqs = data?.data || [];

  const sorted = useMemo(() => {
    const rows = [...faqs];
    rows.sort((a, b) => {
      if (sort === "updated") {
        return new Date(b.updatedAt || b.createdAt || 0) - new Date(a.updatedAt || a.createdAt || 0);
      }
      if (sort === "question") return (a.question || "").localeCompare(b.question || "");
      return (a.order || 0) - (b.order || 0);
    });
    return rows;
  }, [faqs, sort]);

  const activeHere = faqs.filter((faq) => faq.isActive).length;
  const categories = new Set(faqs.map((faq) => faq.category).filter(Boolean)).size;
  const filtered = Boolean(debouncedSearch || state);

  async function handleCreate(payload) {
    const result = await mutation.run(() => adminApi.createFAQ(payload), {
      successMessage: "FAQ created.",
    });
    if (result.ok) {
      setCreating(false);
      setNotice("FAQ created. Activate it when it is ready for the public site.");
      await reload();
    }
  }

  async function handleUpdate(payload) {
    if (!editing) return;
    const result = await mutation.run(
      () => adminApi.updateFAQ(editing._id, payload),
      { successMessage: "FAQ updated." },
    );
    if (result.ok) {
      setEditing(null);
      setNotice("FAQ updated.");
      await reload();
    }
  }

  async function handleToggle(faq) {
    const result = await mutation.run(() => adminApi.toggleFAQ(faq._id), {
      successMessage: faq.isActive ? "FAQ deactivated." : "FAQ activated.",
    });
    if (result.ok) {
      setNotice(faq.isActive ? "FAQ deactivated." : "FAQ activated.");
      await reload();
    }
  }

  async function handleDelete(faq) {
    if (!window.confirm("Delete this FAQ permanently?")) return;
    const result = await mutation.run(() => adminApi.deleteFAQ(faq._id), {
      successMessage: "FAQ deleted.",
    });
    if (result.ok) {
      if (editing?._id === faq._id) setEditing(null);
      setNotice("FAQ deleted.");
      await reload();
    }
  }

  return (
    <AdminState loading={loading} error={error} onRetry={reload}>
      <PageHeader
        eyebrow="CONTENT"
        title="Answers that do the quiet work."
        description="Manage the public FAQ page. Active answers appear on the website; inactive ones stay internal until they are ready."
        meta={
          <>
            <span>{data?.total ?? 0} total FAQs</span>
            <span>{activeHere} active in this view</span>
            <span>{categories} categories here</span>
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
            New FAQ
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
        <Kpi label="Total FAQs" value={data?.total ?? 0} hint="All question records" icon={HelpCircle} />
        <Kpi label="Active here" value={activeHere} hint="Visible on the website" icon={BadgeCheck} tone="emerald" />
        <Kpi label="Inactive here" value={faqs.length - activeHere} hint="Hidden from the public" icon={MessageSquare} tone="amber" />
        <Kpi label="Categories" value={categories} hint="Distinct groups in this view" icon={Tags} tone="gold" />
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
          <span className="visually-hidden">Search FAQs</span>
          <Search size={15} aria-hidden="true" />
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search question, answer or category…"
          />
        </label>
        <label className="select-field">
          <span className="visually-hidden">Sort FAQs</span>
          <select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort FAQs">
            <option value="order">Display order</option>
            <option value="updated">Recently updated</option>
            <option value="question">Question</option>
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
        <span className="toolbar-meta">{faqs.length} shown</span>
      </div>

      {sorted.length === 0 ? (
        <EmptyState
          icon={HelpCircle}
          title={filtered ? "No FAQs match this view" : "No FAQs yet"}
          description={
            filtered
              ? "Try another state or clear the search to see every answer."
              : "Add the first answer to help the public website handle common questions."
          }
          action={
            filtered ? (
              <Button variant="ghost" size="sm" onClick={() => { setSearch(""); setState(""); }}>
                Clear filters
              </Button>
            ) : (
              <Button size="sm" icon={Plus} onClick={() => setCreating(true)}>
                New FAQ
              </Button>
            )
          }
        />
      ) : (
        <div className="faq-preview">
          {sorted.map((faq) => (
            <div className="faq-preview-item" key={faq._id}>
              <div className="row row--between wrap" style={{ marginBottom: 6 }}>
                <div className="row wrap">
                  {faq.category && <span className="faq-category">{faq.category}</span>}
                  <StatusPill
                    status={faq.isActive ? "emerald" : "slate"}
                    label={faq.isActive ? "Active" : "Inactive"}
                  />
                </div>
                <span className="subtle">Order {faq.order || 0}</span>
              </div>

              <strong>{faq.question}</strong>
              <p>{faq.answer}</p>

              <div className="row row--between wrap" style={{ marginTop: 10 }}>
                <span className="subtle">Updated {formatDate(faq.updatedAt || faq.createdAt)}</span>
                <div className="row wrap">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setCreating(false);
                      mutation.reset();
                      setEditing(faq);
                    }}
                  >
                    Edit
                  </Button>
                  {canPublish && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleToggle(faq)}
                      disabled={mutation.pending}
                    >
                      {faq.isActive ? "Deactivate" : "Activate"}
                    </Button>
                  )}
                  {canDelete && (
                    <Button
                      variant="danger"
                      size="sm"
                      icon={Trash2}
                      onClick={() => handleDelete(faq)}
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
        <HelpCircle size={16} aria-hidden="true" />
        <span>
          <strong>Real content.</strong> Creating, editing and toggling FAQs writes
          through the existing FAQs API and updates the public page immediately.
        </span>
      </div>

      <Drawer
        open={creating}
        onClose={() => setCreating(false)}
        title="Add an FAQ"
        subtitle="Saved to the real FAQ collection."
        footer={
          <>
            <Button variant="ghost" onClick={() => setCreating(false)}>
              Cancel
            </Button>
            <Button type="submit" form="faq-form" disabled={mutation.pending}>
              {mutation.pending ? "Saving…" : "Create FAQ"}
            </Button>
          </>
        }
      >
        <FaqForm
          initial={null}
          submitLabel="Create FAQ"
          pending={mutation.pending}
          onSubmit={handleCreate}
          onCancel={() => setCreating(false)}
        />
      </Drawer>

      <Drawer
        open={Boolean(editing)}
        onClose={() => setEditing(null)}
        title="Edit FAQ"
        subtitle={editing?.question || ""}
        footer={
          <>
            <Button variant="ghost" onClick={() => setEditing(null)}>
              Cancel
            </Button>
            <Button type="submit" form="faq-form" disabled={mutation.pending}>
              {mutation.pending ? "Saving…" : "Save changes"}
            </Button>
          </>
        }
      >
        {editing && (
          <FaqForm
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
