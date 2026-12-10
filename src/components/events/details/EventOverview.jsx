import {
  CalendarDays,
  Clock3,
  ExternalLink,
  Globe2,
  Mail,
  MapPin,
  Phone,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../ui/card";
import { getImageUrl } from "../eventUtils";
import { ROUTES } from "../../../constants/appConstants";
import { EventPublishingActions } from "../publishing/EventPublishingActions";

function formatDate(value) {
  if (!value) return "Date not set";
  const dateOnly =
    typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value);
  const date = dateOnly ? new Date(`${value}T00:00:00`) : new Date(value);
  if (Number.isNaN(date.getTime())) return "Date not set";

  return new Intl.DateTimeFormat("en", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

function DetailLine({ icon: Icon, label, children }) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-chart-2/10 text-chart-2">
        <Icon className="size-4" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {label}
        </p>
        <div className="mt-1 break-words text-sm font-medium">{children}</div>
      </div>
    </div>
  );
}

function EventCover({ event, bannerUrl }) {
  return (
    <div className="relative h-56 overflow-hidden bg-gradient-to-br from-surface-subtle via-surface-tint to-background sm:h-72">
      {bannerUrl ? (
        <img
          src={bannerUrl}
          alt={`${event.name || "Event"} banner`}
          className="size-full object-cover"
        />
      ) : (
        <div className="flex size-full items-center justify-center">
          <div className="flex flex-col items-center gap-3 text-chart-2">
            <div className="flex size-14 items-center justify-center rounded-2xl border border-chart-2/15 bg-background/80 shadow-sm">
              <CalendarDays className="size-7" />
            </div>
            <span className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
              Event cover
            </span>
          </div>
        </div>
      )}
      <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-3 bg-gradient-to-t from-black/50 via-black/10 to-transparent p-4 sm:p-5">
        <Badge
          variant="secondary"
          className="border border-white/20 bg-background/90 text-foreground shadow-sm backdrop-blur"
        >
          {event.category || "Event"}
        </Badge>
        {event.slug && (
          <span className="max-w-[65%] truncate rounded-md border border-white/20 bg-background/90 px-2.5 py-1 text-xs font-medium text-foreground shadow-sm backdrop-blur">
            {event.slug}
          </span>
        )}
      </div>
    </div>
  );
}

