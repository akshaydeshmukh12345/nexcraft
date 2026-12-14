import { NavLink } from "react-router-dom";
import {
  ArrowUpRight,
  PanelLeftClose,
  PanelLeftOpen,
  X,
} from "lucide-react";

import { navGroups } from "../navigation";
import { getAdminUser } from "../auth";
import { hasPermission } from "../permissions";

export const PUBLIC_SITE_URL = (
  import.meta.env.VITE_PUBLIC_SITE_URL || "http://localhost:5173"
).replace(/\/$/, "");

export default function AdminSidebar({
  collapsed,
  onToggle,
  mobileOpen,
  onCloseMobile,
  badges = {},
}) {
  const admin = getAdminUser();
  const visibleGroups = navGroups
    .map((group) => ({
      ...group,
      items: group.items.filter(
        (item) => !item.requiredPermission || hasPermission(admin, item.requiredPermission),
      ),
    }))
    .filter((group) => group.items.length > 0);

  return (
    <>
      <div
        className={mobileOpen ? "sidebar-scrim is-open" : "sidebar-scrim"}
        onClick={onCloseMobile}
        aria-hidden="true"
      />

      <aside
        className={[
          "sidebar",
          collapsed ? "is-collapsed" : "",
          mobileOpen ? "is-open" : "",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        <div className="sidebar-brand">
          <NavLink to="/" className="brand" onClick={onCloseMobile}>
            <span className="brand-mark">NC</span>
            <span className="brand-copy">
              <strong>NexCraft</strong>
              <em>Studio console</em>
            </span>
          </NavLink>
          <button
            type="button"
            className="sidebar-mobile-close"
            onClick={onCloseMobile}
            aria-label="Close navigation"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="sidebar-nav" aria-label="Admin modules">
          {visibleGroups.map((group) => (
            <div className="nav-group" key={group.label}>
              <span className="nav-group-label">{group.label}</span>
              {group.items.map((item) => {
                const Icon = item.icon;
                const badge = item.badgeKey ? badges[item.badgeKey] : 0;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    onClick={onCloseMobile}
                    title={collapsed ? item.label : undefined}
                    className={({ isActive }) =>
                      isActive ? "nav-link is-active" : "nav-link"
                    }
                  >
                    <span className="nav-icon">
                      <Icon size={17} strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <span className="nav-label">{item.label}</span>
                    {badge > 0 && <span className="nav-badge">{badge}</span>}
                  </NavLink>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="sidebar-foot">
          <a
            className="sidebar-site-link"
            href={PUBLIC_SITE_URL}
            target="_blank"
            rel="noreferrer"
            title="Open the public website"
          >
            <span className="nav-icon">
              <ArrowUpRight size={17} strokeWidth={1.8} aria-hidden="true" />
            </span>
            <span className="nav-label">View website</span>
          </a>

          <button
            type="button"
            className="sidebar-collapse"
            onClick={onToggle}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? <PanelLeftOpen size={16} /> : <PanelLeftClose size={16} />}
            <span className="nav-label">Collapse</span>
          </button>
        </div>
      </aside>
    </>
  );
}
