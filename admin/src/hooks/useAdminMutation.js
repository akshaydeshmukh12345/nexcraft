import { useCallback, useState } from "react";

// Runs an admin action, exposes pending/error/success state and returns a result.
export default function useAdminMutation() {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const run = useCallback(async (task, { successMessage = "" } = {}) => {
    setPending(true);
    setError("");
    setSuccess("");

    try {
      const result = await task();

      if (successMessage) {
        setSuccess(successMessage);
      }

      return { ok: true, result };
    } catch (taskError) {
      setError(taskError.message || "Something went wrong.");
      return { ok: false };
    } finally {
      setPending(false);
    }
  }, []);

  const reset = useCallback(() => {
    setError("");
    setSuccess("");
  }, []);

  return { run, pending, error, success, reset, setError, setSuccess };
}
