import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { Check, Copy, Inbox, X } from "lucide-react";

import { initials } from "../constants";

export function Button({
  to,
  variant = "primary",
  size = "md",
  icon: Icon,
  children,
  className = "",
  type = "button",
  ...props
}) {
  const classes = [
    "button",
    `button--${variant}`,
    size === "sm" ? "button--sm" : "",
    !children ? "button--icon" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      {Icon && <Icon size={size === "sm" ? 14 : 16} aria-hidden="true" />}
      {children && <span>{children}</span>}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {content}
    </button>
  );
}

export function IconButton({ label, children, className = "", ...props }) {
  return (
    <button
      type="button"
      className={`icon-button ${className}`.trim()}
      aria-label={label}
      title={label}
      {...props}
    >
      {children}
    </button>
  );
}

export function PageHeader({ eyebrow, title, description, actions, meta }) {
  return (
    <header className="page-header">
      <div className="page-header-copy">
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1 className="page-title">{title}</h1>
        {description && <p className="page-sub">{description}</p>}
        {meta && <div className="page-meta">{meta}</div>}
      </div>
      {actions && <div className="page-actions">{actions}</div>}
    </header>
  );
}

export function Panel({
  title,
  description,
  actions,
  children,
  footer,
  flush = false,
  className = "",
  ...props
}) {
  return (
    <section className={`panel ${className}`.trim()} {...props}>
      {(title || actions) && (
        <header className="panel-head">
          <div>
            {title && <h2>{title}</h2>}
            {description && <p>{description}</p>}
          </div>
          {actions && <div className="panel-actions">{actions}</div>}
        </header>
      )}
      <div className={flush ? "panel-body panel-body--flush" : "panel-body"}>
        {children}
      </div>
      {footer && <footer className="panel-foot">{footer}</footer>}
    </section>
  );
}

export function Kpi({ label, value, hint, icon: Icon, to, tone = "default" }) {
  const Tag = to ? Link : "div";
  const props = to ? { to } : {};

  return (
    <Tag className={`kpi kpi--${tone}`} {...props}>
      <div className="kpi-top">
        <span className="kpi-label">{label}</span>
        {Icon && (
          <span className="kpi-icon">
            <Icon size={15} aria-hidden="true" />
          </span>
        )}
      </div>
      <strong className="kpi-value">{value}</strong>
      {hint && <span className="kpi-hint">{hint}</span>}
    </Tag>
  );
}

export function StatusPill({ status, label, tone }) {
  const resolvedTone = tone || status || "slate";
  return (
    <span className={`pill pill--${resolvedTone}`}>
      <span className="pill-dot" aria-hidden="true" />
      {label || status}
    </span>
  );
}

export function LocalBadge({ label = "Local workspace" }) {
  return (
    <span
      className="pill pill--slate"
      title="Stored in this browser until the backend phase connects."
    >
      <span className="pill-dot" aria-hidden="true" />
      {label}
    </span>
  );
}

export function Progress({ value = 0, tone = "gold", label }) {
  const clamped = Math.max(0, Math.min(100, Number(value) || 0));
  return (
    <div className="progress" aria-label={label || `${clamped}% complete`}>
      <span
        className={`progress-fill progress-fill--${tone}`}
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}

export function EmptyState({
  icon: Icon = Inbox,
  title,
  description,
  action,
  compact = false,
}) {
  return (
    <div className={compact ? "empty empty--compact" : "empty"}>
      <span className="empty-icon">
        <Icon size={compact ? 18 : 22} aria-hidden="true" />
      </span>
      <strong>{title}</strong>
      {description && <p>{description}</p>}
      {action && <div className="empty-action">{action}</div>}
    </div>
  );
}

export function Tabs({ tabs, value, onChange, label = "Sections" }) {
  return (
    <div className="tabs" role="tablist" aria-label={label}>
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          role="tab"
          aria-selected={value === tab.id}
          className={value === tab.id ? "tab is-active" : "tab"}
          onClick={() => onChange(tab.id)}
        >
          {tab.label}
          {tab.count !== undefined && (
            <span className="tab-count">{tab.count}</span>
          )}
        </button>
      ))}
    </div>
  );
}

export function Avatar({ name, size = "md", tone = "gold" }) {
  return (
    <span className={`avatar avatar--${size} avatar--${tone}`} aria-hidden="true">
      {initials(name)}
    </span>
  );
}

