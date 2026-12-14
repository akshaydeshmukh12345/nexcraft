import { useCallback, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarClock,
  FolderKanban,
  GaugeCircle,
  Globe2,
  HelpCircle,
  Image,
  Inbox,
  Mail,
  MessageSquareQuote,
  RefreshCw,
  Sparkles,
  Users,
  UsersRound,
} from "lucide-react";

import { adminApi } from "../api";
import useAdminData from "../hooks/useAdminData";
import {
  AdminState,
  Button,
  EmptyState,
  Kpi,
  LocalBadge,
  PageHeader,
  Panel,
  Progress,
  StatusPill,
} from "../components";
import { ENQUIRY_STAGES, PROJECT_STAGES, findStage, todayISO } from "../constants";
import { formatDate, formatRelative, percent } from "../format";
import { useWorkspace } from "../workspace";

function PipelineRow({ stage, count, max, total }) {
  const share = percent(count, total);
  return (
    <Link to={`/enquiries?status=${stage.id}`} className="pipeline-row">
      <span className="pipeline-label">
        <span
          className={`pill pill--${stage.tone}`}
          style={{ padding: 0, background: "transparent" }}
        >
          <span className="pill-dot" aria-hidden="true" />
        </span>
        {stage.label}
      </span>
      <span className="pipeline-track" aria-hidden="true">
        <span
          className={`pipeline-fill pipeline-fill--${stage.tone}`}
          style={{ width: `${count > 0 ? Math.max((count / max) * 100, 5) : 0}%` }}
        />
      </span>
      <span className="pipeline-count">
        <strong>{count}</strong>
        <span>{share}%</span>
      </span>
    </Link>
  );
}

