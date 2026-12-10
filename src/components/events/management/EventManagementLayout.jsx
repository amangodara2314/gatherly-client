import {
  ArrowLeft,
  CalendarDays,
  ClipboardList,
  PanelsTopLeft,
  Settings2,
  Ticket,
  UsersRound,
} from "lucide-react";
import { Link, Outlet, useLocation, useParams } from "react-router-dom";
import { Alert, AlertDescription, AlertTitle } from "../../ui/alert";
import { Button } from "../../ui/button";
import { Card } from "../../ui/card";
import { Skeleton } from "../../ui/skeleton";
import { ROUTES } from "../../../constants/appConstants";
import { useEvent } from "../../../hooks/events/useEvent";

const MANAGEMENT_SECTIONS = [
  { label: "Event overview", icon: CalendarDays, to: "overview" },
  { label: "Registrations", icon: UsersRound, to: "registrations" },
  { label: "Ticket categories", icon: Ticket, to: "tickets" },
  { label: "Registration form", icon: ClipboardList, to: "registration-form" },
  {
    label: "Registration settings",
    icon: Settings2,
    to: "registration-settings",
  },
  { label: "Landing page", icon: PanelsTopLeft, to: "landing-page" },
];

export function EventManagementLayout() {
  const { eventId } = useParams();
  const location = useLocation();
  const eventQuery = useEvent(eventId);
  const event = eventQuery.data?.data?.event;

  if (eventQuery.isLoading) {
    return (
      <div className="flex flex-col gap-5">
        <Skeleton className="h-10 w-72" />
        <Skeleton className="h-16 rounded-xl" />
        <Skeleton className="h-80 rounded-xl" />
      </div>
    );
  }

  if (eventQuery.isError || !event) {
    return (
      <Alert variant="destructive">
        <AlertTitle>Event configuration is unavailable</AlertTitle>
        <AlertDescription className="flex flex-col gap-3">
          <span>
            {eventQuery.error?.message ||
              "This event may have been removed or is unavailable to your organization."}
          </span>
          <Button
            variant="outline"
            render={<Link to={ROUTES.DASHBOARD_EVENTS} />}
            nativeButton={false}
          >
            Back to events
          </Button>
        </AlertDescription>
      </Alert>
    );
  }

  const sections = MANAGEMENT_SECTIONS.map((section) => ({
    ...section,
    href:
      section.to === "overview"
        ? `/dashboard/events/${eventId}`
        : section.to === "landing-page"
          ? ROUTES.EVENT_LANDING_PAGE(eventId)
          : section.to === "registrations"
            ? ROUTES.EVENT_REGISTRATIONS(eventId)
        : `/dashboard/events/${eventId}/manage/${section.to}`,
    active:
      section.to === "overview"
        ? location.pathname === `/dashboard/events/${eventId}`
        : location.pathname.endsWith(`/manage/${section.to}`),
  }));

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 pb-8">
      <header className="flex items-center justify-between gap-1">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-semibold tracking-tight">
            {event.name}
          </h1>
          <p className="text-sm text-muted-foreground">Event management</p>
        </div>
        <Button
          variant="outline"
          render={<Link to={`/dashboard/events/${eventId}`} />}
          nativeButton={false}
        >
          <ArrowLeft data-icon="inline-start" />
          Back
        </Button>
      </header>

      <Card className="p-2">
        <nav
          aria-label="Event management"
          className="flex gap-1 overflow-x-auto"
        >
          {sections.map(({ label, icon: Icon, href, active }) => (
            <Link
              key={href}
              to={href}
              aria-current={active ? "page" : undefined}
              className={`flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                active
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              <Icon data-icon="inline-start" />
              {label}
            </Link>
          ))}
        </nav>
      </Card>

      <Outlet context={{ event, eventId }} />
    </div>
  );
}
