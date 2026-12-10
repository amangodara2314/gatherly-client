import { useState } from "react";
import {
  ArrowDown,
  CalendarDays,
  Clock3,
  Globe2,
  MapPin,
  Users,
} from "lucide-react";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import {
  formatEventDate,
  getOrganizationInitials,
} from "../../../lib/publicEventUtils";

export function ThemedButton({ children, className, ...props }) {
  return (
    <Button
      className={className}
      style={{
        backgroundColor: "var(--event-primary)",
        color: "var(--event-primary-foreground)",
      }}
      {...props}
    >
      {children}
    </Button>
  );
}

function OrganizationMark({ organization }) {
  const [imageFailed, setImageFailed] = useState(false);
  const logo = organization?.logoUrl;

  return logo && !imageFailed ? (
    <img
      src={logo}
      alt=""
      className="size-10 rounded-xl border object-cover"
      style={{
        borderColor: "color-mix(in srgb, var(--event-text) 12%, transparent)",
      }}
      onError={() => setImageFailed(true)}
    />
  ) : (
    <div
      aria-hidden="true"
      className="flex size-10 items-center justify-center rounded-xl text-sm font-semibold"
      style={{
        backgroundColor:
          "color-mix(in srgb, var(--event-primary) 10%, transparent)",
        color: "var(--event-primary)",
      }}
    >
      {getOrganizationInitials(organization?.name)}
    </div>
  );
}

export function PublicEventHeader({ event, registrationOpen }) {
  const organizationName =
    event.organization?.name || event.organizer?.name || "Event";

  return (
    <header
      className="border-b"
      style={{
        borderColor: "color-mix(in srgb, var(--event-text) 12%, transparent)",
      }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="flex min-w-0 items-center gap-3 rounded-sm outline-none focus-visible:ring-2"
          style={{ "--tw-ring-color": "var(--event-primary)" }}
        >
          <OrganizationMark organization={event.organization} />
          <span className="min-w-0">
            <span className="block truncate text-sm font-semibold">
              {organizationName}
            </span>
            <span className="block truncate text-xs opacity-65">
              {event.category || "Event"}
            </span>
          </span>
        </a>
        {registrationOpen ? (
          <ThemedButton
            render={<a href="#tickets" />}
            nativeButton={false}
            className="hidden sm:inline-flex"
          >
            Register now
          </ThemedButton>
        ) : (
          <Button className="hidden sm:inline-flex" disabled variant="outline">
            Registration unavailable
          </Button>
        )}
      </div>
    </header>
  );
}

function EventFacts({ event }) {
  const isOnline = event.mode === "online";
  const LocationIcon = isOnline ? Globe2 : MapPin;
  const date = formatEventDate(event.date);
  const times = [event.startTime, event.endTime].filter(Boolean).join(" – ");
  const venue = isOnline ? "Online event" : event.venue;

  return (
    <div className="mt-7 flex flex-wrap gap-x-6 gap-y-4">
      {date && (
        <div className="flex items-center gap-2.5 text-sm">
          <CalendarDays
            aria-hidden="true"
            className="size-4 shrink-0"
            style={{ color: "var(--event-primary)" }}
          />
          <span>{date}</span>
        </div>
      )}
      {times && (
        <div className="flex items-center gap-2.5 text-sm">
          <Clock3
            aria-hidden="true"
            className="size-4 shrink-0"
            style={{ color: "var(--event-primary)" }}
          />
          <span>{times}</span>
        </div>
      )}
      {venue && (
        <div className="flex items-center gap-2.5 text-sm">
          <LocationIcon
            aria-hidden="true"
            className="size-4 shrink-0"
            style={{ color: "var(--event-primary)" }}
          />
          <span>{venue}</span>
        </div>
      )}
    </div>
  );
}

export function PublicEventHero({ event, heroData, registrationOpen }) {
  const title = heroData.heading?.trim() || event.name;
  const description =
    heroData.subheading?.trim() || event.description?.trim() || "";
  const banner = event.bannerUrl;
  const organizationName =
    event.organization?.name || event.organizer?.name || "Gatherly";
  const ctaLabel = heroData.ctaText?.trim() || "Register now";
  const [bannerFailed, setBannerFailed] = useState(false);

  return (
    <section
      id="top"
      className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14 lg:px-8 lg:py-20"
    >
      <div className="animate-fade-up flex flex-col items-start">
        <div className="mb-5 flex flex-wrap items-center gap-2">
          <Badge
            variant="outline"
            className="border-current/15 bg-transparent"
            style={{ color: "var(--event-primary)" }}
          >
            {event.category || "Gathering"}
          </Badge>
          <span className="flex items-center gap-1.5 text-xs opacity-65">
            <Users className="size-3.5" />
            Hosted by {organizationName}
          </span>
        </div>
        <h1 className="max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        {description && (
          <p className="mt-5 max-w-xl text-base leading-7 opacity-75 sm:text-lg">
            {description}
          </p>
        )}
        <EventFacts event={event} />
        <div className="mt-8 flex flex-wrap items-center gap-3">
          {registrationOpen ? (
            <ThemedButton
              size="lg"
              render={<a href="#tickets" />}
              nativeButton={false}
            >
              {ctaLabel}
              <ArrowDown data-icon="inline-end" />
            </ThemedButton>
          ) : (
            <Button size="lg" variant="outline" disabled>
              Registration unavailable
            </Button>
          )}
          {event.organizer?.email && (
            <a
              href={`mailto:${event.organizer.email}`}
              className="rounded-md px-3 py-2 text-sm font-medium underline-offset-4 hover:underline"
              style={{ color: "var(--event-primary)" }}
            >
              Contact organizer
            </a>
          )}
        </div>
      </div>

      <div
        className="animate-fade-up-delay-1 relative aspect-[1.18] overflow-hidden rounded-2xl border shadow-xl shadow-black/10"
        style={{
          borderColor: "color-mix(in srgb, var(--event-text) 12%, transparent)",
          backgroundColor:
            "color-mix(in srgb, var(--event-primary) 9%, var(--event-background))",
        }}
      >
        {banner && !bannerFailed ? (
          <img
            src={banner}
            alt={`${event.name} event`}
            className="size-full object-cover"
            onError={() => setBannerFailed(true)}
          />
        ) : (
          <div className="flex size-full items-center justify-center">
            <div
              className="flex size-20 items-center justify-center rounded-3xl border"
              style={{
                borderColor:
                  "color-mix(in srgb, var(--event-primary) 20%, transparent)",
                backgroundColor:
                  "color-mix(in srgb, var(--event-background) 85%, var(--event-primary))",
              }}
            >
              <CalendarDays
                aria-hidden="true"
                className="size-9"
                style={{ color: "var(--event-primary)" }}
              />
            </div>
          </div>
        )}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/25 to-transparent" />
      </div>
    </section>
  );
}

