const TOKEN_KEY = "nexcraft_admin_token";
const USER_KEY = "nexcraft_admin_user";

export function getToken() {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

export function getAdminUser() {
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveSession({ token, admin }) {
  try {
    localStorage.setItem(TOKEN_KEY, token);
    if (admin) {
      localStorage.setItem(USER_KEY, JSON.stringify(admin));
    }
  } catch {
    // Storage can be unavailable in private mode; the session stays in memory only.
  }
}

export function clearSession() {
  try {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  } catch {
    // Ignore storage failures.
  }
}