function AttentionGroup({ title, items, empty, icon: Icon }) {
  return (
    <div>
      <h3 className="section-title section-title--eyebrow">{title}</h3>
      {items.length === 0 ? (
        <p className="subtle" style={{ margin: "0 0 14px" }}>
          {empty}
        </p>
      ) : (
        <ul className="followup-list" style={{ marginBottom: 14 }}>
          {items.map((item) => (
            <li className="followup-item" key={item.id}>
              <span className="activity-icon">
                <Icon size={15} aria-hidden="true" />
              </span>
              <div className="followup-body">
                <strong>{item.title}</strong>
                <span>{item.meta}</span>
              </div>
              <Link to={item.to} className="text-link">
                Open
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function OverviewPage() {
  const statsLoader = useCallback(() => adminApi.stats(), []);
  const { data, loading, refreshing, error, reload } = useAdminData(statsLoader);
  const { projects, clients, team, audits, enquiryMeta } = useWorkspace();
  const stats = data?.data || {};
  const today = todayISO();

  const totalEnquiries = stats.totalEnquiries ?? 0;
  const newEnquiries = stats.newEnquiries ?? stats.enquiriesByStatus?.new ?? 0;
  const wonEnquiries = stats.wonEnquiries ?? stats.enquiriesByStatus?.won ?? 0;
  const newContacts = stats.newContacts ?? 0;
  const trend = stats.enquiryTrend || [];

  const counts = stats.enquiriesByStatus || {};
  const maxCount = Math.max(...ENQUIRY_STAGES.map((stage) => counts[stage.id] || 0), 1);

  const trendMax = Math.max(
    ...trend.map((day) => Math.max(day.enquiries, day.contacts)),
    1,
  );
  const hasTrend = trend.some((day) => day.enquiries || day.contacts);

  const attentionEnquiries = (stats.recentEnquiries || [])
    .filter((enquiry) => enquiry.status === "new")
    .slice(0, 4)
    .map((enquiry) => ({
      id: enquiry._id,
      title: enquiry.clientName || "Unnamed enquiry",
      meta: `${enquiry.referenceId || "No reference"} · ${formatRelative(enquiry.createdAt)}`,
      to: `/enquiries/${enquiry._id}`,
    }));

  const attentionContacts = (stats.recentContacts || [])
    .filter((contact) => contact.status === "new")
    .slice(0, 4)
    .map((contact) => ({
      id: contact._id,
      title: contact.name || "Unnamed contact",
      meta: `${contact.subject || "No subject"} · ${formatRelative(contact.createdAt)}`,
      to: "/contacts?status=new",
    }));

  const localFollowUps = useMemo(() => {
    const items = [];
    Object.entries(enquiryMeta || {}).forEach(([id, meta]) => {
      (meta.followUps || []).forEach((followUp) => {
        if (followUp.done || !followUp.date || followUp.date > today) return;
        items.push({
          id: followUp.id,
          title: followUp.title || "Enquiry follow-up",
          meta: `${formatDate(followUp.date)} · ${meta.assignee || "Unassigned"}`,
          to: `/enquiries/${id}`,
        });
      });
    });
    return items.slice(0, 4);
  }, [enquiryMeta, today]);

  const activeProjects = projects.filter(
    (project) => project.stage !== "support",
  ).length;
  const overdueProjects = projects.filter(
    (project) =>
      project.dueDate &&
      project.dueDate < today &&
      !["launch", "support"].includes(project.stage),
  ).length;

  const healthRows = [
    {
      label: "Portfolio",
      visible: stats.publishedProjects ?? 0,
      total: stats.totalProjects ?? 0,
      to: "/portfolio",
      tone: "gold",
    },
    {
      label: "Testimonials",
      visible: stats.publishedTestimonials ?? 0,
      total: stats.totalTestimonials ?? 0,
      to: "/testimonials",
      tone: "emerald",
    },
    {
      label: "FAQs",
      visible: stats.activeFAQs ?? 0,
      total: stats.totalFAQs ?? 0,
      to: "/faqs",
      tone: "sky",
    },
  ];

  return (
    <AdminState loading={loading} error={error} onRetry={reload}>
      <PageHeader
        eyebrow="STUDIO OVERVIEW"
        title="The whole studio, at a glance."
        description="Real enquiry and content data from the API, with delivery and client modules held in the local workspace until the backend phase connects."
        meta={
          <>
            <span>Updated {new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}</span>
            <span>{projects.length} local project{projects.length === 1 ? "" : "s"}</span>
            <span>{clients.length} local client{clients.length === 1 ? "" : "s"}</span>
          </>
        }
        actions={
          <>
            <Button variant="ghost" icon={RefreshCw} onClick={reload} disabled={refreshing}>
              {refreshing ? "Refreshing…" : "Refresh"}
            </Button>
            <Button to="/projects?new=1" icon={FolderKanban}>
              New project
            </Button>
          </>
        }
      />

      <div className="kpi-grid">
        <Kpi
          label="Total enquiries"
          value={totalEnquiries}
          hint="Every submission received"
          icon={Inbox}
          to="/enquiries"
        />
        <Kpi
          label="New enquiries"
          value={newEnquiries}
          hint="Waiting for first contact"
          icon={Sparkles}
          to="/enquiries?status=new"
          tone="amber"
        />
        <Kpi
          label="Unread contacts"
          value={newContacts}
          hint="Public contact form"
          icon={Mail}
          to="/contacts?status=new"
          tone="sky"
        />
        <Kpi
          label="Won enquiries"
          value={wonEnquiries}
          hint={`${percent(wonEnquiries, totalEnquiries)}% of all enquiries`}
          icon={ArrowUpRight}
          to="/enquiries?status=won"
          tone="emerald"
        />
      </div>

      <div className="dash-grid" style={{ marginTop: 16 }}>
        <Panel
          title="Enquiry pipeline"
          description="Live counts from the API across every stage."
          footer={
            <Link to="/enquiries" className="text-link">
              Open the CRM
            </Link>
          }
        >
          {totalEnquiries === 0 ? (
            <EmptyState
              icon={Inbox}
              title="No enquiries yet"
              description="When the public enquiry form sends its first submission, the pipeline will fill from real data."
              compact
            />
          ) : (
            <div className="pipeline-list">
              {ENQUIRY_STAGES.map((stage) => (
                <PipelineRow
                  key={stage.id}
                  stage={stage}
                  count={counts[stage.id] || 0}
                  max={maxCount}
                  total={totalEnquiries}
                />
              ))}
            </div>
          )}
          <div className="divider" style={{ margin: "16px 0 12px" }} />
          <p className="subtle" style={{ margin: 0 }}>
            Won share is calculated from real records only. No pipeline value is
            invented because pricing is not stored on enquiries.
          </p>
        </Panel>

        <Panel
          title="Needs attention"
          description="Fresh submissions and scheduled follow-ups."
          actions={<StatusPill status="amber" label={`${newEnquiries + newContacts} new`} />}
        >
          <AttentionGroup
            title="New enquiries"
            icon={Inbox}
            items={attentionEnquiries}
            empty="No new enquiries. Everything is handled."
          />
          <AttentionGroup
            title="Unread contacts"
            icon={Mail}
            items={attentionContacts}
            empty="No unread contact messages."
          />
          <AttentionGroup
            title="Follow-ups due"
            icon={CalendarClock}
            items={localFollowUps}
            empty="No follow-ups due in the local CRM."
          />
        </Panel>
      </div>

      <div style={{ marginTop: 16 }}>
        <Panel
          title="Last 14 days"
          description="Daily enquiry and contact volume from the dashboard API."
          actions={
            <div className="trend-legend">
              <span>
                <i className="trend-dot" aria-hidden="true" /> Enquiries
              </span>
              <span>
                <i className="trend-dot trend-dot--alt" aria-hidden="true" /> Contacts
              </span>
            </div>
          }
        >
          {!hasTrend ? (
            <EmptyState
              icon={Globe2}
              title="No activity in this window"
              description="The chart will show real daily counts as soon as enquiries or contact messages arrive."
              compact
            />
          ) : (
            <div className="trend-wrap">
              <div
                className="trend-chart"
                role="img"
                aria-label="Enquiries and contacts over the last 14 days"
              >
                {trend.map((day, index) => (
                  <div className="trend-col" key={day.date}>
                    <div className="trend-bars">
                      <span
                        className="trend-bar"
                        style={{ height: `${(day.enquiries / trendMax) * 100}%` }}
                        title={`${day.enquiries} enquiries on ${day.date}`}
                      />
                      <span
                        className="trend-bar trend-bar--alt"
                        style={{ height: `${(day.contacts / trendMax) * 100}%` }}
                        title={`${day.contacts} contacts on ${day.date}`}
                      />
                    </div>
                    <span className="trend-label">
                      {index % 2 === 0 ? day.date.slice(5) : ""}
                    </span>
                  </div>
                ))}
              </div>
              <p className="subtle" style={{ margin: 0 }}>
                Bars are scaled to the busiest day in the window. No projection or
                synthetic history is added.
              </p>
            </div>
          )}
        </Panel>
      </div>

      <div className="dash-grid dash-grid--even" style={{ marginTop: 16 }}>
        <Panel
          title="Recent enquiries"
          description="The latest submissions, newest first."
          actions={
            <Link to="/enquiries" className="text-link">
              View all
            </Link>
          }
          flush
        >
          {(stats.recentEnquiries || []).length === 0 ? (
            <div style={{ padding: 18 }}>
              <EmptyState
                icon={Inbox}
                title="No enquiries yet"
                description="New submissions will appear here with their real stage and receipt date."
                compact
              />
            </div>
          ) : (
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Client</th>
                    <th>Stage</th>
                    <th>Received</th>
                  </tr>
                </thead>
                <tbody>
                  {(stats.recentEnquiries || []).map((enquiry) => {
                    const stage = findStage(ENQUIRY_STAGES, enquiry.status);
                    return (
                      <tr key={enquiry._id}>
                        <td>
                          <Link to={`/enquiries/${enquiry._id}`} className="table-link">
                            <span className="cell-title">{enquiry.clientName}</span>
                            <span className="cell-sub">{enquiry.email}</span>
                          </Link>
                        </td>
                        <td>
                          <StatusPill status={stage.tone} label={stage.label} />
                        </td>
                        <td>{formatDate(enquiry.createdAt)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </Panel>

        <Panel
          title="Content health"
          description="Published versus total records, from real content counts."
        >
          <div className="health-list">
            {healthRows.map((row) => (
              <div className="health-row" key={row.label}>
                <div className="health-head">
                  <Link to={row.to}>{row.label}</Link>
                  <span>
                    {row.visible}/{row.total} live
                  </span>
                </div>
                <div className="health-track" aria-hidden="true">
                  <span
                    className={`health-fill health-fill--${row.tone}`}
                    style={{ width: `${percent(row.visible, row.total)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <p className="subtle" style={{ margin: "14px 0 0" }}>
            Drafts and hidden items never appear on the public website.
          </p>
        </Panel>
      </div>

      <div style={{ marginTop: 16 }}>
        <Panel
          title="Studio workspace"
          description="Delivery, client and growth modules are local to this browser for now."
          actions={<LocalBadge />}
        >
          <div className="kpi-grid">
            <Kpi
              label="Delivery projects"
              value={projects.length}
              hint={`${activeProjects} active · ${overdueProjects} overdue`}
              icon={FolderKanban}
              to="/projects"
              tone="gold"
            />
            <Kpi
              label="Clients"
              value={clients.length}
              hint={`${clients.filter((client) => client.status === "active").length} active relationships`}
              icon={Users}
              to="/clients"
              tone="emerald"
            />
            <Kpi
              label="Team"
              value={team.length}
              hint={`${team.filter((member) => member.status !== "inactive").length} available`}
              icon={UsersRound}
              to="/team"
              tone="sky"
            />
            <Kpi
              label="Audit reports"
              value={audits.length}
              hint="Manual website audit records"
              icon={GaugeCircle}
              to="/audit"
              tone="violet"
            />
          </div>

          <div className="divider" style={{ margin: "16px 0" }} />

          <div className="grid-4">
            {[
              { to: "/services", icon: Globe2, label: "Website services", hint: "Live catalogue" },
              { to: "/portfolio", icon: Image, label: "Portfolio stories", hint: `${stats.totalProjects ?? 0} records` },
              { to: "/testimonials", icon: MessageSquareQuote, label: "Client feedback", hint: `${stats.totalTestimonials ?? 0} records` },
              { to: "/faqs", icon: HelpCircle, label: "Public FAQs", hint: `${stats.totalFAQs ?? 0} records` },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <Link to={item.to} className="kpi" key={item.to}>
                  <div className="kpi-top">
                    <span className="kpi-label">{item.label}</span>
                    <span className="kpi-icon">
                      <Icon size={15} aria-hidden="true" />
                    </span>
                  </div>
                  <span className="kpi-hint">{item.hint}</span>
                  <span className="text-link" style={{ marginTop: 4 }}>
                    Open <ArrowRight size={12} aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>
        </Panel>
      </div>

      <div className="local-banner" style={{ marginTop: 16 }}>
        <Sparkles size={16} aria-hidden="true" />
        <span>
          <strong>Design preview.</strong> Projects, clients, team, audits, briefs
          and estimator outputs are stored in this browser only. No database write
          is made until the backend phase adds those endpoints.
        </span>
      </div>
    </AdminState>
  );
}
