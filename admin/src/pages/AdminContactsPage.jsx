import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  Download,
  FilterX,
  Mail,
  MessageSquare,
  Phone,
  Search,
  UserRound,
} from "lucide-react";

import { adminApi } from "../api";
import useAdminData from "../hooks/useAdminData";
import useAdminMutation from "../hooks/useAdminMutation";
import {
  AdminState,
  Button,
  Drawer,
  EmptyState,
  Field,
  Notice,
  PageHeader,
  StatusPill,
} from "../components";
import { CONTACT_STATUSES, findStage } from "../constants";
import { downloadCsv, formatDate, formatDateTime, formatRelative } from "../format";

const PAGE_SIZE = 12;

const STAGE_TONE = { amber: "amber", sky: "sky", emerald: "emerald", slate: "slate" };

function ContactDetail({ message, onClose, onStatus, pending }) {
  if (!message) return null;

  return (
    <Drawer
      open={Boolean(message)}
      onClose={onClose}
      title={message.subject || "Contact message"}
      subtitle={`${message.name}${message.company ? ` · ${message.company}` : ""}`}
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            Close
          </Button>
          {message.email && (
            <a href={`mailto:${message.email}`} className="button">
              <Mail size={15} aria-hidden="true" /> Reply by email
            </a>
          )}
        </>
      }
    >
      <div className="inline-meta" style={{ marginBottom: 16 }}>
        <span>
          <span className="inline-meta-label">Received</span>
          {formatDateTime(message.createdAt)}
        </span>
        <span>
          <span className="inline-meta-label">Status</span>
          {findStage(CONTACT_STATUSES, message.status).label}
        </span>
      </div>

      <div className="kv-grid">
        <div className="kv">
          <span className="kv-label">Name</span>
          <span className="kv-value">{message.name || "—"}</span>
        </div>
        <div className="kv">
          <span className="kv-label">Company</span>
          <span className="kv-value">{message.company || "—"}</span>
        </div>
        <div className="kv">
          <span className="kv-label">Email</span>
          <span className="kv-value">
            {message.email ? <a href={`mailto:${message.email}`}>{message.email}</a> : "—"}
          </span>
        </div>
        <div className="kv">
          <span className="kv-label">Phone</span>
          <span className="kv-value">{message.phone || "—"}</span>
        </div>
      </div>

      <div style={{ marginTop: 18 }}>
        <span className="kv-label">Message</span>
        <div className="description-block">{message.message || "No message body."}</div>
      </div>

      <div className="divider" style={{ margin: "18px 0" }} />

      <Field label="Update status" hint="Saved through the existing contact status endpoint.">
        <select
          value={message.status}
          onChange={(event) => onStatus(message, event.target.value)}
          disabled={pending}
        >
          {CONTACT_STATUSES.map((status) => (
            <option key={status.id} value={status.id}>
              {status.label}
            </option>
          ))}
        </select>
      </Field>

      {message.status === "new" && (
        <p className="subtle" style={{ marginTop: 10 }}>
          To send a reply, use the email action above. This admin does not send
          messages automatically.
        </p>
      )}
    </Drawer>
  );
}

