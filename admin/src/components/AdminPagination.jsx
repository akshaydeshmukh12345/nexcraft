import { ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "./ui";

export default function AdminPagination({
  page = 1,
  pages = 1,
  total = 0,
  onChange,
  disabled = false,
}) {
  const safePages = Math.max(1, pages || 1);

  return (
    <div className="pagination">
      <span className="pagination-meta">
        {total.toLocaleString("en-GB")} total · page {page} of {safePages}
      </span>
      <div className="pagination-actions">
        <Button
          variant="ghost"
          size="sm"
          icon={ChevronLeft}
          onClick={() => onChange?.(page - 1)}
          disabled={disabled || page <= 1}
        >
          Previous
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onChange?.(page + 1)}
          disabled={disabled || page >= safePages}
        >
          Next
          <ChevronRight size={14} aria-hidden="true" />
        </Button>
      </div>
    </div>
  );
}