export function Field({ label, hint, required, children, className = "" }) {
  return (
    <label className={`field ${className}`.trim()}>
      {label && (
        <span className="field-label">
          {label}
          {required && <em aria-hidden="true"> *</em>}
        </span>
      )}
      {children}
      {hint && <span className="field-hint">{hint}</span>}
    </label>
  );
}

export function Segmented({ options, value, onChange, label }) {
  return (
    <div className="segmented" role="group" aria-label={label}>
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          className={value === option.id ? "segmented-item is-active" : "segmented-item"}
          onClick={() => onChange(option.id)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

export function CopyButton({ value, label = "Copy", className = "" }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return undefined;
    const timer = setTimeout(() => setCopied(false), 1600);
    return () => clearTimeout(timer);
  }, [copied]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(value || "");
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      className={`copy-button ${className}`.trim()}
      onClick={handleCopy}
      aria-label={copied ? "Copied" : `${label} ${value || ""}`}
    >
      {copied ? <Check size={13} /> : <Copy size={13} />}
      <span>{copied ? "Copied" : label}</span>
    </button>
  );
}

function useDialog(open, onClose) {
  useEffect(() => {
    if (!open) return undefined;

    function onKeyDown(event) {
      if (event.key === "Escape") onClose();
    }

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);
}

export function Modal({ open, onClose, title, description, children, footer, size }) {
  const titleId = useId();
  useDialog(open, onClose);

  if (!open) return null;

  return createPortal(
    <div className="overlay" role="presentation" onMouseDown={onClose}>
      <div
        className={`modal ${size ? `modal--${size}` : ""}`.trim()}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onMouseDown={(event) => event.stopPropagation()}
      >
        <header className="modal-head">
          <div>
            <h2 id={titleId}>{title}</h2>
            {description && <p>{description}</p>}
          </div>
          <IconButton label="Close" onClick={onClose}>
            <X size={17} />
          </IconButton>
        </header>
        <div className="modal-body">{children}</div>
        {footer && <footer className="modal-foot">{footer}</footer>}
      </div>
    </div>,
    document.body,
  );
}

export function Drawer({
  open,
  onClose,
  title,
  subtitle,
  children,
  footer,
  width = "wide",
}) {
  const titleId = useId();
  useDialog(open, onClose);

  if (!open) return null;

  return createPortal(
    <div className="overlay overlay--drawer" role="presentation" onMouseDown={onClose}>
      <aside
        className={`drawer drawer--${width}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onMouseDown={(event) => event.stopPropagation()}
      >
        <header className="drawer-head">
          <div>
            <h2 id={titleId}>{title}</h2>
            {subtitle && <p>{subtitle}</p>}
          </div>
          <IconButton label="Close" onClick={onClose}>
            <X size={18} />
          </IconButton>
        </header>
        <div className="drawer-body">{children}</div>
        {footer && <footer className="drawer-foot">{footer}</footer>}
      </aside>
    </div>,
    document.body,
  );
}

export function SkeletonPage({ rows = 3 }) {
  return (
    <div className="skeleton-page" role="status" aria-live="polite">
      <span className="visually-hidden">Loading…</span>
      <div className="skeleton skeleton--eyebrow" />
      <div className="skeleton skeleton--title" />
      <div className="skeleton-grid">
        {Array.from({ length: 4 }).map((_, index) => (
          <div className="skeleton skeleton--card" key={`card-${index}`} />
        ))}
      </div>
      <div className="skeleton skeleton--table" />
      {rows > 3 && <div className="skeleton skeleton--table" />}
    </div>
  );
}

export function Notice({ tone = "info", children, action }) {
  return (
    <div className={`notice notice--${tone}`} role={tone === "danger" ? "alert" : "status"}>
      <div>{children}</div>
      {action}
    </div>
  );
}

export function InlineMeta({ items = [] }) {
  return (
    <div className="inline-meta">
      {items.map((item) => (
        <span key={item.label}>
          <span className="inline-meta-label">{item.label}</span>
          {item.value}
        </span>
      ))}
    </div>
  );
}

export function StatRow({ label, value }) {
  return (
    <div className="stat-row">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

export function TextareaCounter({ value, max }) {
  return (
    <span className="counter">
      {value?.length || 0}/{max}
    </span>
  );
}

export function useLocalDraft(initial) {
  const [draft, setDraft] = useState(initial);
  return [draft, setDraft];
}

export function AutofocusInput(props) {
  const ref = useRef(null);
  useEffect(() => {
    ref.current?.focus();
  }, []);
  return <input ref={ref} {...props} />;
}