function EventHighlights({ event }) {
  const LocationIcon = event.mode === "online" ? Globe2 : MapPin;
  const location =
    event.mode === "online" ? "Online event" : event.venue || "Venue not set";

  return (
    <Card className="ring-1 ring-foreground/5 shadow-sm">
      <CardContent className="grid gap-4 p-4 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-border">
        <div className="flex items-center gap-3 sm:px-4 sm:first:pl-1">
          <CalendarDays className="size-4 shrink-0 text-chart-2" />
          <div className="min-w-0">
            <p className="text-xs text-muted-foreground">Date</p>
            <p className="truncate text-sm font-medium">
              {formatDate(event.date)}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3 sm:px-4">
          <Clock3 className="size-4 shrink-0 text-chart-2" />
          <div className="min-w-0">
            <p className="text-xs text-muted-foreground">Time</p>
            <p className="truncate text-sm font-medium">
              {[event.startTime, event.endTime].filter(Boolean).join(" – ") ||
                "Not set"}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3 sm:px-4 sm:last:pr-1">
          <LocationIcon className="size-4 shrink-0 text-chart-2" />
          <div className="min-w-0">
            <p className="text-xs text-muted-foreground">
              {event.mode === "online" ? "Format" : "Venue"}
            </p>
            {event.mode === "online" && event.meetingLink ? (
              <a
                href={event.meetingLink}
                target="_blank"
                rel="noreferrer"
                className="flex min-w-0 items-center gap-1 text-sm font-medium text-chart-2 underline-offset-4 hover:underline"
              >
                <span className="truncate">{location}</span>
                <ExternalLink className="size-3 shrink-0" />
              </a>
            ) : (
              <p className="truncate text-sm font-medium">{location}</p>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function ContactCard({ event }) {
  const logoUrl = getImageUrl(event.logoUrl || event.logo);

  return (
    <Card className="ring-1 ring-foreground/5 shadow-sm">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Users className="size-4 text-chart-2" />
          <CardTitle>People & contact</CardTitle>
        </div>
        <CardDescription>
          Organizer and attendee support details.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-5">
        <div className="flex items-center gap-3">
          {logoUrl ? (
            <img
              src={logoUrl}
              alt={`${event.organizer?.name || "Organizer"} logo`}
              className="size-11 rounded-xl border border-border object-cover"
            />
          ) : (
            <div className="flex size-11 items-center justify-center rounded-xl bg-chart-2/10 text-chart-2">
              <Users className="size-5" />
            </div>
          )}
          <div className="min-w-0">
            <p className="text-xs text-muted-foreground">Organizer</p>
            <p className="truncate text-sm font-semibold">
              {event.organizer?.name || "Not set"}
            </p>
          </div>
        </div>
        <div className="flex flex-col gap-4 border-t border-border/70 pt-4">
          {event.organizer?.email && (
            <DetailLine icon={Mail} label="Organizer email">
              <a
                href={`mailto:${event.organizer.email}`}
                className="text-chart-2 underline-offset-4 hover:underline"
              >
                {event.organizer.email}
              </a>
            </DetailLine>
          )}
          <DetailLine icon={Mail} label="Attendee support">
            {event.contact?.email ? (
              <a
                href={`mailto:${event.contact.email}`}
                className="text-chart-2 underline-offset-4 hover:underline"
              >
                {event.contact.email}
              </a>
            ) : (
              "Not set"
            )}
          </DetailLine>
          {event.contact?.phone && (
            <DetailLine icon={Phone} label="Contact phone">
              <a
                href={`tel:${event.contact.phone}`}
                className="text-chart-2 underline-offset-4 hover:underline"
              >
                {event.contact.phone}
              </a>
            </DetailLine>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

export function EventOverview({ event, eventId, onEdit }) {
  const status = String(event.status || "draft").toLowerCase();
  const bannerUrl = getImageUrl(event.bannerUrl || event.banner);
  const isCancelled = status === "cancelled";

  return (
    <main className="animate-fade-up rounded-2xl bg-surface-subtle">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex min-w-0 flex-col gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant={status === "published" ? "default" : "secondary"}>
                {status}
              </Badge>
              <span className="text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
                Event details
              </span>
            </div>
            <div>
              <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                {event.name || "Event details"}
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                {event.description
                  ? "A clear view of the event, schedule, and attendee contact information."
                  : "Review event information and complete any missing details before sharing it with attendees."}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              render={<Link to={ROUTES.DASHBOARD_EVENTS} />}
              nativeButton={false}
            >
              Events
            </Button>
            {!isCancelled && (
              <>
                <Button
                  variant="outline"
                  render={<Link to={ROUTES.EVENT_TICKETS(eventId)} />}
                  nativeButton={false}
                >
                  Manage registration
                </Button>
                <Button onClick={onEdit}>Edit event</Button>
              </>
            )}
          </div>
        </div>

        <EventPublishingActions event={event} eventId={eventId} />

        <Card className="overflow-hidden ring-0 gap-0">
          <EventCover event={event} bannerUrl={bannerUrl} />
          <CardContent className="p-0">
            <EventHighlights event={event} />
          </CardContent>
        </Card>

        <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.35fr)_minmax(300px,0.85fr)]">
          <Card className="ring-1 ring-foreground/5 shadow-sm">
            <CardHeader>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-chart-2">
                The event
              </p>
              <CardTitle className="text-xl">Overview</CardTitle>
              <CardDescription>
                The story and format attendees can expect.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-5">
              {event.description ? (
                <p className="whitespace-pre-wrap text-sm leading-7 text-foreground/80">
                  {event.description}
                </p>
              ) : (
                <p className="rounded-xl border border-dashed border-border bg-background/70 p-4 text-sm text-muted-foreground">
                  No event description has been added yet.
                </p>
              )}
              <div className="flex flex-wrap items-center gap-2 border-t border-border/70 pt-4">
                <Badge variant="outline">
                  {event.mode === "online" ? "Online event" : "In person"}
                </Badge>
                {event.category && (
                  <Badge variant="secondary">{event.category}</Badge>
                )}
              </div>
            </CardContent>
          </Card>

          <ContactCard event={event} />
        </div>
      </div>
    </main>
  );
}
