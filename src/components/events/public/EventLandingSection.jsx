import { useState } from "react";
import {
  ArrowUpRight,
  CalendarDays,
  ChevronDown,
  Clock3,
  Globe2,
  MapPin,
  UserRound,
} from "lucide-react";
import { Badge } from "../../ui/badge";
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

function PublicImage({ src, alt, className, fallback }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) return fallback;
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}

function Highlights({ items = [], variant }) {
  return (
    <div
      className={
        variant === "elegant"
          ? "flex flex-col"
          : "grid gap-3 sm:grid-cols-2 xl:grid-cols-3"
      }
    >
      {items.map((item, index) => (
        <article
          key={`${item.title}-${index}`}
          className={
            variant === "elegant"
              ? "grid gap-2 border-b py-4 sm:grid-cols-[3rem_1fr]"
              : "rounded-xl border p-4"
          }
          style={{
            borderColor:
              "color-mix(in srgb, var(--event-text) 12%, transparent)",
            ...(variant !== "elegant"
              ? {
                  backgroundColor:
                    "color-mix(in srgb, var(--event-background) 97%, var(--event-primary))",
                }
              : {}),
          }}
        >
          {variant === "elegant" ? (
            <span className="text-lg font-light opacity-45">
              {String(index + 1).padStart(2, "0")}
            </span>
          ) : null}
          <div className="flex flex-col gap-1.5">
            <h3 className="font-medium">{item.title}</h3>
            {item.description ? (
              <p className="text-sm leading-6 opacity-70">
                {item.description}
              </p>
            ) : null}
          </div>
        </article>
      ))}
    </div>
  );
}

function Schedule({ items = [], variant }) {
  return (
    <ol
      className={
        variant === "elegant"
          ? "flex flex-col"
          : "relative flex flex-col gap-3 before:absolute before:inset-y-2 before:left-3 before:w-px before:bg-[color-mix(in_srgb,var(--event-primary)_24%,transparent)]"
      }
    >
      {items.map((item, index) => (
        <li
          key={`${item.time}-${item.title}-${index}`}
          className={
            variant === "elegant"
              ? "grid gap-2 border-b py-4 sm:grid-cols-[8rem_1fr]"
              : "relative grid gap-2 rounded-xl border p-4 pl-10 sm:grid-cols-[7rem_1fr]"
          }
          style={{
            borderColor:
              "color-mix(in srgb, var(--event-text) 12%, transparent)",
            ...(variant !== "elegant"
              ? {
                  backgroundColor:
                    "color-mix(in srgb, var(--event-background) 97%, var(--event-primary))",
                }
              : {}),
          }}
        >
          {variant !== "elegant" ? (
            <span
              aria-hidden="true"
              className="absolute left-[9px] top-5 size-2 rounded-full ring-4 ring-[color-mix(in_srgb,var(--event-background)_92%,transparent)]"
              style={{ backgroundColor: "var(--event-primary)" }}
            />
          ) : null}
          <span
            className={
              variant === "elegant"
                ? "text-sm font-light italic opacity-65"
                : "text-sm font-medium"
            }
            style={{ color: "var(--event-primary)" }}
          >
            {item.time || "On the agenda"}
          </span>
          <span className="flex flex-col gap-1">
            <span className="font-medium">{item.title}</span>
            {item.description ? (
              <span className="text-sm leading-6 opacity-70">
                {item.description}
              </span>
            ) : null}
          </span>
        </li>
      ))}
    </ol>
  );
}

function Speakers({ items = [], variant }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
      {items.map((speaker, index) => (
        <article
          key={`${speaker.name}-${index}`}
          className={
            variant === "elegant"
              ? "flex items-start gap-4 border-b py-4"
              : "flex items-start gap-4 rounded-xl border p-4"
          }
          style={{
            borderColor:
              "color-mix(in srgb, var(--event-text) 12%, transparent)",
            ...(variant !== "elegant"
              ? {
                  backgroundColor:
                    "color-mix(in srgb, var(--event-background) 97%, var(--event-primary))",
                }
              : {}),
          }}
        >
          <PublicImage
            src={speaker.photoUrl}
            alt={speaker.name}
            className="size-14 shrink-0 rounded-full object-cover"
            fallback={
              <span
                aria-hidden="true"
                className="flex size-14 shrink-0 items-center justify-center rounded-full"
                style={{
                  backgroundColor:
                    "color-mix(in srgb, var(--event-primary) 10%, transparent)",
                  color: "var(--event-primary)",
                }}
              >
                <UserRound className="size-5" />
              </span>
            }
          />
          <div className="min-w-0">
            <h3 className="font-medium">{speaker.name}</h3>
            {speaker.role ? (
              <p className="mt-0.5 text-xs font-medium opacity-65">
                {speaker.role}
              </p>
            ) : null}
            {speaker.bio ? (
              <p className="mt-2 text-sm leading-6 opacity-70">{speaker.bio}</p>
            ) : null}
          </div>
        </article>
      ))}
    </div>
  );
}

