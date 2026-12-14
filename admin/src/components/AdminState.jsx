import { SkeletonPage } from "./ui";

export default function AdminState({
  loading,
  error,
  onRetry,
  empty,
  emptyMessage,
  children,
}) {
  if (loading) {
    return <SkeletonPage />;
  }

  if (error) {
    return (
      <div className="state state--error" role="alert">
        <p>{error}</p>
        {onRetry && (
          <button type="button" className="button button--ghost button--sm" onClick={onRetry}>
            Try again
          </button>
        )}
      </div>
    );
  }

  if (empty) {
    return (
      <div className="state" role="status">
        {emptyMessage || "Nothing here yet."}
      </div>
    );
  }

  return children;
}
