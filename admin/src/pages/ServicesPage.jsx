import { useCallback, useMemo, useState } from "react";
import {
  ArrowUpRight,
  BadgeCheck,
  Briefcase,
  ExternalLink,
  Layers,
  Pencil,
  Sparkles,
} from "lucide-react";

import { adminApi } from "../api";
import useAdminData from "../hooks/useAdminData";
import {
  AdminState,
  Button,
  Drawer,
  EmptyState,
  Field,
  Kpi,
  LocalBadge,
  Notice,
  PageHeader,
  Panel,
  StatusPill,
} from "../components";
import { SERVICE_CATALOG } from "../constants";
import { formatRelative } from "../format";
import { useWorkspace } from "../workspace";

const PUBLIC_SITE = (
  import.meta.env.VITE_PUBLIC_SITE_URL || "http://localhost:5173"
).replace(/\/$/, "");

const CATEGORY_ALIAS = {
  "digital-marketing": "social-media-marketing",
};

function serviceKey(item) {
  return CATEGORY_ALIAS[item.category] || item.category || item.slug || item.id;
}

function suitableText(value, fallback) {
  if (Array.isArray(value)) return value.filter(Boolean).join(" ");
  if (typeof value === "string" && value.trim()) return value;
  return fallback;
}

function mergeCatalog(apiServices) {
  return SERVICE_CATALOG.map((base) => {
    const match = apiServices.find((service) => {
      const key = serviceKey(service);
      const slug = String(service.slug || "").toLowerCase();
      return (
        key === base.id ||
        slug === base.id ||
        service.title?.toLowerCase() === base.title.toLowerCase()
      );
    });

    if (!match) {
      return { ...base, isActive: false, remote: false, updatedAt: "" };
    }

    return {
      ...base,
      shortTitle: match.shortTitle || base.shortTitle,
      description: match.description || base.description,
      overview: match.overview || base.overview,
      details:
        Array.isArray(match.details) && match.details.length
          ? match.details
          : base.details,
      suitableFor: suitableText(match.suitableFor, base.suitableFor),
      isActive: match.isActive !== false,
      remote: true,
      updatedAt: match.updatedAt || match.createdAt || "",
    };
  });
}