function Sponsors({ items = [], variant }) {
  return (
    <div
      className={
        variant === "elegant"
          ? "flex flex-wrap items-center justify-center gap-x-8 gap-y-6"
          : "grid gap-3 sm:grid-cols-2 xl:grid-cols-3"
      }
    >
      {items.map((sponsor, index) => {
        const content = (
          <>
            <PublicImage
              src={sponsor.logoUrl}
              alt={`${sponsor.name} logo`}
              className="size-12 shrink-0 rounded-lg object-contain"
              fallback={
                <span
                  aria-hidden="true"
                  className="flex size-12 shrink-0 items-center justify-center rounded-lg font-semibold"
                  style={{
                    backgroundColor:
                      "color-mix(in srgb, var(--event-primary) 10%, transparent)",
                    color: "var(--event-primary)",
                  }}
                >
                  {String(sponsor.name || "?").slice(0, 1).toUpperCase()}
                </span>
              }
            />
            <span className="min-w-0">
              <span className="block truncate text-sm font-medium">
                {sponsor.name}
              </span>
              {sponsor.tier ? (
                <span className="mt-0.5 block text-xs opacity-60">
                  {sponsor.tier}
                </span>
              ) : null}
            </span>
          </>
        );

        return isHttpUrl(sponsor.websiteUrl) && sponsor.websiteUrl ? (
          <a
            key={`${sponsor.name}-${index}`}
            href={sponsor.websiteUrl}
            target="_blank"
            rel="noreferrer"
            className={
              variant === "elegant"
                ? "inline-flex items-center gap-3"
                : "flex items-center gap-3 rounded-xl border p-4 transition-colors"
            }
            style={
              variant === "elegant"
                ? undefined
                : {
                    borderColor:
                      "color-mix(in srgb, var(--event-text) 12%, transparent)",
                    backgroundColor:
                      "color-mix(in srgb, var(--event-background) 97%, var(--event-primary))",
                  }
            }
          >
            {content}
            <ArrowUpRight aria-hidden="true" className="size-4 opacity-50" />
          </a>
        ) : (
          <div
            key={`${sponsor.name}-${index}`}
            className={
              variant === "elegant"
                ? "inline-flex items-center gap-3"
                : "flex items-center gap-3 rounded-xl border p-4"
            }
            style={
              variant === "elegant"
                ? undefined
                : {
                    borderColor:
                      "color-mix(in srgb, var(--event-text) 12%, transparent)",
                    backgroundColor:
                      "color-mix(in srgb, var(--event-background) 97%, var(--event-primary))",
                  }
            }
          >
            {content}
          </div>
        );
      })}
    </div>
  );
}

function FAQs({ items = [], variant }) {
  return (
    <div className="flex flex-col">
      {items.map((item, index) => (
        <details
          key={`${item.question}-${index}`}
          className="group border-b py-4"
          style={{
            borderColor:
              "color-mix(in srgb, var(--event-text) 12%, transparent)",
          }}
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium marker:hidden">
            <span
              className={
                variant === "elegant" ? "font-light tracking-wide" : ""
              }
            >
              {item.question}
            </span>
            <ChevronDown
              aria-hidden="true"
              className="size-4 shrink-0 transition-transform group-open:rotate-180"
            />
          </summary>
          <p className="mt-3 max-w-3xl whitespace-pre-wrap text-sm leading-6 opacity-70">
            {item.answer}
          </p>
        </details>
      ))}
    </div>
  );
}

function Venue({ data }) {
  const mapLink = isHttpUrl(data.mapLink) ? data.mapLink : "";

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {data.address ? (
        <div className="flex items-start gap-3">
          <MapPin
            aria-hidden="true"
            className="mt-0.5 size-4 shrink-0"
            style={{ color: "var(--event-primary)" }}
          />
          <p className="whitespace-pre-wrap text-sm leading-6">{data.address}</p>
        </div>
      ) : null}
      {data.directions ? (
        <div className="flex items-start gap-3">
          <CalendarDays
            aria-hidden="true"
            className="mt-0.5 size-4 shrink-0"
            style={{ color: "var(--event-primary)" }}
          />
          <p className="whitespace-pre-wrap text-sm leading-6 opacity-75">
            {data.directions}
          </p>
        </div>
      ) : null}
      {mapLink ? (
        <a
          href={mapLink}
          target="_blank"
          rel="noreferrer"
          className="flex w-fit items-center gap-2 text-sm font-medium hover:underline"
          style={{ color: "var(--event-primary)" }}
        >
          <MapPin aria-hidden="true" className="size-4" />
          Open map
          <ArrowUpRight aria-hidden="true" className="size-3.5" />
        </a>
      ) : null}
    </div>
  );
}

