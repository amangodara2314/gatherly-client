export const LANDING_PAGE_TEMPLATES = [
  {
    id: "classic",
    name: "Classic",
    description: "A balanced event page with a familiar, clear hierarchy.",
  },
  {
    id: "modern",
    name: "Modern",
    description: "A bold, image-led layout with contemporary event details.",
  },
  {
    id: "elegant",
    name: "Elegant",
    description: "An editorial presentation with refined typography and space.",
  },
];

export const LANDING_PAGE_FONTS = [
  "Inter",
  "Poppins",
  "Playfair Display",
  "Roboto Slab",
];

export const LANDING_PAGE_SECTIONS = [
  { type: "hero", name: "Hero", description: "The opening story and primary action." },
  { type: "about", name: "About", description: "Explain what guests can expect." },
  { type: "highlights", name: "Highlights", description: "Show key reasons to attend." },
  { type: "schedule", name: "Schedule", description: "Share the event agenda." },
  { type: "speakers", name: "Speakers", description: "Introduce speakers and guests." },
  { type: "sponsors", name: "Sponsors", description: "Recognize event sponsors." },
  { type: "venue", name: "Venue", description: "Help guests find and reach the venue." },
  { type: "faqs", name: "FAQs", description: "Answer common attendee questions." },
  { type: "contact", name: "Contact", description: "Share ways to reach the event team." },
];

const SECTION_DEFAULTS = {
  hero: { heading: "", subheading: "", ctaText: "Register Now" },
  about: { title: "About the Event", body: "" },
  highlights: { title: "Highlights", items: [] },
  schedule: { title: "Event Schedule", items: [] },
  speakers: { title: "Speakers & Guests", items: [] },
  sponsors: { title: "Sponsors", items: [] },
  venue: { title: "Venue Details", address: "", mapLink: "", directions: "" },
  faqs: { title: "FAQs", items: [] },
  contact: { title: "Contact Us", email: "", phone: "", note: "" },
};

let draftSequence = 0;

export function createLandingPageSection(type) {
  const defaults = SECTION_DEFAULTS[type];
  if (!defaults) throw new Error(`Unsupported landing-page section: ${type}`);

  return {
    _draftKey: `draft-${Date.now()}-${++draftSequence}`,
    type,
    enabled: true,
    data: {
      ...defaults,
      ...(Array.isArray(defaults.items) ? { items: [] } : {}),
    },
  };
}

export function cloneLandingPageSections(sections = []) {
  return sections.map((section) => ({
    ...section,
    data: {
      ...(section.data || {}),
      ...(Array.isArray(section.data?.items)
        ? { items: section.data.items.map((item) => ({ ...item })) }
        : {}),
    },
  }));
}

export function getLandingPageSectionKey(section) {
  return section.id || section._draftKey;
}

export function toLandingPageSectionsPayload(sections) {
  return sections.map((section) => ({
    ...(section.id ? { id: section.id } : {}),
    type: section.type,
    enabled: Boolean(section.enabled),
    data: section.data || {},
  }));
}

function stableValue(value) {
  if (Array.isArray(value)) return value.map(stableValue);
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.keys(value)
        .filter((key) => key !== "_draftKey")
        .sort()
        .map((key) => [key, stableValue(value[key])]),
    );
  }
  return value;
}

export function areLandingPageSectionsEqual(draft, saved) {
  const normalize = (sections = []) =>
    sections.map((section) => ({
      ...(section.id ? { id: section.id } : {}),
      type: section.type,
      enabled: Boolean(section.enabled),
      data: section.data || {},
    }));

  return (
    JSON.stringify(stableValue(normalize(draft))) ===
    JSON.stringify(stableValue(normalize(saved)))
  );
}

