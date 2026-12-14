export const DEFAULT_PAGE_SIZE = 20;
export const MAX_PAGE_SIZE = 100;

function toPositiveInteger(value, fallback) {
  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

// Clamps untrusted pagination input so `?limit=999999` cannot exhaust the DB.
export function getPagination(query = {}, options = {}) {
  const defaultLimit = options.defaultLimit || DEFAULT_PAGE_SIZE;
  const maxLimit = options.maxLimit || MAX_PAGE_SIZE;

  const page = toPositiveInteger(query.page, 1);
  const limit = Math.min(
    maxLimit,
    toPositiveInteger(query.limit, defaultLimit),
  );

  return { page, limit, skip: (page - 1) * limit };
}

// Same response keys the API has always returned.
export function paginationFields(total, page, limit) {
  return {
    total,
    page,
    pages: Math.ceil(total / limit),
  };
}