function Contact({ data }) {
  return (
    <div className="flex flex-col items-start gap-3">
      {data.note ? (
        <p className="max-w-3xl whitespace-pre-wrap text-sm leading-6 opacity-75">
          {data.note}
        </p>
      ) : null}
      <div className="flex flex-wrap gap-x-5 gap-y-2">
        {data.email ? (
          <a
            href={`mailto:${data.email}`}
            className="text-sm font-medium hover:underline"
            style={{ color: "var(--event-primary)" }}
          >
            {data.email}
          </a>
        ) : null}
        {data.phone ? (
          <a
            href={`tel:${data.phone}`}
            className="text-sm font-medium hover:underline"
            style={{ color: "var(--event-primary)" }}
          >
            {data.phone}
          </a>
        ) : null}
      </div>
    </div>
  );
}

function SectionContent({ section, variant }) {
  const data = section.data || {};

  if (section.type === "about") {
    return data.body ? (
      <p className="max-w-3xl whitespace-pre-wrap text-sm leading-7 opacity-75 sm:text-base sm:leading-8">
        {data.body}
      </p>
    ) : null;
  }
  if (section.type === "highlights") {
    return <Highlights items={data.items || []} variant={variant} />;
  }
  if (section.type === "schedule") {
    return <Schedule items={data.items || []} variant={variant} />;
  }
  if (section.type === "speakers") {
    return <Speakers items={data.items || []} variant={variant} />;
  }
  if (section.type === "sponsors") {
    return <Sponsors items={data.items || []} variant={variant} />;
  }
  if (section.type === "venue") return <Venue data={data} />;
  if (section.type === "faqs") {
    return <FAQs items={data.items || []} variant={variant} />;
  }
  if (section.type === "contact") return <Contact data={data} />;
  return null;
}

export function EventLandingSection({ section, index, variant = "classic" }) {
  if (section.type === "hero") return null;
  const data = section.data || {};
  const title =
    typeof data.title === "string" && data.title.trim()
      ? data.title
      : SECTION_TITLES[section.type] || humanize(section.type);

  const wrapperClass =
    variant === "modern"
      ? "mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8"
      : variant === "elegant"
        ? "mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8"
        : "mx-auto w-full max-w-7xl px-4 py-7 sm:px-6 sm:py-9 lg:px-8";
  const innerClass =
    variant === "modern"
      ? "grid gap-5 lg:grid-cols-[minmax(190px,0.55fr)_minmax(0,1.45fr)] lg:gap-12"
      : variant === "elegant"
        ? "grid gap-5 border-t pt-7 sm:pt-9 lg:grid-cols-[minmax(160px,0.45fr)_minmax(0,1.55fr)] lg:gap-12"
        : "grid gap-5 border-t pt-7 sm:pt-8 lg:grid-cols-[minmax(180px,0.55fr)_minmax(0,1.45fr)] lg:gap-10";
  const labelClass =
    variant === "elegant"
      ? "text-[10px] font-medium uppercase tracking-[0.24em] opacity-55"
      : "text-[11px] font-medium uppercase tracking-[0.15em] opacity-60";

  return (
    <section
      id={`section-${section.type}`}
      className={wrapperClass}
      aria-label={title}
      data-section-index={index}
    >
      <div
        className={innerClass}
        style={{
          borderColor:
            "color-mix(in srgb, var(--event-text) 12%, transparent)",
        }}
      >
        <div className="flex flex-col items-start gap-2">
          <Badge
            variant="outline"
            className={
              variant === "elegant"
                ? "rounded-none border-0 px-0 py-0 text-[10px]"
                : "rounded-full px-3 py-1 text-[11px]"
            }
            style={{
              color: "var(--event-primary)",
              borderColor:
                "color-mix(in srgb, var(--event-primary) 24%, transparent)",
            }}
          >
            {humanize(section.type)}
          </Badge>
          <h2
            className={
              variant === "elegant"
                ? "text-2xl font-normal tracking-tight text-balance sm:text-3xl"
                : "text-xl font-semibold tracking-tight text-balance sm:text-2xl"
            }
          >
            {title}
          </h2>
          {variant === "modern" && section.type === "schedule" ? (
            <span className={labelClass}>
              <Clock3 aria-hidden="true" className="mr-1 inline size-3" />
              Event timeline
            </span>
          ) : null}
          {variant === "modern" && section.type === "venue" ? (
            <span className={labelClass}>
              <Globe2 aria-hidden="true" className="mr-1 inline size-3" />
              Plan your visit
            </span>
          ) : null}
        </div>
        <div className="min-w-0 pt-1">
          <SectionContent section={section} variant={variant} />
        </div>
      </div>
    </section>
  );
}
