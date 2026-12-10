import { useState } from "react";
import {
  ArrowDown,
  CalendarDays,
  Clock3,
  Globe2,
  Mail,
  MapPin,
  Phone,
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
      className="size-10 rounded-xl border object-cover sm:size-11"
      style={{
        borderColor: "color-mix(in srgb, var(--event-text) 12%, transparent)",
      }}
      onError={() => setImageFailed(true)}
    />
  ) : (
    <div
      aria-hidden="true"
      className="flex size-10 items-center justify-center rounded-xl text-sm font-semibold sm:size-11"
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
      className="sticky top-0 z-40 border-b backdrop-blur-xl"
      style={{
        borderColor: "color-mix(in srgb, var(--event-text) 12%, transparent)",
        backgroundColor:
          "color-mix(in srgb, var(--event-background) 88%, transparent)",
      }}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="flex min-w-0 items-center gap-3 rounded-lg outline-none focus-visible:ring-2"
          style={{ "--tw-ring-color": "var(--event-primary)" }}
        >
          <OrganizationMark organization={event.organization} />
          <span className="min-w-0">
            <span className="block truncate text-sm font-semibold tracking-tight">
              {organizationName}
            </span>
            <span className="block truncate text-xs opacity-65">
              {event.category || "Event"}
            </span>
          </span>
        </a>
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <Badge
            variant="outline"
            className="hidden rounded-full px-3 py-1 sm:inline-flex"
            style={{
              borderColor: registrationOpen
                ? "color-mix(in srgb, var(--event-primary) 28%, transparent)"
                : "color-mix(in srgb, var(--event-text) 16%, transparent)",
              backgroundColor: registrationOpen
                ? "color-mix(in srgb, var(--event-primary) 7%, transparent)"
                : "transparent",
              color: registrationOpen
                ? "var(--event-primary)"
                : "var(--event-text)",
            }}
          >
            <span
              aria-hidden="true"
              className="mr-1.5 size-1.5 rounded-full"
              style={{
                backgroundColor: registrationOpen
                  ? "var(--event-primary)"
                  : "color-mix(in srgb, var(--event-text) 45%, transparent)",
              }}
            />
            {registrationOpen ? "Registration open" : "Registration closed"}
          </Badge>
          {registrationOpen ? (
            <ThemedButton
              size="sm"
              render={<a href="#tickets" />}
              nativeButton={false}
              className="h-9 px-3.5"
            >
              <span className="sm:hidden">Tickets</span>
              <span className="hidden sm:inline">Register now</span>
            </ThemedButton>
          ) : (
            <Button size="sm" disabled variant="outline" className="h-9 px-3">
              Unavailable
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}

function EventFact({ icon: Icon, label, value }) {
  if (!value) return null;

  return (
    <div
      className="flex min-w-0 items-start gap-3 rounded-xl border p-3.5"
      style={{
        borderColor: "color-mix(in srgb, var(--event-text) 11%, transparent)",
        backgroundColor:
          "color-mix(in srgb, var(--event-background) 97%, var(--event-primary))",
      }}
    >
      <span
        className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg"
        style={{
          color: "var(--event-primary)",
          backgroundColor:
            "color-mix(in srgb, var(--event-primary) 9%, transparent)",
        }}
      >
        <Icon aria-hidden="true" className="size-4" />
      </span>
      <span className="min-w-0">
        <span className="block text-[11px] font-medium uppercase tracking-wide opacity-60">
          {label}
        </span>
        <span className="mt-1 block break-words text-sm font-medium leading-5">
          {value}
        </span>
      </span>
    </div>
  );
}

function EventFacts({ event }) {
  const isOnline = event.mode === "online";
  const LocationIcon = isOnline ? Globe2 : MapPin;
  const date = formatEventDate(event.date);
  const times = [event.startTime, event.endTime].filter(Boolean).join(" – ");
  const venue = isOnline ? "Online event" : event.venue;

  return (
    <div className="mt-7 grid gap-2.5 sm:grid-cols-3">
      <EventFact icon={CalendarDays} label="Date" value={date} />
      <EventFact icon={Clock3} label="Time" value={times} />
      <EventFact
        icon={LocationIcon}
        label={isOnline ? "Format" : "Location"}
        value={venue}
      />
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
      className="mx-auto grid max-w-7xl scroll-mt-16 items-center gap-9 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-14 lg:px-8 lg:py-16"
    >
      <div className="animate-fade-up flex min-w-0 flex-col items-start">
        <div className="mb-5 flex flex-wrap items-center gap-x-3 gap-y-2">
          <Badge
            variant="outline"
            className="rounded-full px-3 py-1"
            style={{
              borderColor:
                "color-mix(in srgb, var(--event-primary) 25%, transparent)",
              backgroundColor:
                "color-mix(in srgb, var(--event-primary) 6%, transparent)",
              color: "var(--event-primary)",
            }}
          >
            {event.category || "Gathering"}
          </Badge>
          <span className="flex items-center gap-1.5 text-xs font-medium opacity-65">
            <Users aria-hidden="true" className="size-3.5" />
            <span>Hosted by {organizationName}</span>
          </span>
        </div>
        <h1 className="max-w-3xl text-4xl font-semibold leading-[1.04] tracking-[-0.04em] text-balance sm:text-5xl lg:text-[3.5rem]">
          {title}
        </h1>
        {description && (
          <p className="mt-5 max-w-xl text-base leading-7 opacity-75 sm:text-[1.0625rem]">
            {description}
          </p>
        )}
        <EventFacts event={event} />
        <div className="mt-7 flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:items-center">
          {registrationOpen ? (
            <ThemedButton
              size="lg"
              render={<a href="#tickets" />}
              nativeButton={false}
              className="h-11 px-5"
            >
              {ctaLabel}
              <ArrowDown data-icon="inline-end" />
            </ThemedButton>
          ) : (
            <Button size="lg" variant="outline" disabled className="h-11 px-5">
              Registration unavailable
            </Button>
          )}
          {event.organizer?.email && (
            <a
              href={`mailto:${event.organizer.email}`}
              className="inline-flex min-h-11 items-center justify-center rounded-md px-3 text-sm font-medium underline-offset-4 transition-opacity hover:opacity-75 hover:underline sm:justify-start"
              style={{ color: "var(--event-primary)" }}
            >
              Contact organizer
            </a>
          )}
        </div>
      </div>

      <div
        className="animate-fade-up-delay-1 relative aspect-[1.05] overflow-hidden rounded-2xl border shadow-lg sm:aspect-[1.25] lg:aspect-[1.08]"
        style={{
          borderColor: "color-mix(in srgb, var(--event-text) 12%, transparent)",
          backgroundColor:
            "color-mix(in srgb, var(--event-primary) 9%, var(--event-background))",
          boxShadow:
            "0 22px 65px -36px color-mix(in srgb, var(--event-text) 36%, transparent)",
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
          <div className="flex size-full flex-col items-center justify-center gap-4">
            <div
              className="flex size-16 items-center justify-center rounded-2xl border sm:size-20"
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
            <span className="max-w-[16rem] text-center text-sm font-medium opacity-65">
              {event.category || "A Gatherly event"}
            </span>
          </div>
        )}
        {banner && !bannerFailed && (
          <div
            className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 pt-16 sm:p-6 sm:pt-20"
            style={{
              backgroundImage:
                "linear-gradient(to top, color-mix(in srgb, var(--event-text) 78%, transparent), color-mix(in srgb, var(--event-text) 24%, transparent) 55%, transparent)",
              color: "var(--event-background)",
            }}
          >
            <span className="min-w-0 truncate text-sm font-medium sm:text-base">
              {event.name}
            </span>
            {event.mode && (
              <Badge
                variant="outline"
                className="shrink-0 backdrop-blur"
                style={{
                  borderColor:
                    "color-mix(in srgb, var(--event-background) 35%, transparent)",
                  backgroundColor:
                    "color-mix(in srgb, var(--event-background) 90%, transparent)",
                  color: "var(--event-text)",
                }}
              >
                {event.mode === "online" ? "Online" : "In person"}
              </Badge>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

function InfoItem({ icon: Icon, label, children }) {
  if (!children) return null;
  return (
    <div
      className="flex min-w-0 gap-3 rounded-xl border p-4"
      style={{
        borderColor: "color-mix(in srgb, var(--event-text) 11%, transparent)",
        backgroundColor:
          "color-mix(in srgb, var(--event-background) 98%, var(--event-primary))",
      }}
    >
      <span
        className="flex size-9 shrink-0 items-center justify-center rounded-lg"
        style={{
          color: "var(--event-primary)",
          backgroundColor:
            "color-mix(in srgb, var(--event-primary) 8%, transparent)",
        }}
      >
        <Icon aria-hidden="true" className="size-4" />
      </span>
      <div className="min-w-0">
        <dt className="text-xs font-medium uppercase tracking-wide opacity-60">
          {label}
        </dt>
        <dd className="mt-1 break-words text-sm font-medium leading-5">
          {children}
        </dd>
      </div>
    </div>
  );
}

export function EventInformation({ event }) {
  const contactEmail = event.contact?.email;
  const contactPhone = event.contact?.phone;
  const organizerEmail = event.organizer?.email;
  const venue = event.mode === "offline" ? event.venue : "Online";
  const ContactIcon = contactPhone ? Phone : Mail;

  return (
    <section className="mx-auto grid max-w-7xl gap-6 px-4 py-10 sm:px-6 sm:py-12 lg:grid-cols-[minmax(220px,0.72fr)_minmax(0,1.28fr)] lg:gap-12 lg:px-8">
      <div className="max-w-md">
        <p
          className="text-xs font-semibold uppercase tracking-[0.16em]"
          style={{ color: "var(--event-primary)" }}
        >
          Event details
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
          Plan your visit
        </h2>
        <p className="mt-3 max-w-md text-sm leading-6 opacity-70">
          The essential details, schedule, and ways to get in touch with the
          event team.
        </p>
      </div>
      <dl className="grid gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
        <InfoItem icon={CalendarDays} label="Date">
          {formatEventDate(event.date)}
        </InfoItem>
        <InfoItem icon={Clock3} label="Time">
          {[event.startTime, event.endTime].filter(Boolean).join(" – ")}
        </InfoItem>
        <InfoItem
          icon={event.mode === "online" ? Globe2 : MapPin}
          label={event.mode === "online" ? "Format" : "Location"}
        >
          {venue}
        </InfoItem>
        <InfoItem icon={Users} label="Organizer">
          {event.organizer?.name || event.organization?.name}
        </InfoItem>
        <InfoItem icon={Mail} label="Organizer email">
          {organizerEmail && (
            <a
              href={`mailto:${organizerEmail}`}
              style={{ color: "var(--event-primary)" }}
            >
              {organizerEmail}
            </a>
          )}
        </InfoItem>
        <InfoItem icon={ContactIcon} label="Contact">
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
        backgroundColor:
          "color-mix(in srgb, var(--event-background) 97%, var(--event-primary))",
      }}
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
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
              className="break-all hover:underline sm:break-normal"
            >
              {event.contact.email}
            </a>
          )}
          {event.contact?.phone && (
            <a
              href={`tel:${event.contact.phone}`}
              className="break-all hover:underline sm:break-normal"
            >
              {event.contact.phone}
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
