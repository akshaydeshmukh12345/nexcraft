import { useCallback, useMemo, useState } from "react";
import {
  BellRing,
  Building2,
  Check,
  Globe2,
  Moon,
  Palette,
  RotateCcw,
  Save,
  ShieldCheck,
  Sun,
  UserRound,
  UsersRound,
} from "lucide-react";

import {
  Avatar,
  Button,
  Field,
  LocalBadge,
  Modal,
  Notice,
  PageHeader,
  Panel,
  Segmented,
  AdminState,
  AdminTable,
} from "../components";
import { adminApi } from "../api";
import { getAdminUser } from "../auth";
import { ADMIN_PERMISSION, hasPermission } from "../permissions";
import useAdminData from "../hooks/useAdminData";
import useAdminMutation from "../hooks/useAdminMutation";
import {
  PERMISSION_AREAS,
  PERMISSION_ROLES,
  STARTER_PERMISSIONS,
} from "../constants";
import { useWorkspace } from "../workspace";

const SECTIONS = [
  { id: "profile", label: "Profile", icon: UserRound },
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "notifications", label: "Notifications", icon: BellRing },
  { id: "website", label: "Website", icon: Globe2 },
  { id: "roles", label: "Roles & access", icon: ShieldCheck },
  { id: "accounts", label: "Admin accounts", icon: UsersRound },
  { id: "danger", label: "Danger zone", icon: RotateCcw },
];

const THEMES = [
  { id: "light", label: "Ivory", swatch: "light" },
  { id: "dim", label: "Forest dim", swatch: "dim" },
  { id: "system", label: "System", swatch: "system" },
];

const NOTIFICATIONS = [
  { id: "newEnquiry", label: "New enquiry", hint: "Notify when a new enquiry arrives." },
  { id: "followUp", label: "Follow-up due", hint: "Surface scheduled CRM follow-ups." },
  { id: "contentApproval", label: "Content to review", hint: "Drafts and hidden content awaiting publish." },
  { id: "weeklyDigest", label: "Weekly digest", hint: "A summary of studio activity (local preference)." },
];

function AdminAccountsPanel({ currentAdmin }) {
  const loader = useCallback(() => adminApi.accounts(), []);
  const { data, loading, error, reload } = useAdminData(loader);
  const mutation = useAdminMutation();
  const accounts = data?.data || [];

  async function updateAccount(account, patch) {
    const result = await mutation.run(() => adminApi.updateAccount(account.id, patch), {
      successMessage: "Admin account updated.",
    });
    if (result.ok) await reload();
  }

  return (
    <AdminState loading={loading} error={error} onRetry={reload}>
      <Panel
        title="Admin accounts"
        description="Approve verified signups and manage admin access. Server-side checks protect every change."
      >
        {mutation.error && <Notice tone="danger">{mutation.error}</Notice>}
        {mutation.success && <Notice tone="success">{mutation.success}</Notice>}
        <AdminTable
          head={["Account", "Role", "Status", "Access actions"]}
          isEmpty={accounts.length === 0}
          emptyMessage="No admin accounts are available."
        >
          {accounts.map((account) => {
            const isSelf = String(account.id) === String(currentAdmin?.id);
            return (
              <tr key={account.id}>
                <td>
                  <strong>{account.name}</strong>
                  <br />
                  <span className="subtle">{account.email}</span>
                </td>
                <td>{account.role}</td>
                <td>{account.status}</td>
                <td>
                  {isSelf ? (
                    <span className="subtle">Current account</span>
                  ) : (
                    <div className="row wrap">
                      {account.role === "admin" ? (
                        <Button
                          size="sm"
                          variant="ghost"
                          disabled={mutation.pending}
                          onClick={() => updateAccount(account, { role: "superadmin" })}
                        >
                          Promote
                        </Button>
                      ) : (
                        <Button
                          size="sm"
                          variant="ghost"
                          disabled={mutation.pending}
                          onClick={() => updateAccount(account, { role: "admin" })}
                        >
                          Demote
                        </Button>
                      )}
                      {account.status === "pending" || account.status === "disabled" ? (
                        <Button
                          size="sm"
                          disabled={mutation.pending}
                          onClick={() => updateAccount(account, { status: "active" })}
                        >
                          Approve / enable
                        </Button>
                      ) : (
                        <Button
                          size="sm"
                          variant="danger"
                          disabled={mutation.pending}
                          onClick={() => updateAccount(account, { status: "disabled" })}
                        >
                          Disable
                        </Button>
                      )}
                    </div>
                  )}
                </td>
              </tr>
            );
          })}
        </AdminTable>
      </Panel>
    </AdminState>
  );
}

