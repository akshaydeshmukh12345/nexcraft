import { useCallback, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Database,
  GaugeCircle,
  Globe2,
  Inbox,
  Mail,
  MousePointerClick,
  RefreshCw,
  Search,
  TrendingUp,
} from "lucide-react";

import { adminApi } from "../api";
import useAdminData from "../hooks/useAdminData";
import {
  AdminState,
  Button,
  EmptyState,
  Kpi,
  PageHeader,
  Panel,
  Segmented,
  StatusPill,
} from "../components";
import { ENQUIRY_STAGES } from "../constants";
import { percent } from "../format";

const WINDOWS = [
  { id: "7", label: "7 days" },
  { id: "14", label: "14 days" },
];

function trendWindow(trend, days) {
  const rows = [...(trend || [])].sort((a, b) => (a.date < b.date ? -1 : 1));
  return rows.slice(-days);
}

export default function AnalyticsPage() {
  const [range, setRange] = useState("14");
  const loader = useCallback(() => adminApi.stats(), []);
  const { data, loading, refreshing, error, reload } = useAdminData(loader);

  const stats = data?.data || {};
  const totalEnquiries = stats.totalEnquiries ?? 0;
  const wonEnquiries = stats.wonEnquiries ?? stats.enquiriesByStatus?.won ?? 0;
  const newContacts = stats.newContacts ?? 0;
  const totalContacts = stats.totalContacts ?? 0;
  const counts = stats.enquiriesByStatus || {};

  const trend = useMemo(
    () => trendWindow(stats.enquiryTrend, Number(range)),
    [stats.enquiryTrend, range],
  );
  const trendMax = Math.max(
    ...trend.map((day) => Math.max(day.enquiries || 0, day.contacts || 0)),
    1,
  );
  const hasTrend = trend.some((day) => day.enquiries || day.contacts);
  const trendTotal = trend.reduce(
    (sum, day) => sum + (day.enquiries || 0) + (day.contacts || 0),
    0,
  );

  const funnelStages = ENQUIRY_STAGES.filter((stage) => stage.id !== "lost");
  const funnelMax = Math.max(
    ...funnelStages.map((stage) => counts[stage.id] || 0),
    1,
  );

  const contentTiles = [
    { label: "Portfolio live", value: `${stats.publishedProjects ?? 0}/${stats.totalProjects ?? 0}`, hint: "Published stories" },
    { label: "Testimonials live", value: `${stats.publishedTestimonials ?? 0}/${stats.totalTestimonials ?? 0}`, hint: "Approved feedback" },
    { label: "FAQs active", value: `${stats.activeFAQs ?? 0}/${stats.totalFAQs ?? 0}`, hint: "Public answers" },
    { label: "Contacts read", value: `${Math.max(0, totalContacts - newContacts)}/${totalContacts}`, hint: "Messages opened" },
  ];

  return (
    <AdminState loading={loading} error={error} onRetry={reload}>
      <PageHeader
        eyebrow="GROWTH"
        title="Signals from the studio."
        description="Everything on this dashboard is calculated from real enquiry, contact and content counts. No traffic, revenue or projection figures are invented."
        meta={
          <>
            <span>Source · dashboard stats API</span>
            <span>{range}-day window</span>
            <span>{trendTotal} tracked events in window</span>
          </>
        }
        actions={
          <>
            <Button variant="ghost" icon={RefreshCw} onClick={reload} disabled={refreshing}>
              {refreshing ? "Refreshing…" : "Refresh"}
            </Button>
            <Button to="/audit" variant="ghost" icon={GaugeCircle}>
              Website audit
            </Button>
          </>
        }
      />

      <div className="kpi-grid" style={{ marginBottom: 16 }}>
        <Kpi label="Total enquiries" value={totalEnquiries} hint="All time, real records" icon={Inbox} to="/enquiries" />
        <Kpi
          label="Won enquiries"
          value={wonEnquiries}
          hint={`${percent(wonEnquiries, totalEnquiries)}% conversion`}
          icon={TrendingUp}
          tone="emerald"
          to="/enquiries?status=won"
        />
        <Kpi
          label="Unread contacts"
          value={newContacts}
          hint={`${percent(newContacts, totalContacts)}% of all messages`}
          icon={Mail}
          tone="sky"
          to="/contacts?status=new"
        />
        <Kpi
          label="Content live"
          value={`${(stats.publishedProjects ?? 0) + (stats.publishedTestimonials ?? 0) + (stats.activeFAQs ?? 0)}`}
          hint="Published across content modules"
          icon={Globe2}
          tone="gold"
          to="/portfolio"
        />
      </div>

      <div className="analytics-layout">
        <Panel
          title="Enquiry and contact volume"
          description="Daily counts from the dashboard endpoint. Bars are scaled to the busiest day in the selected window."
          actions={
            <div className="range-row">
              <Segmented
                label="Date window"
                value={range}
                onChange={setRange}
                options={WINDOWS}
              />
            </div>
          }
        >
          <div className="trend-legend" style={{ marginBottom: 10 }}>
            <span>
              <i className="trend-dot" aria-hidden="true" /> Enquiries
            </span>
            <span>
              <i className="trend-dot trend-dot--alt" aria-hidden="true" /> Contacts
            </span>
          </div>

          {!hasTrend ? (
            <div className="chart-empty">
              <div className="chart-empty-bars" aria-hidden="true">
                {Array.from({ length: Number(range) }).map((_, index) => (
                  <span key={index} style={{ height: `${18 + (index % 4) * 12}%` }} />
                ))}
              </div>
              <p>
                <strong>No activity in this window</strong>
                The chart fills with real daily counts as enquiries and contact
                messages arrive.
              </p>
            </div>
          ) : (
            <div className="trend-wrap">
              <div className="trend-chart" role="img" aria-label={`Enquiries and contacts across the last ${range} days`}>
                {trend.map((day, index) => (
                  <div className="trend-col" key={day.date}>
                    <div className="trend-bars">
                      <span
                        className="trend-bar"
                        style={{ height: `${((day.enquiries || 0) / trendMax) * 100}%` }}
                        title={`${day.enquiries || 0} enquiries on ${day.date}`}
                      />
                      <span
                        className="trend-bar trend-bar--alt"
                        style={{ height: `${((day.contacts || 0) / trendMax) * 100}%` }}
                        title={`${day.contacts || 0} contacts on ${day.date}`}
                      />
                    </div>
                    <span className="trend-label">
                      {index % 2 === 0 ? day.date?.slice(5) : ""}
                    </span>
                  </div>
                ))}
              </div>
              <p className="subtle" style={{ margin: 0 }}>
                The dashboard endpoint supplies the latest 14 days. Selecting 7 days
                trims the same real series; no rolling average is invented.
              </p>
            </div>
          )}
        </Panel>

        <div className="dash-grid">
          <Panel
            title="Enquiry funnel"
            description="Live stage distribution. Lost enquiries are excluded from the funnel shape."
            footer={
              <Link to="/enquiries" className="text-link">
                Open the CRM <ArrowUpRight size={12} aria-hidden="true" />
              </Link>
            }
          >
            {totalEnquiries === 0 ? (
              <EmptyState
                icon={Inbox}
                title="No pipeline data yet"
                description="Once the public enquiry form receives a submission, the funnel will populate from real records."
                compact
              />
            ) : (
              <div className="funnel">
                {funnelStages.map((stage) => {
                  const value = counts[stage.id] || 0;
                  return (
                    <div className="funnel-step" key={stage.id}>
                      <span className="funnel-label">{stage.label}</span>
                      <span className="funnel-track">
                        <span
                          className={`funnel-fill${stage.id === "won" ? " funnel-fill--emerald" : ""}`}
                          style={{ width: `${value > 0 ? Math.max((value / funnelMax) * 100, 4) : 0}%` }}
                        />
                      </span>
                      <span className="funnel-value">{value} · {percent(value, totalEnquiries)}%</span>
                    </div>
                  );
                })}
              </div>
            )}
            <p className="analytics-note">
              No deal value is shown because enquiry pricing is not stored on the
              record. Conversion is the only reliable ratio available.
            </p>
          </Panel>

          <Panel title="Content performance" description="Published against total records for each content module.">
            <div className="stat-tile-grid" style={{ gridTemplateColumns: "repeat(2, minmax(0, 1fr))" }}>
              {contentTiles.map((tile) => (
                <div className="stat-tile" key={tile.label}>
                  <span>{tile.label}</span>
                  <strong>{tile.value}</strong>
                  <em>{tile.hint}</em>
                </div>
              ))}
            </div>
            <div className="divider" style={{ margin: "14px 0 10px" }} />
            <p className="subtle" style={{ margin: 0 }}>
              Drafts and hidden items never reach the public website. Counts here come
              straight from the content collections.
            </p>
          </Panel>
        </div>

        <div className="dash-grid dash-grid--even">
          <Panel
            title="Traffic and acquisition"
            description="Website analytics are not connected to this console."
            actions={<StatusPill status="slate" label="Not connected" />}
          >
            <EmptyState
              icon={MousePointerClick}
              title="No website analytics source"
              description="Pageviews, sessions and acquisition channels need a real analytics provider. This console does not fabricate them."
              action={
                <Button to="/settings" variant="ghost" size="sm">
                  Review website settings
                </Button>
              }
              compact
            />
          </Panel>

          <Panel
            title="Search performance"
            description="Search Console and keyword data are not connected."
            actions={<StatusPill status="slate" label="Not connected" />}
          >
            <EmptyState
              icon={Search}
              title="No search data source"
              description="Impressions, rankings and query data require Search Console access. Manual website audits remain available in the meantime."
              action={
                <Button to="/audit" variant="ghost" size="sm" icon={GaugeCircle}>
                  Record a manual audit
                </Button>
              }
              compact
            />
          </Panel>
        </div>

        <div className="local-banner">
          <Database size={16} aria-hidden="true" />
          <span>
            <strong>Real data only.</strong> This page reads the existing dashboard
            stats endpoint. It does not call Google Analytics, Search Console or any
            paid service, and it never invents a chart.
          </span>
        </div>
      </div>
    </AdminState>
  );
}
