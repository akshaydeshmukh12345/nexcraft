import { useMatches } from "react-router-dom";
import PageMeta from "../components/ui/PageMeta";

// Reads the deepest route handle and applies its document metadata.
export default function RouteMeta() {
  const matches = useMatches();
  const meta = matches.reduce(
    (current, match) =>
      match.handle?.title ? match.handle : current,
    null,
  );

  if (!meta) return null;

  return <PageMeta title={meta.title} description={meta.description} />;
}