export default function ServicesPage() {
  const { serviceDrafts, saveServiceDraft } = useWorkspace();
  const [selectedId, setSelectedId] = useState(null);
  const [noteDraft, setNoteDraft] = useState("");
  const [notice, setNotice] = useState("");

  const loader = useCallback(async () => {
    try {
      const result = await adminApi.services({ limit: 100 });
      return {
        services: result.data || [],
        total: result.total ?? (result.data || []).length,
        apiReady: true,
        apiError: "",
      };
    } catch (error) {
      return {
        services: [],
        total: 0,
        apiReady: false,
        apiError: error.message,
      };
    }
  }, []);

  const { data, loading, error, reload } = useAdminData(loader);
  const merged = useMemo(() => mergeCatalog(data?.services || []), [data]);
  const selected = merged.find((service) => service.id === selectedId) || null;
  const draftFor = (id) => serviceDrafts.find((draft) => draft.id === id);

  function openPreview(service) {
    setSelectedId(service.id);
    setNoteDraft(draftFor(service.id)?.notes || "");
  }

  function saveDraft() {
    if (!selected) return;
    saveServiceDraft({
      id: selected.id,
      title: selected.title,
      notes: noteDraft.trim(),
      updatedAt: new Date().toISOString(),
    });
    setNotice(`Local notes saved for ${selected.title}.`);
  }

  const liveCount = merged.filter((service) => service.isActive).length;
  const categories = new Set(SERVICE_CATALOG.map((service) => service.category));
  const draftsWithNotes = serviceDrafts.filter((draft) => draft.notes?.trim());

  return (
    <AdminState loading={loading} error={error} onRetry={reload}>
      <PageHeader
        eyebrow="CONTENT"
        title="Services the studio delivers."
        description="The live public service catalogue, mirrored from the read-only services endpoint. Content notes and draft ideas stay in this browser until a backend editor exists."
        meta={
          <>
            <span>
              {data?.apiReady
                ? `${data.total} live API service record${data.total === 1 ? "" : "s"}`
                : "Catalogue shown from the built-in reference"}
            </span>
            <span>{liveCount} of {merged.length} published</span>
            <span>{draftsWithNotes.length} local note{draftsWithNotes.length === 1 ? "" : "s"}</span>
          </>
        }
        actions={
          <>
            <Button variant="ghost" icon={ExternalLink} href={`${PUBLIC_SITE}/services`} target="_blank" rel="noreferrer">
              Public services
            </Button>
            <Button to="/estimator" icon={Sparkles}>
              Scope a project
            </Button>
          </>
        }
      />

      {!data?.apiReady && data?.apiError && (
        <div style={{ marginBottom: 14 }}>
          <Notice tone="info">
            The services endpoint could not be reached ({data.apiError}). The
            canonical public catalogue is shown below so the screen stays usable.
          </Notice>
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
        <Kpi label="Catalogue services" value={merged.length} hint="The four core offers" icon={Briefcase} />
        <Kpi
          label="Published"
          value={liveCount}
          hint="Visible on the public site"
          icon={BadgeCheck}
          tone="emerald"
          to="/services"
        />
        <Kpi label="Categories" value={categories.size} hint="Distinct service lines" icon={Layers} tone="gold" />
        <Kpi
          label="Local notes"
          value={draftsWithNotes.length}
          hint="Draft ideas in this browser"
          icon={Pencil}
          tone="violet"
        />
      </div>

      <Panel
        title="Live service catalogue"
        description="Each card reflects the public service copy. Preview the full content and keep private working notes."
        actions={<LocalBadge label="Notes are local" />}
      >
        <div className="service-grid">
          {merged.map((service) => {
            const Icon = service.icon || Briefcase;
            const draft = draftFor(service.id);
            return (
              <article className="service-card" key={service.id}>
                <div className="service-card-top">
                  <span className="service-icon">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <span className="service-number">{service.number}</span>
                </div>
                <span className="service-kicker">{service.shortTitle}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <ul className="check-list">
                  {(service.details || []).slice(0, 4).map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
                <div className="service-card-foot">
                  <StatusPill
                    status={service.isActive ? "emerald" : "slate"}
                    label={service.isActive ? "Published" : "Reference only"}
                  />
                  <button
                    type="button"
                    className="button button--plain button--sm"
                    onClick={() => openPreview(service)}
                  >
                    Preview
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </button>
                </div>
                {draft?.notes && (
                  <p className="service-draft-note">
                    Local note · {formatRelative(draft.updatedAt)}
                  </p>
                )}
              </article>
            );
          })}
        </div>
      </Panel>

      {draftsWithNotes.length > 0 && (
        <div style={{ marginTop: 16 }}>
          <Panel
            title="Local working notes"
            description="Private notes attached to services. These are never published and never sent to the API."
            actions={<LocalBadge />}
          >
            <ul className="note-list">
              {draftsWithNotes.map((draft) => (
                <li className="note-item" key={draft.id}>
                  <div className="note-head">
                    <strong>{draft.title || draft.id}</strong>
                    <span>{formatRelative(draft.updatedAt)}</span>
                  </div>
                  <p>{draft.notes}</p>
                  <div className="row" style={{ marginTop: 6 }}>
                    <button
                      type="button"
                      className="button button--plain button--sm"
                      onClick={() => {
                        const service = merged.find((item) => item.id === draft.id);
                        if (service) openPreview(service);
                      }}
                    >
                      Open service
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      )}

      <div className="local-banner" style={{ marginTop: 16 }}>
        <Briefcase size={16} aria-hidden="true" />
        <span>
          <strong>Read-only catalogue.</strong> The admin services endpoint is a read
          view, so this screen does not create or edit live services. Service content
          changes remain a backend task.
        </span>
      </div>

      <Drawer
        open={Boolean(selected)}
        onClose={() => setSelectedId(null)}
        title={selected?.title || "Service"}
        subtitle={selected?.shortTitle || "Service preview"}
        footer={
          <>
            <Button variant="ghost" onClick={() => setSelectedId(null)}>
              Close
            </Button>
            <Button to="/portfolio" variant="ghost">
              View portfolio
            </Button>
          </>
        }
      >
        {selected && (
          <>
            <div className="service-preview">
              <div className="service-preview-head">
                <span>{selected.shortTitle}</span>
                <h3>{selected.title}</h3>
                <p>{selected.description}</p>
              </div>
              <div className="service-preview-body">
                <h4>Overview</h4>
                <p>{selected.overview}</p>
                <h4 style={{ marginTop: 16 }}>What this covers</h4>
                <ul className="check-list">
                  {(selected.details || []).map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
                <h4 style={{ marginTop: 16 }}>Suitable for</h4>
                <p>{selected.suitableFor}</p>
              </div>
            </div>

            <div className="divider" style={{ margin: "18px 0" }} />

            <Field
              label="Local working notes"
              hint="Private to this browser. Not published or sent anywhere."
            >
              <textarea
                rows={5}
                value={noteDraft}
                onChange={(event) => setNoteDraft(event.target.value)}
                maxLength={2000}
                placeholder="Draft copy changes, positioning ideas, review comments…"
              />
            </Field>
            <div className="row row--between" style={{ marginTop: 10 }}>
              <span className="subtle">{noteDraft.length}/2000</span>
              <Button size="sm" onClick={saveDraft}>
                Save local note
              </Button>
            </div>

            {selected.updatedAt && (
              <p className="subtle" style={{ marginTop: 12 }}>
                Live record updated {formatRelative(selected.updatedAt)}.
              </p>
            )}
          </>
        )}
      </Drawer>
    </AdminState>
  );
}
