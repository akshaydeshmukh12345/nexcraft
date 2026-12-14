import ApiError from "../utils/ApiError.js";
import {
  numberInRange,
  objectId,
  objectIdArray,
  oneOf,
  slugify,
  stringArray,
  text,
} from "./helpers.js";

export const SERVICE_CATEGORIES = [
  "web-development",
  "digital-marketing",
  "video-editing",
  "graphic-design",
];

function has(source, key) {
  return Object.prototype.hasOwnProperty.call(source, key);
}

function ensureNotEmpty(payload, message) {
  if (Object.keys(payload).length === 0) {
    throw ApiError.badRequest(message);
  }
  return payload;
}

// ---------------------------------------------------------------- portfolio

const PORTFOLIO_TEXT_FIELDS = [
  ["category", 100],
  ["client", 200],
  ["tagline", 300],
  ["description", 5000],
  ["targetAudience", 300],
  ["timeline", 100],
  ["budget", 100],
  ["caseStudy", 20000],
  ["heroImage", 500],
  ["metaTitle", 160],
  ["metaDescription", 320],
];

export function validatePortfolioCreate(body = {}) {
  const title = text(body.title, {
    field: "Project title",
    required: true,
    max: 200,
  });

  const payload = {
    title,
    slug: slugify(body.slug || title),
    goals: stringArray(body.goals, { field: "Goals", maxItems: 30 }) || [],
    technologies:
      stringArray(body.technologies, { field: "Technologies", maxItems: 50 }) ||
      [],
    services: objectIdArray(body.services, { field: "Services" }) || [],
    processImages:
      stringArray(body.processImages, {
        field: "Process images",
        maxItems: 20,
        maxLength: 1000,
      }) || [],
    order: numberInRange(body.order, {
      field: "Order",
      min: 0,
      max: 100000,
      fallback: 0,
    }),
  };

  for (const [field, max] of PORTFOLIO_TEXT_FIELDS) {
    payload[field] = text(body[field], { field, max });
  }

  return payload;
}

export function validatePortfolioUpdate(body = {}) {
  const payload = {};

  if (has(body, "title")) {
    payload.title = text(body.title, {
      field: "Project title",
      required: true,
      max: 200,
    });
  }

  if (has(body, "slug")) {
    payload.slug = slugify(body.slug);
  }

  for (const [field, max] of PORTFOLIO_TEXT_FIELDS) {
    if (has(body, field)) {
      payload[field] = text(body[field], { field, max });
    }
  }

  if (has(body, "goals")) {
    payload.goals =
      stringArray(body.goals, { field: "Goals", maxItems: 30 }) || [];
  }

  if (has(body, "technologies")) {
    payload.technologies =
      stringArray(body.technologies, {
        field: "Technologies",
        maxItems: 50,
      }) || [];
  }

  if (has(body, "services")) {
    payload.services = objectIdArray(body.services, { field: "Services" }) || [];
  }

  if (has(body, "processImages")) {
    payload.processImages =
      stringArray(body.processImages, {
        field: "Process images",
        maxItems: 20,
        maxLength: 1000,
      }) || [];
  }

  if (has(body, "order")) {
    payload.order = numberInRange(body.order, {
      field: "Order",
      min: 0,
      max: 100000,
      fallback: 0,
    });
  }

  return ensureNotEmpty(payload, "No valid portfolio fields were provided");
}

// -------------------------------------------------------------- testimonial

export function validateTestimonialCreate(body = {}) {
  return {
    name: text(body.name, { field: "Name", required: true, max: 200 }),
    title: text(body.title, { field: "Role", max: 200 }),
    company: text(body.company, { field: "Company", max: 200 }),
    content: text(body.content, {
      field: "Content",
      required: true,
      max: 5000,
    }),
    rating: numberInRange(body.rating, {
      field: "Rating",
      min: 1,
      max: 5,
      fallback: 5,
    }),
    project: objectId(body.project, { field: "Project" }),
    order: numberInRange(body.order, {
      field: "Order",
      min: 0,
      max: 100000,
      fallback: 0,
    }),
  };
}