function isHttpUrl(value) {
  if (typeof value !== "string" || !value.trim()) return true;
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

function checkText(errors, path, value, maxLength, required = false) {
  if (typeof value !== "string") {
    errors.push(`${path} must be text.`);
    return;
  }
  if (required && !value.trim()) errors.push(`${path} is required.`);
  if (value.length > maxLength) {
    errors.push(`${path} must be ${maxLength} characters or fewer.`);
  }
}

function checkItems(errors, section, maxItems, requiredFields) {
  const items = section.data?.items;
  if (!Array.isArray(items)) {
    errors.push(`${section.type} items must be a list.`);
    return;
  }
  if (items.length > maxItems) {
    errors.push(`${section.type} supports up to ${maxItems} items.`);
  }

  items.forEach((item, index) => {
    for (const [field, maxLength, required] of requiredFields) {
      checkText(
        errors,
        `${section.type} item ${index + 1} ${field}`,
        item?.[field] ?? "",
        maxLength,
        required,
      );
    }
  });
}

export function validateLandingPageTheme(theme) {
  const errors = [];
  for (const [key, label] of [
    ["primaryColor", "Accent color"],
    ["backgroundColor", "Background color"],
    ["textColor", "Text color"],
  ]) {
    if (!/^#[\da-f]{6}$/i.test(theme?.[key] || "")) {
      errors.push(`${label} must use a six-digit hex color.`);
    }
  }
  if (!LANDING_PAGE_FONTS.includes(theme?.fontFamily)) {
    errors.push("Choose a supported font.");
  }
  return errors;
}

export function validateLandingPageSections(sections, eventStatus) {
  const errors = [];
  if (!Array.isArray(sections) || sections.length < 1 || sections.length > 9) {
    errors.push("Add between 1 and 9 sections.");
    return errors;
  }

  const seenTypes = new Set();
  for (const section of sections) {
    if (seenTypes.has(section.type)) {
      errors.push(`Only one ${section.type} section is allowed.`);
    }
    seenTypes.add(section.type);
  }

  const hero = sections.find((section) => section.type === "hero");
  if (!hero) errors.push("Keep a hero section on the page.");
  else if (!hero.enabled) errors.push("The hero section must stay enabled.");

  for (const section of sections) {
    const data = section.data || {};
    const prefix = LANDING_PAGE_SECTIONS.find(
      (item) => item.type === section.type,
    )?.name;
    if (!prefix) {
      errors.push(`Unsupported section type: ${section.type}.`);
      continue;
    }

    if (section.type === "hero") {
      checkText(
        errors,
        "Hero heading",
        data.heading ?? "",
        150,
        ["published", "closed"].includes(eventStatus),
      );
      checkText(errors, "Hero subheading", data.subheading ?? "", 300);
      checkText(errors, "Hero button label", data.ctaText ?? "", 40);
    } else {
      checkText(errors, `${prefix} title`, data.title ?? "", 80);
    }

    if (section.type === "about") {
      checkText(errors, "About body", data.body ?? "", 5000);
    } else if (section.type === "highlights") {
      checkItems(errors, section, 12, [
        ["title", 80, true],
        ["description", 300, false],
      ]);
    } else if (section.type === "schedule") {
      checkItems(errors, section, 40, [
        ["time", 40, false],
        ["title", 120, true],
        ["description", 500, false],
      ]);
    } else if (section.type === "speakers") {
      checkItems(errors, section, 30, [
        ["name", 100, true],
        ["role", 100, false],
        ["bio", 500, false],
      ]);
    } else if (section.type === "sponsors") {
      checkItems(errors, section, 30, [
        ["name", 100, true],
        ["tier", 40, false],
      ]);
      for (const [index, item] of (data.items || []).entries()) {
        if (!isHttpUrl(item?.websiteUrl)) {
          errors.push(`Sponsor ${index + 1} website must be an HTTP(S) URL.`);
        }
      }
    } else if (section.type === "venue") {
      checkText(errors, "Venue address", data.address ?? "", 300);
      checkText(errors, "Venue directions", data.directions ?? "", 1000);
      if (!isHttpUrl(data.mapLink)) {
        errors.push("Venue map link must be an HTTP(S) URL.");
      }
    } else if (section.type === "faqs") {
      checkItems(errors, section, 20, [
        ["question", 200, true],
        ["answer", 1000, true],
      ]);
    } else if (section.type === "contact") {
      checkText(errors, "Contact email", data.email ?? "", 254);
      checkText(errors, "Contact phone", data.phone ?? "", 30);
      checkText(errors, "Contact note", data.note ?? "", 500);
      if (
        typeof data.email === "string" &&
        data.email &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())
      ) {
        errors.push("Contact email must be a valid email address.");
      }
      if (
        typeof data.phone === "string" &&
        data.phone &&
        !/^\+?\d{7,15}$/.test(data.phone.replace(/[\s()-]/g, ""))
      ) {
        errors.push("Contact phone must be a valid phone number.");
      }
    }
  }

  return errors;
}
