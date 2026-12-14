import { useCallback, useEffect, useRef, useState } from "react";

// Small data-loading helper for admin screens.
// `loader` must be stable (wrap it in useCallback when it reads props/state).
export default function useAdminData(loader) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);
  const hasData = useRef(false);

  useEffect(() => {
    let active = true;

    if (hasData.current) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
    setError("");

    loader()
      .then((result) => {
        if (!active) return;
        hasData.current = true;
        setData(result);
      })
      .catch((loadError) => {
        if (active) {
          setError(loadError.message || "Unable to load this screen.");
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
          setRefreshing(false);
        }
      });

    return () => {
      active = false;
    };
  }, [loader, reloadKey]);

  const reload = useCallback(() => {
    setReloadKey((key) => key + 1);
  }, []);

  return { data, loading, refreshing, error, reload };
}
