import {
  ArrowUpRight,
  CalendarDays,
  CalendarPlus2,
  Clock3,
  Globe2,
  MapPin,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "../ui/card";
import { ROUTES } from "../../constants/appConstants";
import {
  formatDashboardDate,
  getEventId,
  getEventImage,
  getEventRegistrationCount,
  getEventStatusVariant,
} from "../../lib/dashboardUtils";
import { DashboardEmptyState } from "./DashboardEmptyState";
import { DashboardSectionHeader } from "./DashboardSectionHeader";

function UpcomingEventCard({ event }) {
  const eventId = getEventId(event);
  const eventPath = eventId
    ? `${ROUTES.DASHBOARD_EVENTS}/${encodeURIComponent(eventId)}`
    : null;
  const image = getEventImage(event);
  const isOnline = event.mode === "online";
  const LocationIcon = isOnline ? Globe2 : MapPin;
  const registrationCount = getEventRegistrationCount(event);

  return (
    <Card className="group min-w-0 gap-0 overflow-hidden shadow-sm shadow-foreground/[0.02] transition-[border-color,box-shadow] hover:border-primary/25 hover:shadow-md pt-0">
      <div className="relative h-42 overflow-hidden bg-surface-subtle">
        {image ? (
          <img
            src={image}
            alt=""
            className="size-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex size-full items-center justify-center bg-surface-tint/55 text-primary/70">
            <CalendarDays aria-hidden="true" className="size-7" />
          </div>
        )}
        {event.status && (
          <Badge
            variant={getEventStatusVariant(event.status)}
            className="absolute left-3 top-3"
          >
            {event.status}
          </Badge>
        )}
      </div>
      <CardHeader className="gap-2 pb-3">
        <h3 className="line-clamp-1 text-sm font-semibold">
          {eventPath ? (
            <Link
              to={eventPath}
              className="rounded-sm outline-none hover:text-primary focus-visible:ring-2 focus-visible:ring-ring"
            >
              {event.name || "Untitled event"}
            </Link>
          ) : (
            event.name || "Untitled event"
          )}
        </h3>
        <div className="flex flex-col gap-2 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <CalendarDays aria-hidden="true" className="size-3.5 shrink-0" />
            <span>
              {formatDashboardDate(
                event.date || event.startDate || event.startsAt,
              )}
            </span>
            {event.startTime && (
              <>
                <span aria-hidden="true">·</span>
                <Clock3 aria-hidden="true" className="size-3.5 shrink-0" />
                <span>{event.startTime}</span>
              </>
            )}
          </div>
          {(isOnline || event.venue) && (
            <div className="flex items-center gap-2">
              <LocationIcon aria-hidden="true" className="size-3.5 shrink-0" />
              <span className="truncate">
                {isOnline ? "Online event" : event.venue}
              </span>
            </div>
          )}
          {registrationCount !== null && (
            <div className="flex items-center gap-2">
              <Users aria-hidden="true" className="size-3.5 shrink-0" />
              <span>{registrationCount.toLocaleString()} registrations</span>
            </div>
          )}
        </div>
      </CardHeader>
      {eventPath && (
        <CardFooter className="border-t border-border/70 pt-3">
          <Button
            variant="ghost"
            size="sm"
            className="w-full justify-between px-2 text-primary hover:text-primary"
            render={<Link to={eventPath} />}
            nativeButton={false}
          >
            Manage event
            <ArrowUpRight data-icon="inline-end" />
          </Button>
        </CardFooter>
      )}
    </Card>
  );
}

export function UpcomingEvents({ events }) {
  return (
    <Card className="min-w-0 shadow-sm shadow-foreground/[0.02]">
      <CardHeader>
        <DashboardSectionHeader
          title="Upcoming Events"
          description="Keep track of what's coming next."
          actionLabel="View all"
          actionTo={ROUTES.DASHBOARD_EVENTS}
        />
      </CardHeader>
      <CardContent className="flex flex-col gap-5">
        {events.length ? (
          <div className="grid min-w-0 gap-3 sm:grid-cols-2 2xl:grid-cols-3">
            {events.map((event, index) => (
              <UpcomingEventCard
                key={getEventId(event) || `${event.name || "event"}-${index}`}
                event={event}
              />
            ))}
          </div>
        ) : (
          <DashboardEmptyState
            icon={CalendarPlus2}
            title="No upcoming events"
            description="Your upcoming events will appear here once you create and publish them."
            actionLabel="Create your first event"
            actionTo={ROUTES.DASHBOARD_CREATE_EVENT}
            compact
          />
        )}
      </CardContent>
    </Card>
  );
}
