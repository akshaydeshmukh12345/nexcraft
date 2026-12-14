import { useEffect, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";

import { adminApi } from "./api";
import { clearSession, getAdminUser, getToken, saveSession } from "./auth";
import RouteLoading from "./components/RouteLoading";

export default function RequireAdmin({ children }) {
  const location = useLocation();
  const [sessionState, setSessionState] = useState(() =>
    getToken() ? "checking" : "missing",
  );
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const token = getToken();
    if (!token) {
      setSessionState("missing");
      return undefined;
    }

    const cachedAccount = getAdminUser();
    if (cachedAccount?.status && cachedAccount.status !== "active") {
      clearSession();
      setSessionState("missing");
      return undefined;
    }

    let active = true;
    setSessionState("checking");
    adminApi
      .me()
      .then((result) => {
        if (!active) return;
        saveSession({ token, admin: result.data });
        setSessionState("active");
      })
      .catch(() => {
        if (!active) return;
        if (!getToken()) {
          setSessionState("missing");
          return;
        }
        // Keep a cached session visible during temporary API outages. The
        // backend still enforces every permission on subsequent requests.
        if (getAdminUser()) setSessionState("active");
        else setSessionState("unavailable");
      });

    return () => {
      active = false;
    };
  }, [attempt]);

  if (!getToken() || sessionState === "missing") {
    return <Navigate to="/login" replace state={{ from: `${location.pathname}${location.search}` }} />;
  }

  if (sessionState === "checking") return <RouteLoading />;

  if (sessionState === "unavailable") {
    return (
      <div className="state state--error" role="alert">
        <p>Unable to verify this admin session. Check the API connection and try again.</p>
        <button type="button" className="button button--ghost button--sm" onClick={() => setAttempt((value) => value + 1)}>
          Try again
        </button>
      </div>
    );
  }

  return children;
}
