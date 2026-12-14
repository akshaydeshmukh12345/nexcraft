// Frontend-only workspace store for modules that do not have backend
// endpoints yet. Everything here stays in this browser; nothing is sent to
// the API. The console labels these records as local until the backend phase.

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const STORAGE_KEY = "nexcraft_admin_workspace_v1";

function uid(prefix = "id") {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return `${prefix}_${crypto.randomUUID()}`;
  }
  return `${prefix}_${Date.now().toString(36)}${Math.random()
    .toString(36)
    .slice(2, 8)}`;
}

export function localRecordId(prefix) {
  return uid(prefix);
}

const EMPTY_WORKSPACE = {
  projects: [],
  clients: [],
  team: [],
  enquiryMeta: {},
  enquiryEdits: {},
  portfolioMeta: {},
  testimonialMeta: {},
  serviceDrafts: [],
  audits: [],
  brief: null,
  settings: {
    profile: { name: "", title: "", phone: "" },
    preferences: { theme: "light", density: "comfortable" },
    notifications: {
      newEnquiry: true,
      followUp: true,
      contentApproval: true,
      weeklyDigest: false,
    },
    website: {
      siteName: "NexCraft",
      supportEmail: "",
      bookingUrl: "",
      maintenanceMode: false,
    },
    permissions: null,
  },
};

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function mergeStored(stored) {
  const base = clone(EMPTY_WORKSPACE);
  if (!stored || typeof stored !== "object") return base;

  return {
    ...base,
    ...stored,
    settings: {
      ...base.settings,
      ...(stored.settings || {}),
      profile: { ...base.settings.profile, ...(stored.settings?.profile || {}) },
      preferences: {
        ...base.settings.preferences,
        ...(stored.settings?.preferences || {}),
      },
      notifications: {
        ...base.settings.notifications,
        ...(stored.settings?.notifications || {}),
      },
      website: {
        ...base.settings.website,
        ...(stored.settings?.website || {}),
      },
    },
  };
}

function loadWorkspace() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? mergeStored(JSON.parse(raw)) : clone(EMPTY_WORKSPACE);
  } catch {
    return clone(EMPTY_WORKSPACE);
  }
}

function activity(text, type = "update") {
  return { id: uid("act"), text, type, at: new Date().toISOString() };
}

const WorkspaceContext = createContext(null);