function InfoItem({ label, children }) {
  if (!children) return null;
  return (
    <div className="flex flex-col gap-1">
      <dt className="text-xs font-medium uppercase tracking-wide opacity-60">
        {label}
      </dt>
      <dd className="break-words text-sm font-medium">{children}</dd>
    </div>
  );
}

export function EventInformation({ event }) {
  const contactEmail = event.contact?.email;
  const contactPhone = event.contact?.phone;
  const organizerEmail = event.organizer?.email;
  const venue = event.mode === "offline" ? event.venue : "Online";

  return (
    <section className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[0.8fr_1.2fr] lg:px-8">
      <div>
        <p
          className="text-xs font-semibold uppercase tracking-[0.18em]"
          style={{ color: "var(--event-primary)" }}
        >
          Event details
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
          Everything you need to know
        </h2>
        <p className="mt-3 max-w-md text-sm leading-6 opacity-70">
          Review the schedule, format, and organizer details for this event.
        </p>
      </div>
      <dl
        className="grid gap-x-8 gap-y-7 rounded-2xl border p-6 sm:grid-cols-2 sm:p-8"
        style={{
          borderColor: "color-mix(in srgb, var(--event-text) 12%, transparent)",
          backgroundColor:
            "color-mix(in srgb, var(--event-background) 95%, var(--event-primary))",
        }}
      >
        <InfoItem label="Date">{formatEventDate(event.date)}</InfoItem>
        <InfoItem label="Time">
          {[event.startTime, event.endTime].filter(Boolean).join(" – ")}
        </InfoItem>
        <InfoItem label={event.mode === "online" ? "Format" : "Location"}>
          {venue}
        </InfoItem>
        <InfoItem label="Organizer">
          {event.organizer?.name || event.organization?.name}
        </InfoItem>
        <InfoItem label="Organizer email">
          {organizerEmail && (
            <a
              href={`mailto:${organizerEmail}`}
              style={{ color: "var(--event-primary)" }}
            >
              {organizerEmail}
            </a>
          )}
        </InfoItem>
        <InfoItem label="Contact">
          {contactEmail && (
            <a
              href={`mailto:${contactEmail}`}
              style={{ color: "var(--event-primary)" }}
            >
              {contactEmail}
            </a>
          )}
          {contactEmail && contactPhone ? " · " : ""}
          {contactPhone && (
            <a
              href={`tel:${contactPhone}`}
              style={{ color: "var(--event-primary)" }}
            >
              {contactPhone}
            </a>
          )}
        </InfoItem>
      </dl>
    </section>
  );
}

export function PublicEventFooter({ event }) {
  const organization = event.organization?.name || event.organizer?.name;
  const logo = event.organization?.logoUrl;

  return (
    <footer
      className="border-t"
      style={{
        borderColor: "color-mix(in srgb, var(--event-text) 12%, transparent)",
      }}
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          {logo && (
            <img
              src={logo}
              alt=""
              className="size-9 rounded-lg border object-cover"
              style={{
                borderColor:
                  "color-mix(in srgb, var(--event-text) 12%, transparent)",
              }}
              onError={(imageEvent) => {
                imageEvent.currentTarget.style.display = "none";
              }}
            />
          )}
          <p className="text-sm font-medium">
            {organization ? `Hosted by ${organization}` : event.name}
          </p>
        </div>
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm opacity-70">
          {event.contact?.email && (
            <a
              href={`mailto:${event.contact.email}`}
              className="hover:underline"
            >
              {event.contact.email}
            </a>
          )}
          {event.contact?.phone && (
            <a href={`tel:${event.contact.phone}`} className="hover:underline">
              {event.contact.phone}
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
