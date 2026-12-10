import { ArrowUpRight, CalendarDays, History, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader } from "../ui/card";
import { ROUTES } from "../../constants/appConstants";
import {
  formatDashboardDate,
  getEventId,
  getEventRegistrationCount,
  getEventStatusVariant,
} from "../../lib/dashboardUtils";
import { DashboardEmptyState } from "./DashboardEmptyState";
import { DashboardSectionHeader } from "./DashboardSectionHeader";

export function PastEvents({ events }) {
  return (
    <Card className="min-w-0 shadow-sm shadow-foreground/[0.02]">
      <CardHeader>
        <DashboardSectionHeader
          title="Past Events"
          description="A quick look at events you've hosted."
          actionLabel="View all"
          actionTo={ROUTES.DASHBOARD_EVENTS}
        />
      </CardHeader>
      <CardContent className="flex flex-col gap-5">
        {events.length ? (
          <ul className="flex flex-col divide-y divide-border">
            {events.map((event, index) => {
              const eventId = getEventId(event);
              const eventPath = eventId
                ? `${ROUTES.DASHBOARD_EVENTS}/${encodeURIComponent(eventId)}`
                : null;
              const registrationCount = getEventRegistrationCount(event);
              return (
                <li
                  key={eventId || `${event.name || "event"}-${index}`}
                  className="flex min-w-0 items-center gap-3 py-3 first:pt-0 last:pb-0"
                >
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-accent text-muted-foreground">
                    <CalendarDays aria-hidden="true" className="size-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">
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
                    </p>
                    <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                      <span>
                        {formatDashboardDate(
                          event.date || event.startDate || event.startsAt,
                        )}
                      </span>
                      {registrationCount !== null && (
                        <span className="inline-flex items-center gap-1">
                          <Users aria-hidden="true" className="size-3.5" />
                          {registrationCount.toLocaleString()}
                        </span>
                      )}
                    </div>
                  </div>
                  {event.status && (
                    <Badge variant={getEventStatusVariant(event.status)}>
                      {event.status}
                    </Badge>
                  )}
                  {eventPath && (
                    <Button
                      size="icon-sm"
                      variant="ghost"
                      aria-label={`View ${event.name || "event"}`}
                      render={<Link to={eventPath} />}
                      nativeButton={false}
                    >
                      <ArrowUpRight />
                    </Button>
                  )}
                </li>
              );
            })}
          </ul>
        ) : (
          <DashboardEmptyState
            icon={History}
            title="No past events"
            description="Completed events will appear here."
            compact
          />
        )}
      </CardContent>
    </Card>
  );
}
