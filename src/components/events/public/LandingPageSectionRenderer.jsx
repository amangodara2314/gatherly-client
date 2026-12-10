import { ExternalLink } from "lucide-react";
import { isHttpUrl } from "../../../lib/publicEventUtils";

const SECTION_TITLES = {
  about: "About the event",
  highlights: "Highlights",
  schedule: "Event schedule",
  speakers: "Speakers & guests",
  sponsors: "Sponsors",
  venue: "Venue details",
  faqs: "FAQs",
  contact: "Contact",
};

function humanize(value) {
  return String(value || "")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/[_-]+/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function readableValues(item) {
  if (typeof item === "string" || typeof item === "number") {
    return [{ label: "", value: String(item) }];
  }
  if (!item || typeof item !== "object" || Array.isArray(item)) return [];

  return Object.entries(item)
    .filter(
      ([, value]) =>
        ["string", "number"].includes(typeof value) && String(value).trim(),
    )
    .map(([key, value]) => ({ label: humanize(key), value: String(value) }));
}

function SectionItems({ items }) {
  const visibleItems = Array.isArray(items) ? items : [];
  if (!visibleItems.length) return null;

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {visibleItems.map((item, index) => {
        const values = readableValues(item);
        if (!values.length) return null;
        return (
          <article
            key={item?.id || item?.key || index}
            className="rounded-xl border p-4"
            style={{
              borderColor:
                "color-mix(in srgb, var(--event-text) 12%, transparent)",
              backgroundColor:
                "color-mix(in srgb, var(--event-background) 97%, var(--event-primary))",
            }}
          >
            <dl className="flex flex-col gap-2">
              {values.map(({ label, value }, valueIndex) => (
                <div key={`${label}-${valueIndex}`}>
                  {label && (
                    <dt className="text-xs font-medium opacity-60">{label}</dt>
                  )}
                  <dd
                    className={label ? "mt-0.5 text-sm font-medium" : "text-sm"}
                  >
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </article>
        );
      })}
    </div>
  );
}

function SectionContact({ data }) {
  const email = typeof data.email === "string" ? data.email : "";
  const phone = typeof data.phone === "string" ? data.phone : "";
  const note = typeof data.note === "string" ? data.note : "";
  if (!email && !phone && !note) return null;

  return (
    <div className="flex flex-col gap-2 text-sm">
      {note && <p className="leading-6 opacity-75">{note}</p>}
      {email && (
        <a
          href={`mailto:${email}`}
          className="w-fit font-medium hover:underline"
          style={{ color: "var(--event-primary)" }}
        >
          {email}
        </a>
      )}
      {phone && (
        <a
          href={`tel:${phone}`}
          className="w-fit font-medium hover:underline"
          style={{ color: "var(--event-primary)" }}
        >
          {phone}
        </a>
      )}
    </div>
  );
}

function SectionVenue({ data }) {
  const address = typeof data.address === "string" ? data.address : "";
  const directions = typeof data.directions === "string" ? data.directions : "";
  const mapLink = isHttpUrl(data.mapLink) ? data.mapLink : "";
  if (!address && !directions && !mapLink) return null;

  return (
    <div className="flex flex-col gap-3 text-sm">
      {address && <p className="font-medium">{address}</p>}
      {directions && <p className="leading-6 opacity-75">{directions}</p>}
      {mapLink && (
        <a
          href={mapLink}
          target="_blank"
          rel="noreferrer"
          className="flex w-fit items-center gap-1.5 font-medium hover:underline"
          style={{ color: "var(--event-primary)" }}
        >
          Open map
          <ExternalLink className="size-3.5" />
        </a>
      )}
    </div>
  );
}

function UnknownSection({ data }) {
  const content = Object.fromEntries(
    Object.entries(data).filter(([key]) => key !== "title"),
  );
  const text = readableValues(content);
  if (!text.length) return null;
  return (
    <div className="flex flex-col gap-2 text-sm">
      {text.map(({ label, value }) => (
        <p key={`${label}-${value}`}>
          {label && <span className="font-medium">{label}: </span>}
          {value}
        </p>
      ))}
    </div>
  );
}

function hasSectionContent(type, data) {
  const hasText = (value) => typeof value === "string" && Boolean(value.trim());

  if (type === "about") {
    return hasText(data.body);
  }
  if (
    ["highlights", "schedule", "speakers", "sponsors", "faqs"].includes(type)
  ) {
    return (
      Array.isArray(data.items) &&
      data.items.some((item) => readableValues(item).length > 0)
    );
  }
  if (type === "venue") {
    return Boolean(
      hasText(data.address) ||
      hasText(data.directions) ||
      isHttpUrl(data.mapLink),
    );
  }
  if (type === "contact") {
    return Boolean(
      hasText(data.email) || hasText(data.phone) || hasText(data.note),
    );
  }
  return Object.entries(data).some(
    ([key, value]) =>
      key !== "title" &&
      ["string", "number"].includes(typeof value) &&
      String(value).trim(),
  );
}

function SectionContent({ type, data }) {
  if (type === "about") {
    return typeof data.body === "string" && data.body.trim() ? (
      <p className="whitespace-pre-wrap text-sm leading-7 opacity-75">
        {data.body}
      </p>
    ) : null;
  }
  if (
    ["highlights", "schedule", "speakers", "sponsors", "faqs"].includes(type)
  ) {
    return <SectionItems items={data.items} />;
  }
  if (type === "venue") return <SectionVenue data={data} />;
  if (type === "contact") return <SectionContact data={data} />;
  return <UnknownSection data={data} />;
}

export function LandingPageSectionRenderer({ sections }) {
  const publicSections = Array.isArray(sections)
    ? sections.filter(
        (section) =>
          section &&
          section.enabled !== false &&
          section.type !== "hero" &&
          section.data &&
          typeof section.data === "object" &&
          !Array.isArray(section.data) &&
          hasSectionContent(section.type, section.data),
      )
    : [];

  return publicSections.map((section, index) => {
    const title =
      typeof section.data.title === "string" && section.data.title.trim()
        ? section.data.title
        : SECTION_TITLES[section.type] || humanize(section.type);
    const content = <SectionContent type={section.type} data={section.data} />;

    return (
      <section
        key={section.id || `${section.type}-${index}`}
        className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8"
      >
        <div
          className="border-b pb-8"
          style={{
            borderColor:
              "color-mix(in srgb, var(--event-text) 12%, transparent)",
          }}
        >
          <p
            className="text-xs font-semibold uppercase tracking-[0.18em]"
            style={{ color: "var(--event-primary)" }}
          >
            {humanize(section.type)}
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
            {title}
          </h2>
          {content && <div className="mt-5">{content}</div>}
        </div>
      </section>
    );
  });
}