export default function SettingsPage() {
  const {
    settings,
    updateSettings,
    resetWorkspace,
    projects,
    clients,
    team,
    audits,
    enquiryMeta,
    brief,
    portfolioMeta,
    testimonialMeta,
    serviceDrafts,
  } = useWorkspace();
  const admin = getAdminUser();
  const canManageAccounts = hasPermission(admin, ADMIN_PERMISSION.accountsManage);
  const canManageSettings = hasPermission(admin, ADMIN_PERMISSION.settingsManage);
  const visibleSections = SECTIONS.filter(
    (item) =>
      (item.id !== "accounts" || canManageAccounts) &&
      (item.id !== "website" || canManageSettings),
  );
  const [section, setSection] = useState("profile");
  const [profile, setProfile] = useState({
    name: settings.profile?.name || admin?.name || "",
    title: settings.profile?.title || "",
    phone: settings.profile?.phone || "",
  });
  const [website, setWebsite] = useState({ ...settings.website });
  const [notice, setNotice] = useState("");
  const [confirmReset, setConfirmReset] = useState(false);

  const localCounts = useMemo(
    () => [
      ["Projects", projects.length],
      ["Clients", clients.length],
      ["Team members", team.length],
      ["Audit reports", audits.length],
      ["Enquiry CRM notes", Object.keys(enquiryMeta || {}).length],
      ["Saved briefs", brief ? 1 : 0],
      ["Portfolio notes", Object.keys(portfolioMeta || {}).length],
      ["Testimonial notes", Object.keys(testimonialMeta || {}).length],
      ["Service notes", serviceDrafts.length],
    ],
    [projects, clients, team, audits, enquiryMeta, brief, portfolioMeta, testimonialMeta, serviceDrafts],
  );
  const localTotal = localCounts.reduce((sum, [, value]) => sum + value, 0);

  function flash(message) {
    setNotice(message);
  }

  function saveProfile() {
    updateSettings({ profile });
    flash("Profile preferences saved.");
  }

  function setTheme(theme) {
    updateSettings({ preferences: { ...settings.preferences, theme } });
  }

  function setDensity(density) {
    updateSettings({ preferences: { ...settings.preferences, density } });
  }

  function toggleNotification(key) {
    updateSettings({
      notifications: {
        ...settings.notifications,
        [key]: !settings.notifications[key],
      },
    });
  }

  function saveWebsite() {
    updateSettings({ website });
    flash("Website preferences saved.");
  }

  function handleReset() {
    resetWorkspace();
    setProfile({ name: admin?.name || "", title: "", phone: "" });
    setWebsite({
      siteName: "NexCraft",
      supportEmail: "",
      bookingUrl: "",
      maintenanceMode: false,
    });
    setConfirmReset(false);
    flash("Local workspace data has been reset.");
  }

  return (
    <>
      <PageHeader
        eyebrow="SYSTEM"
        title="Settings that keep the studio consistent."
        description="Profile, appearance, notifications, website preferences and access reference. Account credentials remain managed by the existing auth system."
        meta={
          <>
            <span>Signed in as {admin?.email || "an admin"}</span>
            <span>{localTotal} local record{localTotal === 1 ? "" : "s"}</span>
          </>
        }
        actions={<LocalBadge label="Preferences are local" />}
      />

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

      <div className="settings-layout">
        <aside className="settings-aside">
          <nav className="subnav" aria-label="Settings sections">
            {visibleSections.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={section === item.id ? "subnav-link is-active" : "subnav-link"}
                  onClick={() => setSection(item.id)}
                >
                  <Icon size={15} aria-hidden="true" />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </aside>

        <div className="settings-main">
          {section === "profile" && (
            <Panel title="Studio profile" description="Displayed on internal activity and the console header.">
              <div className="profile-card">
                <Avatar name={profile.name || admin?.name || "NexCraft"} size="lg" tone="forest" />
                <div>
                  <h2>{profile.name || "Studio administrator"}</h2>
                  <p>
                    {[profile.title || admin?.role, admin?.email].filter(Boolean).join(" · ") ||
                      "Administrator"}
                  </p>
                </div>
              </div>

              <div className="form-grid" style={{ marginTop: 16 }}>
                <Field label="Display name">
                  <input
                    value={profile.name}
                    onChange={(event) => setProfile((current) => ({ ...current, name: event.target.value }))}
                    maxLength={120}
                    placeholder="Your name"
                  />
                </Field>
                <Field label="Role label">
                  <input
                    value={profile.title}
                    onChange={(event) => setProfile((current) => ({ ...current, title: event.target.value }))}
                    maxLength={120}
                    placeholder="e.g. Studio lead"
                  />
                </Field>
                <Field label="Contact number">
                  <input
                    value={profile.phone}
                    onChange={(event) => setProfile((current) => ({ ...current, phone: event.target.value }))}
                    maxLength={40}
                    placeholder="Optional"
                  />
                </Field>
                <Field label="Sign-in email" hint="Managed by the authentication system.">
                  <input value={admin?.email || ""} disabled readOnly />
                </Field>
              </div>
              <div className="form-actions" style={{ marginTop: 12 }}>
                <Button icon={Save} onClick={saveProfile}>
                  Save profile
                </Button>
              </div>
            </Panel>
          )}

          {section === "appearance" && (
            <Panel
              title="Appearance"
              description="Theme and density apply instantly across the whole console."
              actions={<LocalBadge />}
            >
              <h3 className="settings-section-title">Theme</h3>
              <p className="settings-section-sub">
                Ivory is the default studio look. Forest dim reduces glare in low light.
              </p>
              <div className="theme-choice-grid">
                {THEMES.map((theme) => (
                  <button
                    key={theme.id}
                    type="button"
                    className={settings.preferences.theme === theme.id ? "theme-choice is-active" : "theme-choice"}
                    onClick={() => setTheme(theme.id)}
                  >
                    <span className={`theme-swatch theme-swatch--${theme.swatch}`} aria-hidden="true">
                      {theme.swatch === "system" ? null : theme.swatch === "dim" ? <Moon size={10} /> : <Sun size={10} />}
                    </span>
                    {theme.label}
                    {settings.preferences.theme === theme.id && <Check size={13} aria-hidden="true" style={{ marginLeft: "auto" }} />}
                  </button>
                ))}
              </div>

              <div className="divider" style={{ margin: "18px 0" }} />

              <h3 className="settings-section-title">Density</h3>
              <p className="settings-section-sub">
                Compact tightens spacing for long working sessions.
              </p>
              <Segmented
                label="Density"
                value={settings.preferences.density}
                onChange={setDensity}
                options={[
                  { id: "comfortable", label: "Comfortable" },
                  { id: "compact", label: "Compact" },
                ]}
              />
            </Panel>
          )}

          {section === "notifications" && (
            <Panel
              title="Notifications"
              description="Preferences for in-console signals. No email is sent by this console."
              actions={<LocalBadge />}
            >
              {NOTIFICATIONS.map((item) => (
                <div className="settings-row" key={item.id}>
                  <div className="settings-row-copy">
                    <strong>{item.label}</strong>
                    <p>{item.hint}</p>
                  </div>
                  <div className="settings-row-control">
                    <button
                      type="button"
                      role="switch"
                      aria-checked={Boolean(settings.notifications[item.id])}
                      aria-label={item.label}
                      className={settings.notifications[item.id] ? "switch is-on" : "switch"}
                      onClick={() => toggleNotification(item.id)}
                    />
                  </div>
                </div>
              ))}
              <p className="subtle" style={{ margin: "10px 0 0" }}>
                These preferences shape the console only. Transactional email requires
                backend configuration.
              </p>
            </Panel>
          )}

          {section === "website" && canManageSettings && (
            <Panel
              title="Website preferences"
              description="Reference values for the public site. They are saved locally and do not alter the live website."
              actions={<LocalBadge />}
            >
              <div className="form-grid">
                <Field label="Site name">
                  <input
                    value={website.siteName}
                    onChange={(event) => setWebsite((current) => ({ ...current, siteName: event.target.value }))}
                    maxLength={120}
                  />
                </Field>
                <Field label="Support email">
                  <input
                    type="email"
                    value={website.supportEmail}
                    onChange={(event) => setWebsite((current) => ({ ...current, supportEmail: event.target.value }))}
                    placeholder="hello@nexcraft.studio"
                  />
                </Field>
                <Field label="Booking URL" className="field--full" hint="A scheduling link shown to prospective clients.">
                  <input
                    value={website.bookingUrl}
                    onChange={(event) => setWebsite((current) => ({ ...current, bookingUrl: event.target.value }))}
                    maxLength={300}
                    placeholder="https://"
                  />
                </Field>
              </div>

              <div className="divider" style={{ margin: "16px 0" }} />

              <div className="settings-row">
                <div className="settings-row-copy">
                  <strong>Maintenance notice</strong>
                  <p>
                    A local flag for planning. Toggling it does not take the public site
                    offline.
                  </p>
                </div>
                <div className="settings-row-control">
                  <button
                    type="button"
                    role="switch"
                    aria-checked={Boolean(website.maintenanceMode)}
                    aria-label="Maintenance notice"
                    className={website.maintenanceMode ? "switch is-on" : "switch"}
                    onClick={() =>
                      setWebsite((current) => ({ ...current, maintenanceMode: !current.maintenanceMode }))
                    }
                  />
                </div>
              </div>

              <div className="form-actions" style={{ marginTop: 12 }}>
                <Button icon={Save} onClick={saveWebsite}>
                  Save website preferences
                </Button>
              </div>
            </Panel>
          )}

          {section === "roles" && (
            <>
              <Panel
                title="Access reference"
                description="Permissions enforced by the backend for the existing account roles."
              >
                <div className="table-wrap">
                  <table className="permission-table">
                    <thead>
                      <tr>
                        <th>Area</th>
                        {PERMISSION_ROLES.map((role) => (
                          <th key={role.id}>{role.label}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {PERMISSION_AREAS.map((area) => (
                        <tr key={area.id}>
                          <td>{area.label}</td>
                          {PERMISSION_ROLES.map((role) => {
                            const level = STARTER_PERMISSIONS[role.id][area.id] || "none";
                            return (
                              <td key={role.id}>
                                <span className={`permission-cell permission-cell--${level}`}>
                                  {level}
                                </span>
                              </td>
                            );
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Panel>

              <Panel title="Role definitions" description="How each role is intended to operate.">
                <div className="role-cards">
                  {PERMISSION_ROLES.map((role) => (
                    <div className="role-card" key={role.id}>
                      <strong>{role.label}</strong>
                      <span>{role.hint}</span>
                    </div>
                  ))}
                </div>
                <p className="subtle" style={{ margin: "12px 0 0" }}>
                  Public signups remain pending until an active superadmin approves them.
                  Server checks remain authoritative.
                </p>
              </Panel>
            </>
          )}

          {section === "accounts" && canManageAccounts && (
            <AdminAccountsPanel currentAdmin={admin} />
          )}

          {section === "danger" && (
            <>
              <Panel
                title="Local workspace data"
                description="Everything below is stored only in this browser. The real API records are never touched by the reset."
              >
                <div className="kv-grid">
                  {localCounts.map(([label, value]) => (
                    <div className="kv" key={label}>
                      <span className="kv-label">{label}</span>
                      <span className="kv-value">{value}</span>
                    </div>
                  ))}
                </div>
              </Panel>

              <Panel
                className="danger-zone"
                title="Reset local workspace"
                description="Remove every local project, client, team member, audit, note and saved brief."
              >
                <p className="subtle" style={{ marginTop: 0 }}>
                  This does not delete enquiries, contacts, portfolio, testimonials, FAQs
                  or services. Those live in the database and remain untouched.
                </p>
                <Button variant="danger" icon={RotateCcw} onClick={() => setConfirmReset(true)}>
                  Reset local data
                </Button>
              </Panel>
            </>
          )}

          <div className="local-banner">
            <Building2 size={16} aria-hidden="true" />
            <span>
              <strong>Authentication stays server-side.</strong> Sign-in, tokens and
              account management continue to use the existing backend. Preferences on
              this page are a local planning layer.
            </span>
          </div>
        </div>
      </div>

      <Modal
        open={confirmReset}
        onClose={() => setConfirmReset(false)}
        title="Reset the local workspace?"
        description="This removes all local-only studio data from this browser. Database records are not affected."
        size="narrow"
        footer={
          <>
            <Button variant="ghost" onClick={() => setConfirmReset(false)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={handleReset} icon={RotateCcw}>
              Reset local data
            </Button>
          </>
        }
      >
        <p className="subtle" style={{ margin: 0 }}>
          {localTotal} local record{localTotal === 1 ? "" : "s"} will be cleared,
          including projects, clients, team members, audits, enquiry notes and the
          saved brief. This cannot be undone.
        </p>
      </Modal>
    </>
  );
}
