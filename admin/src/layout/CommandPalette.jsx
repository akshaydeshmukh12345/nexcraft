import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Building2,
  CornerDownLeft,
  FolderKanban,
  GaugeCircle,
  Plus,
  Search,
} from "lucide-react";

import { flatNav } from "../navigation";
import { useWorkspace } from "../workspace";

const quickActions = [
  { id: "new-project", label: "Create a project", hint: "Delivery", to: "/projects?new=1", icon: Plus },
  { id: "new-client", label: "Add a client", hint: "Directory", to: "/clients?new=1", icon: Building2 },
  { id: "new-audit", label: "Start a website audit", hint: "Growth", to: "/audit?new=1", icon: GaugeCircle },
];

export default function CommandPalette({ open, onClose }) {
  const navigate = useNavigate();
  const { projects, clients } = useWorkspace();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setActive(0);
    const timer = setTimeout(() => inputRef.current?.focus(), 40);
    return () => clearTimeout(timer);
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const sections = [];

    const modules = flatNav
      .filter(
        (item) =>
          !q ||
          item.label.toLowerCase().includes(q) ||
          item.group.toLowerCase().includes(q),
      )
      .map((item) => ({
        id: `nav-${item.to}`,
        label: item.label,
        hint: item.group,
        to: item.to,
        icon: item.icon,
        type: "Module",
      }));

    if (modules.length) {
      sections.push({ label: q ? "Modules" : "Jump to", items: modules });
    }

    if (q) {
      const actions = quickActions.filter((item) =>
        item.label.toLowerCase().includes(q),
      );
      if (actions.length) {
        sections.push({ label: "Actions", items: actions });
      }

      const projectMatches = projects
        .filter((project) => project.name?.toLowerCase().includes(q))
        .slice(0, 4)
        .map((project) => ({
          id: `project-${project.id}`,
          label: project.name,
          hint: project.client || "Project",
          to: `/projects/${project.id}`,
          icon: FolderKanban,
          type: "Project",
        }));

      if (projectMatches.length) {
        sections.push({ label: "Local projects", items: projectMatches });
      }

      const clientMatches = clients
        .filter(
          (client) =>
            client.name?.toLowerCase().includes(q) ||
            client.company?.toLowerCase().includes(q),
        )
        .slice(0, 4)
        .map((client) => ({
          id: `client-${client.id}`,
          label: client.name,
          hint: client.company || "Client",
          to: `/clients/${client.id}`,
          icon: Building2,
          type: "Client",
        }));

      if (clientMatches.length) {
        sections.push({ label: "Local clients", items: clientMatches });
      }
    }

    return sections;
  }, [query, projects, clients]);

  const flatResults = results.flatMap((section) => section.items);

  useEffect(() => {
    setActive(0);
  }, [query]);

  if (!open) return null;

  function go(to) {
    onClose();
    navigate(to);
  }

  function handleKeyDown(event) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((current) => Math.min(flatResults.length - 1, current + 1));
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((current) => Math.max(0, current - 1));
    }
    if (event.key === "Enter" && flatResults[active]) {
      event.preventDefault();
      go(flatResults[active].to);
    }
    if (event.key === "Escape") {
      onClose();
    }
  }

  let runningIndex = -1;

  return createPortal(
    <div className="command-overlay" role="presentation" onMouseDown={onClose}>
      <div
        className="command"
        role="dialog"
        aria-modal="true"
        aria-label="Search the console"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="command-search">
          <Search size={17} aria-hidden="true" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Search modules, projects, clients…"
            aria-label="Search"
          />
          <kbd>Esc</kbd>
        </div>

        <div className="command-results">
          {results.length === 0 && (
            <p className="command-empty">
              No matches. Try a module name such as “Enquiries” or “Settings”.
            </p>
          )}

          {results.map((section) => (
            <div className="command-group" key={section.label}>
              <span className="command-group-label">{section.label}</span>
              {section.items.map((item) => {
                runningIndex += 1;
                const index = runningIndex;
                const Icon = item.icon || ArrowRight;
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={
                      active === index ? "command-item is-active" : "command-item"
                    }
                    onMouseEnter={() => setActive(index)}
                    onClick={() => go(item.to)}
                  >
                    <span className="command-item-icon">
                      <Icon size={15} aria-hidden="true" />
                    </span>
                    <span className="command-item-copy">
                      <strong>{item.label}</strong>
                      <span>{item.hint}</span>
                    </span>
                    {active === index ? (
                      <CornerDownLeft size={14} aria-hidden="true" />
                    ) : (
                      <span className="command-item-type">{item.type}</span>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        <footer className="command-foot">
          <span>
            <kbd>↑</kbd> <kbd>↓</kbd> to navigate
          </span>
          <span>
            <kbd>↵</kbd> to open
          </span>
          <span className="command-foot-brand">NexCraft console</span>
        </footer>
      </div>
    </div>,
    document.body,
  );
}