export function validateTestimonialUpdate(body = {}) {
  const payload = {};

  if (has(body, "name")) {
    payload.name = text(body.name, {
      field: "Name",
      required: true,
      max: 200,
    });
  }

  if (has(body, "title")) {
    payload.title = text(body.title, { field: "Role", max: 200 });
  }

  if (has(body, "company")) {
    payload.company = text(body.company, { field: "Company", max: 200 });
  }

  if (has(body, "content")) {
    payload.content = text(body.content, {
      field: "Content",
      required: true,
      max: 5000,
    });
  }

  if (has(body, "rating")) {
    payload.rating = numberInRange(body.rating, {
      field: "Rating",
      min: 1,
      max: 5,
      fallback: 5,
    });
  }

  if (has(body, "project")) {
    payload.project = objectId(body.project, { field: "Project" });
  }

  if (has(body, "order")) {
    payload.order = numberInRange(body.order, {
      field: "Order",
      min: 0,
      max: 100000,
      fallback: 0,
    });
  }

  return ensureNotEmpty(payload, "No valid testimonial fields were provided");
}

// ---------------------------------------------------------------------- faq

export function validateFaqCreate(body = {}) {
  return {
    question: text(body.question, {
      field: "Question",
      required: true,
      max: 500,
    }),
    answer: text(body.answer, {
      field: "Answer",
      required: true,
      max: 5000,
    }),
    category: text(body.category, { field: "Category", max: 100 }),
    order: numberInRange(body.order, {
      field: "Order",
      min: 0,
      max: 100000,
      fallback: 0,
    }),
  };
}

export function validateFaqUpdate(body = {}) {
  const payload = {};

  if (has(body, "question")) {
    payload.question = text(body.question, {
      field: "Question",
      required: true,
      max: 500,
    });
  }

  if (has(body, "answer")) {
    payload.answer = text(body.answer, {
      field: "Answer",
      required: true,
      max: 5000,
    });
  }

  if (has(body, "category")) {
    payload.category = text(body.category, { field: "Category", max: 100 });
  }

  if (has(body, "order")) {
    payload.order = numberInRange(body.order, {
      field: "Order",
      min: 0,
      max: 100000,
      fallback: 0,
    });
  }

  return ensureNotEmpty(payload, "No valid FAQ fields were provided");
}

// ------------------------------------------------------------------ service

export function validateServiceCreate(body = {}) {
  const title = text(body.title, {
    field: "Service title",
    required: true,
    max: 200,
  });
  const category = oneOf(body.category, SERVICE_CATEGORIES, {
    field: "Category",
  });

  if (!category) {
    throw ApiError.badRequest("Category is required");
  }

  return {
    title,
    slug: slugify(body.slug || title),
    category,
    shortTitle: text(body.shortTitle, { field: "Short title", max: 100 }),
    description: text(body.description, {
      field: "Description",
      required: true,
      max: 5000,
    }),
    overview: text(body.overview, { field: "Overview", max: 5000 }),
    details: stringArray(body.details, { field: "Details", maxItems: 30 }) || [],
    suitableFor:
      stringArray(body.suitableFor, { field: "Suitable for", maxItems: 30 }) ||
      [],
    icon: text(body.icon, { field: "Icon", max: 100 }),
    visual: text(body.visual, { field: "Visual", max: 100 }) || "design",
    visualLabel: text(body.visualLabel, { field: "Visual label", max: 200 }),
    order: numberInRange(body.order, {
      field: "Order",
      min: 0,
      max: 100000,
      fallback: 0,
    }),
    metaTitle: text(body.metaTitle, { field: "Meta title", max: 160 }),
    metaDescription: text(body.metaDescription, {
      field: "Meta description",
      max: 320,
    }),
  };
}

export function validateServiceUpdate(body = {}) {
  const payload = {};

  if (has(body, "title")) {
    payload.title = text(body.title, {
      field: "Service title",
      required: true,
      max: 200,
    });
  }

  if (has(body, "slug")) {
    payload.slug = slugify(body.slug);
  }

  if (has(body, "category")) {
    payload.category = oneOf(body.category, SERVICE_CATEGORIES, {
      field: "Category",
    });
  }

  const simpleFields = [
    ["shortTitle", 100],
    ["description", 5000],
    ["overview", 5000],
    ["icon", 100],
    ["visual", 100],
    ["visualLabel", 200],
    ["metaTitle", 160],
    ["metaDescription", 320],
  ];

  for (const [field, max] of simpleFields) {
    if (has(body, field)) {
      payload[field] = text(body[field], { field, max });
    }
  }

  if (has(body, "details")) {
    payload.details =
      stringArray(body.details, { field: "Details", maxItems: 30 }) || [];
  }

  if (has(body, "suitableFor")) {
    payload.suitableFor =
      stringArray(body.suitableFor, { field: "Suitable for", maxItems: 30 }) ||
      [];
  }

  if (has(body, "order")) {
    payload.order = numberInRange(body.order, {
      field: "Order",
      min: 0,
      max: 100000,
      fallback: 0,
    });
  }

  return ensureNotEmpty(payload, "No valid service fields were provided");
}
