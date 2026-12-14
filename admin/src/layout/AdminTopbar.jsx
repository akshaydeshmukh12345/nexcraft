import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  Bell,
  ChevronDown,
  CheckCheck,
  Globe,
  Inbox,
  LogOut,
  Menu,
  Moon,
  Search,
  Settings,
  Sun,
  UserRound,
} from "lucide-react";

import { breadcrumbsFor } from "../navigation";
import { Avatar, IconButton } from "../components/ui";
import { PUBLIC_SITE_URL } from "./AdminSidebar";

export default function AdminTopbar({
  admin,
  notifications = [],
  theme,
  onToggleTheme,
  onOpenMenu,
  onOpenSearch,
  onLogout,
}) {
  const location = useLocation();
  const [openMenu, setOpenMenu] = useState(null);
  const actionsRef = useRef(null);
  const crumbs = breadcrumbsFor(location.pathname);

  useEffect(() => {
    setOpenMenu(null);
  }, [location.pathname]);

  useEffect(() => {
    if (!openMenu) return undefined;

    function handlePointer(event) {
      if (!actionsRef.current?.contains(event.target)) {
        setOpenMenu(null);
      }
    }

    function handleKey(event) {
      if (event.key === "Escape") setOpenMenu(null);
    }

    document.addEventListener("mousedown", handlePointer);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handlePointer);
      document.removeEventListener("keydown", handleKey);
    };
  }, [openMenu]);

  const unread = notifications.length;

  return (
    <header className="topbar">
      <div className="topbar-left">
        <IconButton
          label="Open navigation"
          className="topbar-menu"
          onClick={onOpenMenu}
        >
          <Menu size={18} />
        </IconButton>

        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <NavLink to="/" aria-label="Overview">
            <Globe size={14} aria-hidden="true" />
          </NavLink>
          {crumbs.map((crumb, index) => (
            <span className="crumb" key={`${crumb.to}-${index}`}>
              <span className="crumb-separator" aria-hidden="true">
                /
              </span>
              {index === crumbs.length - 1 ? (
                <span className="crumb-current" aria-current="page">
                  {crumb.label}
                </span>
              ) : (
                <Link to={crumb.to}>{crumb.label}</Link>
              )}
            </span>
          ))}
        </nav>
      </div>

      <div className="topbar-right" ref={actionsRef}>
        <button
          type="button"
          className="topbar-search"
          onClick={onOpenSearch}
          aria-label="Search the console"
        >
          <Search size={15} aria-hidden="true" />
          <span>Search console</span>
          <kbd>Ctrl K</kbd>
        </button>

        <IconButton
          label={theme === "dim" ? "Use light theme" : "Use dim theme"}
          onClick={onToggleTheme}
        >
          {theme === "dim" ? <Sun size={17} /> : <Moon size={17} />}
        </IconButton>

        <div className="menu-wrap">
          <button
            type="button"
            className="icon-button notification-trigger"
            aria-label={`Notifications${unread ? `, ${unread} unread` : ""}`}
            aria-expanded={openMenu === "notifications"}
            onClick={() =>
              setOpenMenu((current) =>
                current === "notifications" ? null : "notifications",
              )
            }
          >
            <Bell size={17} />
            {unread > 0 && <span className="notification-dot" />}
          </button>

          {openMenu === "notifications" && (
            <div className="menu-panel menu-panel--notifications" role="menu">
              <header className="menu-panel-head">
                <div>
                  <strong>Notifications</strong>
                  <span>
                    {unread
                      ? `${unread} item${unread === 1 ? "" : "s"} need attention`
                      : "Everything is handled"}
                  </span>
                </div>
                <CheckCheck size={16} aria-hidden="true" />
              </header>

              <div className="menu-panel-body">
                {unread === 0 ? (
                  <div className="menu-empty">
                    <span className="menu-empty-icon">
                      <CheckCheck size={18} />
                    </span>
                    <strong>You're all caught up</strong>
                    <p>New enquiries, follow-ups and approvals will appear here.</p>
                  </div>
                ) : (
                  notifications.map((item) => {
                    const Icon = item.icon || Inbox;
                    return (
                      <Link
                        key={item.id}
                        to={item.to}
                        className="notification-item"
                        onClick={() => setOpenMenu(null)}
                      >
                        <span className={`notification-icon notification-icon--${item.tone || "gold"}`}>
                          <Icon size={15} aria-hidden="true" />
                        </span>
                        <span>
                          <strong>{item.title}</strong>
                          <em>{item.body}</em>
                        </span>
                      </Link>
                    );
                  })
                )}
              </div>

              <footer className="menu-panel-foot">
                <Link to="/" onClick={() => setOpenMenu(null)}>
                  Open overview
                </Link>
              </footer>
            </div>
          )}
        </div>

        <div className="menu-wrap">
          <button
            type="button"
            className="profile-trigger"
            aria-label="Account menu"
            aria-expanded={openMenu === "profile"}
            onClick={() =>
              setOpenMenu((current) =>
                current === "profile" ? null : "profile",
              )
            }
          >
            <Avatar name={admin?.name || admin?.email || "Administrator"} size="sm" />
            <span className="profile-copy">
              <strong>{admin?.name || "Administrator"}</strong>
              <em>Studio admin</em>
            </span>
            <ChevronDown size={14} aria-hidden="true" />
          </button>

          {openMenu === "profile" && (
            <div className="menu-panel menu-panel--profile" role="menu">
              <header className="menu-panel-head menu-panel-head--profile">
                <Avatar name={admin?.name || admin?.email || "Administrator"} />
                <div>
                  <strong>{admin?.name || "Administrator"}</strong>
                  <span>{admin?.email || "Signed in"}</span>
                </div>
              </header>

              <div className="menu-links">
                <Link to="/settings" onClick={() => setOpenMenu(null)}>
                  <UserRound size={15} aria-hidden="true" />
                  Admin profile
                </Link>
                <Link to="/settings" onClick={() => setOpenMenu(null)}>
                  <Settings size={15} aria-hidden="true" />
                  Console settings
                </Link>
                <a
                  href={PUBLIC_SITE_URL}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setOpenMenu(null)}
                >
                  <Globe size={15} aria-hidden="true" />
                  View public site
                </a>
              </div>

              <div className="menu-links menu-links--footer">
                <button type="button" onClick={onLogout}>
                  <LogOut size={15} aria-hidden="true" />
                  Sign out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