export function WorkspaceProvider({ children }) {
  const [workspace, setWorkspace] = useState(loadWorkspace);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(workspace));
    } catch {
      // Storage can be unavailable; the session still works in memory.
    }
  }, [workspace]);

  // Apply theme and density to the document so every screen (including the
  // login page) follows the saved console preference.
  useEffect(() => {
    const { theme, density } = workspace.settings.preferences;
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const apply = () => {
      const resolved =
        theme === "system" ? (media.matches ? "dim" : "light") : theme;
      document.documentElement.dataset.theme = resolved;
    };
    apply();
    media.addEventListener("change", apply);
    document.documentElement.dataset.density = density;
    return () => media.removeEventListener("change", apply);
  }, [workspace.settings.preferences]);

  const update = useCallback((producer) => {
    setWorkspace((current) => producer(current));
  }, []);

  const actions = useMemo(() => {
    const stamp = () => new Date().toISOString();

    return {
      addProject(payload) {
        const project = {
          id: uid("prj"),
          archived: false,
          progress: 0,
          milestones: [],
          tasks: [],
          deliverables: [],
          team: [],
          files: [],
          approvals: [],
          feedback: [],
          notes: "",
          scope: "",
          ...payload,
          createdAt: stamp(),
          updatedAt: stamp(),
          activity: [activity("Project created")],
        };
        update((current) => ({
          ...current,
          projects: [project, ...current.projects],
        }));
        return project;
      },

      updateProject(id, patch, note) {
        update((current) => ({
          ...current,
          projects: current.projects.map((project) =>
            project.id === id
              ? {
                  ...project,
                  ...patch,
                  updatedAt: stamp(),
                  activity: note
                    ? [activity(note), ...(project.activity || [])]
                    : project.activity || [],
                }
              : project,
          ),
        }));
      },

      toggleProjectTask(projectId, taskId) {
        update((current) => ({
          ...current,
          projects: current.projects.map((project) => {
            if (project.id !== projectId) return project;
            const tasks = (project.tasks || []).map((task) =>
              task.id === taskId ? { ...task, done: !task.done } : task,
            );
            return { ...project, tasks, updatedAt: stamp() };
          }),
        }));
      },

      addProjectTask(projectId, title) {
        update((current) => ({
          ...current,
          projects: current.projects.map((project) =>
            project.id === projectId
              ? {
                  ...project,
                  tasks: [
                    ...(project.tasks || []),
                    { id: uid("task"), title, done: false },
                  ],
                  updatedAt: stamp(),
                }
              : project,
          ),
        }));
      },

      toggleMilestone(projectId, milestoneId) {
        update((current) => ({
          ...current,
          projects: current.projects.map((project) => {
            if (project.id !== projectId) return project;
            const milestones = (project.milestones || []).map((milestone) =>
              milestone.id === milestoneId
                ? { ...milestone, done: !milestone.done }
                : milestone,
            );
            return {
              ...project,
              milestones,
              updatedAt: stamp(),
              activity: [activity("Milestone updated"), ...(project.activity || [])],
            };
          }),
        }));
      },

      addClient(payload) {
        const client = {
          id: uid("cli"),
          status: "prospect",
          notes: "",
          communications: [],
          ...payload,
          createdAt: stamp(),
          updatedAt: stamp(),
        };
        update((current) => ({
          ...current,
          clients: [client, ...current.clients],
        }));
        return client;
      },

      updateClient(id, patch) {
        update((current) => ({
          ...current,
          clients: current.clients.map((client) =>
            client.id === id
              ? { ...client, ...patch, updatedAt: stamp() }
              : client,
          ),
        }));
      },

      addClientCommunication(id, entry) {
        update((current) => ({
          ...current,
          clients: current.clients.map((client) =>
            client.id === id
              ? {
                  ...client,
                  communications: [
                    {
                      id: uid("comm"),
                      at: stamp(),
                      ...entry,
                    },
                    ...(client.communications || []),
                  ],
                  updatedAt: stamp(),
                }
              : client,
          ),
        }));
      },

      addTeamMember(payload) {
        const member = {
          id: uid("tm"),
          status: "active",
          ...payload,
          createdAt: stamp(),
        };
        update((current) => ({
          ...current,
          team: [...current.team, member],
        }));
        return member;
      },

      updateTeamMember(id, patch) {
        update((current) => ({
          ...current,
          team: current.team.map((member) =>
            member.id === id ? { ...member, ...patch } : member,
          ),
        }));
      },

      setEnquiryMeta(id, patch) {
        update((current) => {
          const existing = current.enquiryMeta[id] || {};
          return {
            ...current,
            enquiryMeta: {
              ...current.enquiryMeta,
              [id]: {
                assignee: "",
                followUpDate: "",
                followUps: [],
                statusHistory: [],
                notesLog: [],
                ...existing,
                ...patch,
              },
            },
          };
        });
      },

      addFollowUp(id, entry) {
        update((current) => {
          const existing = current.enquiryMeta[id] || { followUps: [] };
          return {
            ...current,
            enquiryMeta: {
              ...current.enquiryMeta,
              [id]: {
                ...existing,
                followUps: [
                  { id: uid("fu"), createdAt: stamp(), ...entry },
                  ...(existing.followUps || []),
                ],
                followUpDate: entry.date || existing.followUpDate || "",
              },
            },
          };
        });
      },

      recordEnquiryStatus(id, status, previous) {
        update((current) => {
          const existing = current.enquiryMeta[id] || { statusHistory: [] };
          return {
            ...current,
            enquiryMeta: {
              ...current.enquiryMeta,
              [id]: {
                ...existing,
                statusHistory: [
                  {
                    id: uid("st"),
                    from: previous || "",
                    to: status,
                    at: stamp(),
                  },
                  ...(existing.statusHistory || []),
                ],
              },
            },
          };
        });
      },

      addEnquiryNoteLog(id, body) {
        update((current) => {
          const existing = current.enquiryMeta[id] || { notesLog: [] };
          return {
            ...current,
            enquiryMeta: {
              ...current.enquiryMeta,
              [id]: {
                ...existing,
                notesLog: [
                  { id: uid("note"), body, at: stamp() },
                  ...(existing.notesLog || []),
                ],
              },
            },
          };
        });
      },

      setEnquiryEdit(id, patch) {
        update((current) => ({
          ...current,
          enquiryEdits: {
            ...current.enquiryEdits,
            [id]: { ...(current.enquiryEdits[id] || {}), ...patch },
          },
        }));
      },

      setPortfolioMeta(id, patch) {
        update((current) => ({
          ...current,
          portfolioMeta: {
            ...current.portfolioMeta,
            [id]: { ...(current.portfolioMeta[id] || {}), ...patch },
          },
        }));
      },

      setTestimonialMeta(id, patch) {
        update((current) => ({
          ...current,
          testimonialMeta: {
            ...current.testimonialMeta,
            [id]: { ...(current.testimonialMeta[id] || {}), ...patch },
          },
        }));
      },

      saveServiceDraft(draft) {
        update((current) => ({
          ...current,
          serviceDrafts: current.serviceDrafts.some((item) => item.id === draft.id)
            ? current.serviceDrafts.map((item) =>
                item.id === draft.id ? { ...item, ...draft } : item,
              )
            : [{ ...draft }, ...current.serviceDrafts],
        }));
      },

      addAudit(payload) {
        const audit = {
          id: uid("audit"),
          createdAt: stamp(),
          ...payload,
        };
        update((current) => ({
          ...current,
          audits: [audit, ...current.audits],
        }));
        return audit;
      },

      updateAudit(id, patch) {
        update((current) => ({
          ...current,
          audits: current.audits.map((audit) =>
            audit.id === id ? { ...audit, ...patch } : audit,
          ),
        }));
      },

      removeAudit(id) {
        update((current) => ({
          ...current,
          audits: current.audits.filter((audit) => audit.id !== id),
        }));
      },

      saveBrief(brief) {
        update((current) => ({
          ...current,
          brief: { ...brief, savedAt: stamp() },
        }));
      },

      resetWorkspace() {
        update(() => clone(EMPTY_WORKSPACE));
      },

      updateSettings(patch) {
        update((current) => ({
          ...current,
          settings: {
            ...current.settings,
            ...patch,
            preferences: {
              ...current.settings.preferences,
              ...(patch.preferences || {}),
            },
            notifications: {
              ...current.settings.notifications,
              ...(patch.notifications || {}),
            },
            website: {
              ...current.settings.website,
              ...(patch.website || {}),
            },
            profile: {
              ...current.settings.profile,
              ...(patch.profile || {}),
            },
          },
        }));
      },
    };
  }, [update]);

  const value = useMemo(
    () => ({ ...workspace, ...actions }),
    [workspace, actions],
  );

  return (
    <WorkspaceContext.Provider value={value}>
      {children}
    </WorkspaceContext.Provider>
  );
}

export function useWorkspace() {
  const value = useContext(WorkspaceContext);
  if (!value) {
    throw new Error("useWorkspace must be used inside WorkspaceProvider");
  }
  return value;
}

export function enquiryMetaOf(workspace, id) {
  return (
    workspace.enquiryMeta?.[id] || {
      assignee: "",
      followUpDate: "",
      followUps: [],
      statusHistory: [],
      notesLog: [],
    }
  );
}