export default function AdminContactsPage() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);
  const [selectedId, setSelectedId] = useState(null);
  const [exported, setExported] = useState("");
  const mutation = useAdminMutation();

  const loader = useCallback(async () => {
    const result = await adminApi.contacts({ limit: 100 });
    return { total: result.total ?? 0, messages: result.data || [] };
  }, []);

  const { data, loading, error, reload } = useAdminData(loader);
  const messages = data?.messages || [];

  useEffect(() => {
    setPage(1);
  }, [search, status, sort]);

  const counts = useMemo(() => {
    const map = { all: messages.length };
    CONTACT_STATUSES.forEach((item) => {
      map[item.id] = messages.filter((message) => message.status === item.id).length;
    });
    return map;
  }, [messages]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const rows = messages.filter((message) => {
      if (status && message.status !== status) return false;
      if (!q) return true;
      return [message.name, message.email, message.company, message.subject, message.message]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(q);
    });

    return rows.sort((a, b) =>
      sort === "oldest"
        ? new Date(a.createdAt) - new Date(b.createdAt)
        : new Date(b.createdAt) - new Date(a.createdAt),
    );
  }, [messages, search, status, sort]);

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, pages);
  const pageRows = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
  const selected = messages.find((message) => message._id === selectedId) || null;
  const hasFilters = Boolean(search || status);

  async function changeStatus(message, next) {
    const result = await mutation.run(() =>
      adminApi.updateContactStatus(message._id, next),
    );
    if (result.ok) await reload();
  }

  function clearFilters() {
    setSearch("");
    setStatus("");
    setSort("newest");
  }

  function handleExport() {
    const ok = downloadCsv(
      `nexcraft-contact-messages-${new Date().toISOString().slice(0, 10)}.csv`,
      filtered.map((message) => ({
        Name: message.name || "",
        Email: message.email || "",
        Phone: message.phone || "",
        Company: message.company || "",
        Subject: message.subject || "",
        Status: message.status || "",
        Received: message.createdAt || "",
        Message: message.message || "",
      })),
    );
    setExported(ok ? `${filtered.length} messages exported.` : "Nothing to export in this view.");
  }

  return (
    <AdminState loading={loading} error={error} onRetry={reload}>
      <PageHeader
        eyebrow="CONTACT INBOX"
        title="Messages from the website."
        description="Read every contact-form message, update its status and reply from your own email client."
        meta={
          <>
            <span>{data?.total ?? 0} total messages</span>
            <span>{counts.new || 0} unread</span>
          </>
        }
        actions={
          <Button variant="ghost" icon={Download} onClick={handleExport} disabled={filtered.length === 0}>
            Export CSV
          </Button>
        }
      />

      {exported && (
        <div style={{ marginBottom: 14 }}>
          <Notice tone="success">{exported}</Notice>
        </div>
      )}

      {mutation.error && (
        <div style={{ marginBottom: 14 }}>
          <Notice tone="danger">{mutation.error}</Notice>
        </div>
      )}

      <div className="kpi-grid" style={{ marginBottom: 16 }}>
        <div className="kpi">
          <div className="kpi-top">
            <span className="kpi-label">Total messages</span>
            <span className="kpi-icon"><MessageSquare size={15} /></span>
          </div>
          <strong className="kpi-value">{messages.length}</strong>
          <span className="kpi-hint">Latest 100 loaded</span>
        </div>
        <div className="kpi kpi--amber">
          <div className="kpi-top">
            <span className="kpi-label">Unread</span>
            <span className="kpi-icon"><Mail size={15} /></span>
          </div>
          <strong className="kpi-value">{counts.new || 0}</strong>
          <span className="kpi-hint">Waiting for a first read</span>
        </div>
        <div className="kpi kpi--emerald">
          <div className="kpi-top">
            <span className="kpi-label">Replied</span>
            <span className="kpi-icon"><ArrowUpRight size={15} /></span>
          </div>
          <strong className="kpi-value">{counts.replied || 0}</strong>
          <span className="kpi-hint">Marked as replied</span>
        </div>
        <div className="kpi kpi--slate">
          <div className="kpi-top">
            <span className="kpi-label">Closed</span>
            <span className="kpi-icon"><UserRound size={15} /></span>
          </div>
          <strong className="kpi-value">{counts.closed || 0}</strong>
          <span className="kpi-hint">No further action</span>
        </div>
      </div>

      <div className="filter-chips" style={{ marginBottom: 12 }}>
        <button type="button" className={status === "" ? "chip is-active" : "chip"} onClick={() => setStatus("")}>
          All <span className="chip-count">{counts.all}</span>
        </button>
        {CONTACT_STATUSES.map((item) => (
          <button
            key={item.id}
            type="button"
            className={status === item.id ? "chip is-active" : "chip"}
            onClick={() => setStatus(item.id)}
          >
            {item.label} <span className="chip-count">{counts[item.id] || 0}</span>
          </button>
        ))}
      </div>

      <div className="toolbar" style={{ marginBottom: 14 }}>
        <label className="search-field">
          <span className="visually-hidden">Search contact messages</span>
          <Search size={15} aria-hidden="true" />
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search name, email, company or message…"
          />
        </label>
        <label className="select-field">
          <span className="visually-hidden">Sort messages</span>
          <select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort messages">
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
          </select>
        </label>
        {hasFilters && (
          <Button variant="ghost" size="sm" icon={FilterX} onClick={clearFilters}>
            Clear
          </Button>
        )}
        <span className="toolbar-meta">{filtered.length} shown</span>
      </div>

      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>From</th>
              <th>Subject</th>
              <th>Status</th>
              <th>Received</th>
              <th aria-label="Actions" />
            </tr>
          </thead>
          <tbody>
            {pageRows.length === 0 ? (
              <tr>
                <td className="table-empty" colSpan={5}>
                  <EmptyState
                    icon={Mail}
                    title={hasFilters ? "No messages match this view" : "No contact messages yet"}
                    description={
                      hasFilters
                        ? "Remove the status or search filter to see the full inbox."
                        : "Messages sent through the public contact form will appear here."
                    }
                    action={
                      hasFilters ? (
                        <Button variant="ghost" size="sm" onClick={clearFilters}>
                          Clear filters
                        </Button>
                      ) : null
                    }
                    compact
                  />
                </td>
              </tr>
            ) : (
              pageRows.map((message) => {
                const contactStage = findStage(CONTACT_STATUSES, message.status);
                return (
                  <tr key={message._id}>
                    <td>
                      <button
                        type="button"
                        className="button button--plain"
                        style={{ textAlign: "left", display: "block" }}
                        onClick={() => setSelectedId(message._id)}
                      >
                        <span className="cell-title">{message.name}</span>
                        <span className="cell-sub">
                          {[message.company, message.email].filter(Boolean).join(" · ")}
                        </span>
                      </button>
                    </td>
                    <td className="cell-clip">
                      <span className="cell-title" style={{ fontWeight: 500 }}>{message.subject || "No subject"}</span>
                      <span className="cell-sub">{formatRelative(message.createdAt)}</span>
                    </td>
                    <td>
                      <StatusPill status={STAGE_TONE[contactStage.tone] || "slate"} label={contactStage.label} />
                    </td>
                    <td>{formatDate(message.createdAt)}</td>
                    <td className="right">
                      <Button variant="ghost" size="sm" onClick={() => setSelectedId(message._id)}>
                        Read
                      </Button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      <div className="pagination" style={{ marginTop: 14 }}>
        <span className="pagination-meta">
          {filtered.length === 0
            ? "No records to page"
            : `Showing ${(currentPage - 1) * PAGE_SIZE + 1}–${Math.min(currentPage * PAGE_SIZE, filtered.length)} of ${filtered.length} · page ${currentPage} of ${pages}`}
        </span>
        <div className="pagination-actions">
          <Button variant="ghost" size="sm" onClick={() => setPage(currentPage - 1)} disabled={currentPage <= 1}>
            Previous
          </Button>
          <Button variant="ghost" size="sm" onClick={() => setPage(currentPage + 1)} disabled={currentPage >= pages}>
            Next
          </Button>
        </div>
      </div>

      <ContactDetail
        message={selected}
        onClose={() => setSelectedId(null)}
        onStatus={changeStatus}
        pending={mutation.pending}
      />
    </AdminState>
  );
}
