import { Link } from "react-router-dom";
import { RefreshCw } from "lucide-react";

import { adminApi } from "../api";
import useAdminData from "../hooks/useAdminData";
import {
  AdminBadge,
  AdminCard,
  AdminPageHeader,
  AdminState,
  AdminTable,
} from "../components";
import { formatDate } from "../format";
import StatCard from "../dashboard/StatCard";
import PipelineChart from "../dashboard/PipelineChart";
import TrendChart from "../dashboard/TrendChart";
import AttentionList from "../dashboard/AttentionList";
import ContentHealth from "../dashboard/ContentHealth";

export default function AdminDashboardPage() {
  const { data, loading, refreshing, error, reload } = useAdminData(
    adminApi.stats,
  );
  const stats = data?.data;

  const totalEnquiries = stats?.totalEnquiries ?? 0;
  const newEnquiries = stats?.newEnquiries ?? stats?.enquiriesByStatus?.new ?? 0;
  const newContacts = stats?.newContacts ?? 0;
  const wonEnquiries = stats?.wonEnquiries ?? stats?.enquiriesByStatus?.won ?? 0;

  const attentionEnquiries = (stats?.recentEnquiries || [])
    .filter((enquiry) => enquiry.status === "new")
    .slice(0, 5)
    .map((enquiry) => ({
      id: enquiry._id,
      title: enquiry.clientName || "Unnamed enquiry",
      meta: `${enquiry.referenceId || "No reference"} · ${formatDate(enquiry.createdAt)}`,
      to: "/enquiries?status=new",
    }));

  const attentionContacts = (stats?.recentContacts || [])
    .filter((contact) => contact.status === "new")
    .slice(0, 5)
    .map((contact) => ({
      id: contact._id,
      title: contact.name || "Unnamed contact",
      meta: `${contact.subject || "No subject"} · ${formatDate(contact.createdAt)}`,
      to: "/contacts?status=new",
    }));

  const healthRows = [
    {
      label: "Portfolio",
      visible: stats?.publishedProjects ?? 0,
      total: stats?.totalProjects ?? 0,
      to: "/portfolio",
      tone: "portfolio",
    },
    {
      label: "Testimonials",
      visible: stats?.publishedTestimonials ?? 0,
      total: stats?.totalTestimonials ?? 0,
      to: "/testimonials",
      tone: "testimonials",
    },
    {
      label: "FAQs",
      visible: stats?.activeFAQs ?? 0,
      total: stats?.totalFAQs ?? 0,
      to: "/faqs",
      tone: "faqs",
    },
  ];

  const recentEnquiries = stats?.recentEnquiries || [];

  return (
    <AdminState loading={loading} error={error} onRetry={reload}>
      <AdminPageHeader
        eyebrow="OVERVIEW"
        title="Studio dashboard"
        description="Enquiries, contacts and content in one place."
        actions={
          <button
            type="button"
            className="admin-button admin-button--ghost"
            onClick={reload}
            disabled={refreshing}
          >
            <RefreshCw size={15} aria-hidden="true" />
            {refreshing ? "Refreshing…" : "Refresh"}
          </button>
        }
      />

      <div className="admin-stat-grid admin-stat-grid--kpi">
        <StatCard
          label="Total enquiries"
          value={totalEnquiries}
          hint="All submissions"
          to="/enquiries"
        />
        <StatCard
          label="New enquiries"
          value={newEnquiries}
          hint="Waiting for first contact"
          to="/enquiries?status=new"
          tone="attention"
        />
        <StatCard
          label="Unread contacts"
          value={newContacts}
          hint="Contact form messages"
          to="/contacts?status=new"
          tone="attention"
        />
        <StatCard
          label="Won deals"
          value={wonEnquiries}
          hint="Closed as won"
          to="/enquiries?status=won"
          tone="success"
        />
      </div>

      <div className="admin-dashboard-grid">
        <AdminCard
          title="Enquiry pipeline"
          subtitle="Current enquiries by status."
          footer={
            <Link to="/enquiries" className="admin-text-link">
              View all enquiries
            </Link>
          }
        >
          <PipelineChart
            counts={stats?.enquiriesByStatus || {}}
            total={totalEnquiries}
          />
        </AdminCard>

        <AdminCard
          title="Needs attention"
          subtitle="New enquiries and unread contact messages."
        >
          <div className="admin-attention-group">
            <h3 className="admin-attention-title">New enquiries</h3>
            <AttentionList
              items={attentionEnquiries}
              emptyMessage="No new enquiries. Everything is handled."
            />
          </div>
          <div className="admin-attention-group">
            <h3 className="admin-attention-title">Unread contacts</h3>
            <AttentionList
              items={attentionContacts}
              emptyMessage="No unread contact messages."
            />
          </div>
        </AdminCard>
      </div>

      <AdminCard
        title="Last 14 days"
        subtitle="Daily enquiry and contact volume."
      >
        <TrendChart trend={stats?.enquiryTrend || []} />
      </AdminCard>

      <div className="admin-dashboard-grid admin-dashboard-grid--wide">
        <AdminCard
          title="Recent enquiries"
          subtitle="The latest ten submissions."
          footer={
            <Link to="/enquiries" className="admin-text-link">
              Open enquiries
            </Link>
          }
        >
          <AdminTable
            head={["Client", "Status", "Received"]}
            isEmpty={recentEnquiries.length === 0}
            emptyMessage="No enquiries have been received yet."
          >
            {recentEnquiries.map((enquiry) => (
              <tr key={enquiry._id}>
                <td>
                  <strong>{enquiry.clientName}</strong>
                  <span className="admin-subtle">{enquiry.email}</span>
                </td>
                <td>
                  <AdminBadge
                    tone={enquiry.status === "new" ? "attention" : "neutral"}
                  >
                    {enquiry.status}
                  </AdminBadge>
                </td>
                <td>{formatDate(enquiry.createdAt)}</td>
              </tr>
            ))}
          </AdminTable>
        </AdminCard>

        <AdminCard
          title="Content health"
          subtitle="Published versus total records."
        >
          <ContentHealth rows={healthRows} />
          <p className="admin-hint">
            Drafts and hidden items only appear here and in their admin lists.
          </p>
        </AdminCard>
      </div>
    </AdminState>
  );
}
