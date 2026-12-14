import { useCallback, useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  ArrowUpRight,
  Download,
  FilterX,
  Inbox,
  SlidersHorizontal,
} from "lucide-react";

import { adminApi } from "../api";
import useAdminData from "../hooks/useAdminData";
import useAdminMutation from "../hooks/useAdminMutation";
import {
  AdminState,
  Button,
  EmptyState,
  Notice,
  PageHeader,
  StatusPill,
} from "../components";
import { ENQUIRY_STAGES, findStage } from "../constants";
import { downloadCsv, formatDate, formatDateTime, percent } from "../format";
import { useWorkspace } from "../workspace";

const PAGE_SIZES = [12, 24, 48];

function matchesText(enquiry, query) {
  if (!query) return true;
  const haystack = [
    enquiry.referenceId,
    enquiry.clientName,
    enquiry.email,
    enquiry.phone,
    enquiry.company,
    enquiry.projectDescription,
    ...(enquiry.serviceNames || []),
    ...(enquiry.selectedServices || []),
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
  return haystack.includes(query.toLowerCase());
}

function EnquiryRow({ enquiry, assignee, onChanged }) {
  const mutation = useAdminMutation();
  const stage = findStage(ENQUIRY_STAGES, enquiry.status);
  const { recordEnquiryStatus } = useWorkspace();

  async function handleStage(event) {
    const next = event.target.value;
    const result = await mutation.run(
      () => adminApi.updateEnquiryStatus(enquiry._id, next),
    );
    if (result.ok) {
      recordEnquiryStatus(enquiry._id, next, enquiry.status);
      onChanged();
    }
  }

  return (
    <tr>
      <td>
        <span className="cell-title">{enquiry.referenceId || "No reference"}</span>
        <span className="cell-sub">{formatDateTime(enquiry.createdAt)}</span>
      </td>
      <td>
        <Link to={`/enquiries/${enquiry._id}`} className="table-link">
          <span className="cell-title">{enquiry.clientName || "Unnamed"}</span>
          <span className="cell-sub">
            {[enquiry.company, enquiry.email].filter(Boolean).join(" · ") || "No contact details"}
          </span>
        </Link>
      </td>
      <td className="cell-clip">
        {enquiry.serviceNames?.length > 0 ? (
          <span className="tag-list">
            {enquiry.serviceNames.slice(0, 2).map((name) => (
              <span className="tag" key={name}>
                {name}
              </span>
            ))}
            {enquiry.serviceNames.length > 2 && (
              <span className="tag">+{enquiry.serviceNames.length - 2}</span>
            )}
          </span>
        ) : (
          <span className="muted">Not specified</span>
        )}
      </td>
      <td>{enquiry.budget || <span className="muted">—</span>}</td>
      <td>
        <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
          <StatusPill status={stage.tone} label={stage.label} />
          <select
            className="select"
            value={enquiry.status}
            onChange={handleStage}
            disabled={mutation.pending}
            aria-label={`Move ${enquiry.clientName} to another stage`}
            style={{ maxWidth: 140, padding: "4px 24px 4px 8px", fontSize: "0.7rem" }}
          >
            {ENQUIRY_STAGES.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>
          {mutation.error && (
            <span className="field-hint" style={{ color: "var(--danger)" }}>
              {mutation.error}
            </span>
          )}
        </div>
      </td>
      <td>
        <span className="cell-title" style={{ fontSize: "0.78rem" }}>
          {formatDate(enquiry.createdAt)}
        </span>
        <span className="cell-sub">{assignee || "Unassigned"}</span>
      </td>
      <td className="right">
        <Link
          to={`/enquiries/${enquiry._id}`}
          className="button button--ghost button--sm"
          aria-label={`Open ${enquiry.clientName || "enquiry"}`}
        >
          Open <ArrowUpRight size={13} aria-hidden="true" />
        </Link>
      </td>
    </tr>
  );
}

export default function AdminEnquiriesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { enquiryMeta } = useWorkspace();
  const [search, setSearch] = useState("");
  const [service, setService] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(12);
  const [exported, setExported] = useState("");

  const statusParam = searchParams.get("status");
  const status = ENQUIRY_STAGES.some((stage) => stage.id === statusParam)
    ? statusParam
    : "";

  const loader = useCallback(async () => {
    const [enquiryResult, serviceResult] = await Promise.all([
      adminApi.enquiries({ limit: 100 }),
      adminApi.services({ limit: 100 }).catch(() => ({ data: [] })),
    ]);

    const serviceMap = Object.fromEntries(
      (serviceResult.data || []).map((item) => [item._id, item.title]),
    );

    return {
      total: enquiryResult.total ?? 0,
      enquiries: (enquiryResult.data || []).map((enquiry) => ({
        ...enquiry,
        serviceNames: (enquiry.selectedServices || [])
          .map((id) => serviceMap[id])
          .filter(Boolean),
      })),
    };
  }, []);

  const { data, loading, refreshing, error, reload } = useAdminData(loader);
  const enquiries = data?.enquiries || [];

  useEffect(() => {
    setPage(1);
  }, [search, service, dateFrom, dateTo, sort, statusParam, pageSize]);

  const serviceOptions = useMemo(() => {
    const names = new Set();
    enquiries.forEach((enquiry) => {
      (enquiry.serviceNames || []).forEach((name) => names.add(name));
    });
    return Array.from(names).sort();
  }, [enquiries]);

  const base = useMemo(
    () =>
      enquiries.filter((enquiry) => {
        if (!matchesText(enquiry, search)) return false;
        if (service && !(enquiry.serviceNames || []).includes(service)) return false;
        if (dateFrom && enquiry.createdAt?.slice(0, 10) < dateFrom) return false;
        if (dateTo && enquiry.createdAt?.slice(0, 10) > dateTo) return false;
        return true;
      }),
    [enquiries, search, service, dateFrom, dateTo],
  );

  const counts = useMemo(() => {
    const map = { all: base.length };
    ENQUIRY_STAGES.forEach((stage) => {
      map[stage.id] = base.filter((enquiry) => enquiry.status === stage.id).length;
    });
    return map;
  }, [base]);

  const filtered = useMemo(() => {
    const rows = base.filter((enquiry) => !status || enquiry.status === status);
    const sorted = [...rows];
    sorted.sort((a, b) => {
      if (sort === "oldest") return new Date(a.createdAt) - new Date(b.createdAt);
      if (sort === "name") return (a.clientName || "").localeCompare(b.clientName || "");
      if (sort === "stage") {
        return (
          ENQUIRY_STAGES.findIndex((stage) => stage.id === a.status) -
          ENQUIRY_STAGES.findIndex((stage) => stage.id === b.status)
        );
      }
      return new Date(b.createdAt) - new Date(a.createdAt);
    });
    return sorted;
  }, [base, status, sort]);

  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, pages);
  const pageRows = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  const hasFilters = Boolean(search || service || dateFrom || dateTo || status);
  const assigneeOf = (id) => enquiryMeta?.[id]?.assignee || "";

  function setStatus(next) {
    const params = new URLSearchParams(searchParams);
    if (next) params.set("status", next);
    else params.delete("status");
    setSearchParams(params, { replace: true });
  }

  function clearFilters() {
    setSearch("");
    setService("");
    setDateFrom("");
    setDateTo("");
    setSort("newest");
    setStatus("");
  }

  function handleExport() {
    const ok = downloadCsv(
      `nexcraft-enquiries-${new Date().toISOString().slice(0, 10)}.csv`,
      filtered.map((enquiry) => ({
        Reference: enquiry.referenceId || "",
        Client: enquiry.clientName || "",
        Email: enquiry.email || "",
        Phone: enquiry.phone || "",
        Company: enquiry.company || "",
        Services: (enquiry.serviceNames || []).join("; "),
        Budget: enquiry.budget || "",
        Timeline: enquiry.timeline || "",
        Stage: findStage(ENQUIRY_STAGES, enquiry.status).label,
        Assignee: assigneeOf(enquiry._id),
        Received: enquiry.createdAt || "",
        Description: enquiry.projectDescription || "",
        "Internal notes": enquiry.adminNotes || "",
      })),
    );
    setExported(ok ? `${filtered.length} enquiries exported to CSV.` : "There is nothing to export in this view.");
  }

  return (
    <AdminState loading={loading} error={error} onRetry={reload}>
      <PageHeader
        eyebrow="ENQUIRIES CRM"
        title="Every conversation, in one place."
        description="Search the real enquiry records, filter by service or date, move stages and export the exact view you need."
        meta={
          <>
            <span>Latest {enquiries.length} loaded of {data?.total ?? 0} API records</span>
            <span>Service, date, sort and paging run in the browser</span>
          </>
        }
        actions={
          <>
            <Button
              variant="ghost"
              icon={Download}
              onClick={handleExport}
              disabled={filtered.length === 0}
            >
              Export CSV
            </Button>
            <Button to="/contacts" variant="ghost">
              Contact inbox
            </Button>
          </>
        }
      />

      {exported && (
        <div style={{ marginBottom: 14 }}>
          <Notice tone="success">{exported}</Notice>
        </div>
      )}

      <div className="filter-chips" style={{ marginBottom: 12 }}>
        <button
          type="button"
          className={status === "" ? "chip is-active" : "chip"}
          onClick={() => setStatus("")}
        >
          All enquiries <span className="chip-count">{counts.all}</span>
        </button>
        {ENQUIRY_STAGES.map((stage) => (
          <button
            key={stage.id}
            type="button"
            className={status === stage.id ? "chip is-active" : "chip"}
            onClick={() => setStatus(stage.id)}
          >
            {stage.label} <span className="chip-count">{counts[stage.id] || 0}</span>
          </button>
        ))}
      </div>

      <div className="toolbar" style={{ marginBottom: 14 }}>
        <label className="search-field">
          <span className="visually-hidden">Search enquiries</span>
          <SlidersHorizontal size={15} aria-hidden="true" />
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search name, company, reference, service or brief…"
          />
        </label>

        <label className="select-field">
          <span className="visually-hidden">Filter by service</span>
          <select value={service} onChange={(event) => setService(event.target.value)} aria-label="Filter by service">
            <option value="">All services</option>
            {serviceOptions.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </label>

        <label className="select-field">
          <span className="visually-hidden">Sort enquiries</span>
          <select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort enquiries">
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="name">Client name</option>
            <option value="stage">Pipeline stage</option>
          </select>
        </label>

        <label className="select-field">
          <span className="visually-hidden">Rows per page</span>
          <select
            value={pageSize}
            onChange={(event) => setPageSize(Number(event.target.value))}
            aria-label="Rows per page"
          >
            {PAGE_SIZES.map((size) => (
              <option key={size} value={size}>
                {size} per page
              </option>
            ))}
          </select>
        </label>

        <label className="range-custom">
          From
          <input
            type="date"
            value={dateFrom}
            max={dateTo || undefined}
            onChange={(event) => setDateFrom(event.target.value)}
            aria-label="Received from"
          />
        </label>
        <label className="range-custom">
          To
          <input
            type="date"
            value={dateTo}
            min={dateFrom || undefined}
            onChange={(event) => setDateTo(event.target.value)}
            aria-label="Received to"
          />
        </label>

        {hasFilters && (
          <Button variant="ghost" size="sm" icon={FilterX} onClick={clearFilters}>
            Clear
          </Button>
        )}

        <span className="toolbar-meta">
          {filtered.length} shown · {percent(filtered.length, enquiries.length)}% of loaded
        </span>
      </div>

      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Reference</th>
              <th>Client</th>
              <th>Services</th>
              <th>Budget</th>
              <th>Stage</th>
              <th>Received</th>
              <th aria-label="Actions" />
            </tr>
          </thead>
          <tbody>
            {pageRows.length === 0 ? (
              <tr>
                <td className="table-empty" colSpan={7}>
                  <EmptyState
                    icon={Inbox}
                    title={hasFilters ? "No enquiries match this view" : "No enquiries yet"}
                    description={
                      hasFilters
                        ? "Try a broader search, remove the service or date filter, or reset the stage."
                        : "Submissions from the public enquiry form will appear here with their real stage, budget and brief."
                    }
                    action={
                      hasFilters ? (
                        <Button variant="ghost" size="sm" onClick={clearFilters}>
                          Clear all filters
                        </Button>
                      ) : (
                        <Button to="/" variant="ghost" size="sm">
                          Back to overview
                        </Button>
                      )
                    }
                    compact
                  />
                </td>
              </tr>
            ) : (
              pageRows.map((enquiry) => (
                <EnquiryRow
                  key={enquiry._id}
                  enquiry={enquiry}
                  assignee={assigneeOf(enquiry._id)}
                  onChanged={reload}
                />
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="pagination" style={{ marginTop: 14 }}>
        <span className="pagination-meta">
          {filtered.length === 0
            ? "No records to page"
            : `Showing ${(currentPage - 1) * pageSize + 1}–${Math.min(
                currentPage * pageSize,
                filtered.length,
              )} of ${filtered.length} · page ${currentPage} of ${pages}`}
        </span>
        <div className="pagination-actions">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setPage(currentPage - 1)}
            disabled={currentPage <= 1 || refreshing}
          >
            Previous
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setPage(currentPage + 1)}
            disabled={currentPage >= pages || refreshing}
          >
            Next
          </Button>
        </div>
      </div>

      <div className="local-banner" style={{ marginTop: 14 }}>
        <SlidersHorizontal size={16} aria-hidden="true" />
        <span>
          The API returns the newest 100 enquiries. Service names are resolved from
          the live services endpoint; service, date and sort filters run locally so
          no new backend query is introduced.
        </span>
      </div>
    </AdminState>
  );
}
