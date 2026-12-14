export default function AdminBadge({ tone = "neutral", children }) {
  const toneClass =
    tone === "attention"
      ? "amber"
      : tone === "success"
        ? "emerald"
        : tone === "danger"
          ? "danger"
          : tone === "info"
            ? "sky"
            : "slate";

  return <span className={`pill pill--${toneClass}`}>{children}</span>;
}
