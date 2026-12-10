import { useCallback, useEffect, useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  Clock3,
  Globe2,
  MapPin,
  Plus,
  Search,
} from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import { cn } from "cn";
import { Alert, AlertDescription, AlertTitle } from "../../components/ui/alert";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";
import { Field, FieldGroup, FieldLabel } from "../../components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "../../components/ui/input-group";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "../../components/ui/pagination";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";
import { Skeleton } from "../../components/ui/skeleton";
import { ROUTES } from "../../constants/appConstants";
import { useEvents } from "../../hooks/events/useEvents";

const EVENT_STATUSES = ["draft", "published", "closed", "cancelled"];
const EVENTS_PER_PAGE = 9;

function getPositiveInteger(value, fallback) {
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : fallback;
}

function formatEventDate(value) {
  if (!value) return "Date to be announced";
  const dateOnly =
    typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value);
  const date = dateOnly ? new Date(`${value}T00:00:00`) : new Date(value);
  if (Number.isNaN(date.getTime())) return "Date to be announced";
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

function getEventImage(event) {
  const banner = event.bannerUrl || event.banner;
  if (typeof banner === "string") return banner;
  return banner?.url || banner?.secure_url || null;
}

function getStatusVariant(status) {
  if (status === "published") return "default";
  if (status === "cancelled") return "destructive";
  if (status === "closed") return "outline";
  return "secondary";
}

function getVisiblePages(page, totalPages) {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const firstVisible = Math.max(2, page - 1);
  const lastVisible = Math.min(totalPages - 1, page + 1);
  const pages = [1];

  if (firstVisible > 2) pages.push("start-ellipsis");
  for (let current = firstVisible; current <= lastVisible; current += 1) {
    pages.push(current);
  }
  if (lastVisible < totalPages - 1) pages.push("end-ellipsis");
  pages.push(totalPages);
  return pages;
}

function EventCard({ event }) {
  const eventId = event.id || event._id;
  const eventUrl = eventId
    ? `${ROUTES.DASHBOARD_EVENTS}/${encodeURIComponent(eventId)}`
    : null;
  const banner = getEventImage(event);
  const mode = event.mode === "online" ? "Online event" : event.venue;
  const LocationIcon = event.mode === "online" ? Globe2 : MapPin;

  return (
    <Card className="group min-w-0 overflow-hidden transition-[border-color,box-shadow,transform] hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5">
      <div className="relative h-40 overflow-hidden bg-gradient-to-br from-primary/15 via-accent to-surface-tint">
        {banner ? (
          <img
            src={banner}
            alt={`${event.name || "Event"} banner`}
            className="size-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex size-full items-center justify-center">
            <div className="flex size-14 items-center justify-center rounded-2xl border border-primary/10 bg-background/70 text-primary shadow-sm">
              <CalendarDays className="size-7" />
            </div>
          </div>
        )}
        <div className="absolute left-3 top-3">
          <Badge variant={getStatusVariant(event.status)}>
            {event.status || "draft"}
          </Badge>
        </div>
        {event.category && (
          <div className="absolute bottom-3 left-3">
            <Badge variant="secondary">{event.category}</Badge>
          </div>
        )}
      </div>

      <CardHeader className="gap-2">
        <CardTitle className="line-clamp-2 min-h-10">
          {eventUrl ? (
            <Link
              to={eventUrl}
              className="outline-none hover:text-primary focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-ring"
            >
              {event.name || "Untitled event"}
            </Link>
          ) : (
            event.name || "Untitled event"
          )}
        </CardTitle>
        <CardDescription className="line-clamp-2 min-h-10">
          {event.description || "No event description has been added yet."}
        </CardDescription>
      </CardHeader>

      <CardContent className="flex flex-col gap-2.5">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <CalendarDays className="size-4 shrink-0" />
          <span>{formatEventDate(event.date || event.startDate)}</span>
        </div>
        {(event.startTime || event.endTime) && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock3 className="size-4 shrink-0" />
            <span>
              {[event.startTime, event.endTime].filter(Boolean).join(" – ")}
            </span>
          </div>
        )}
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <LocationIcon className="size-4 shrink-0" />
          <span className="truncate">
            {mode || (event.mode === "online" ? "Online event" : "Venue TBD")}
          </span>
        </div>
      </CardContent>

      {eventUrl && (
        <CardFooter className="border-t border-border/70 pt-4">
          <Button
            variant="ghost"
            className="w-full justify-between px-2 text-primary hover:text-primary"
            render={<Link to={eventUrl} />}
            nativeButton={false}
          >
            View event details
            <ArrowRight data-icon="inline-end" />
          </Button>
        </CardFooter>
      )}
    </Card>
  );
}

export function EventsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchText, setSearchText] = useState(searchParams.get("q") || "");
  const pageFromUrl = getPositiveInteger(searchParams.get("page"), 1);
  const filters = {
    page: pageFromUrl,
    limit: EVENTS_PER_PAGE,
    q: searchParams.get("q") || undefined,
    status: searchParams.get("status") || undefined,
    when: searchParams.get("when") || undefined,
  };
  const eventsQuery = useEvents(filters);
  const responseData = eventsQuery.data?.data ?? {};
  const events = Array.isArray(responseData.items) ? responseData.items : [];
  const pagination = responseData.pagination ?? {};
  const currentPage = getPositiveInteger(pagination.page, pageFromUrl);
  const total = Number(pagination.total || 0);
  const totalPages = Math.max(
    0,
    getPositiveInteger(
      pagination.totalPages,
      Math.ceil(total / EVENTS_PER_PAGE),
    ),
  );
  const firstItem = total ? (currentPage - 1) * EVENTS_PER_PAGE + 1 : 0;
  const lastItem = Math.min(currentPage * EVENTS_PER_PAGE, total);
  const paginationDisabled = eventsQuery.isFetching;

  const updateUrlParam = useCallback(
    (name, value, resetPage = true) => {
      const nextParams = new URLSearchParams(searchParams);
      if (value) nextParams.set(name, value);
      else nextParams.delete(name);
      if (resetPage && name !== "page") nextParams.delete("page");
      setSearchParams(nextParams);
    },
    [searchParams, setSearchParams],
  );

  useEffect(() => {
    setSearchText(searchParams.get("q") || "");
  }, [searchParams]);

  useEffect(() => {
    if (totalPages > 0 && pageFromUrl > totalPages) {
      updateUrlParam("page", String(totalPages), false);
    } else if (totalPages === 0 && pageFromUrl > 1) {
      updateUrlParam("page", "1", false);
    }
  }, [pageFromUrl, totalPages, updateUrlParam]);

  function submitSearch(event) {
    event.preventDefault();
    updateUrlParam("q", searchText.trim());
  }

  function changePage(nextPage, event) {
    event.preventDefault();
    if (
      paginationDisabled ||
      nextPage < 1 ||
      nextPage > totalPages ||
      nextPage === currentPage
    ) {
      return;
    }
    updateUrlParam("page", nextPage === 1 ? "" : String(nextPage), false);
  }

  if (eventsQuery.isLoading) {
    return (
      <div className="flex flex-col gap-6">
        <Skeleton className="h-10 w-72" />
        <Skeleton className="h-20 rounded-xl" />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }, (_, index) => (
            <Skeleton key={index} className="h-80 rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  if (eventsQuery.isError) {
    return (
      <Alert variant="destructive">
        <AlertTitle>Events could not be loaded</AlertTitle>
        <AlertDescription className="flex flex-col gap-3">
          <span>
            {eventsQuery.error?.message || "Please try again in a moment."}
          </span>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => eventsQuery.refetch()}
          >
            Try again
          </Button>
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <div className="mx-auto flex w-full flex-col gap-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <p className="text-sm font-medium text-primary">Workspace</p>
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Events
          </h1>
          <p className="text-sm text-muted-foreground">
            Plan, organize, and keep track of your organization&apos;s events.
          </p>
        </div>
      </header>

      <Card className="bg-card/80 ring-0 p-0 rounded-none">
        <CardContent className="p-0">
          <form onSubmit={submitSearch}>
            <FieldGroup className="grid items-end gap-3 md:grid-cols-[minmax(220px,1fr)_190px_170px_auto]">
              <Field>
                <FieldLabel htmlFor="event-search">Search events</FieldLabel>
                <InputGroup>
                  <InputGroupInput
                    id="event-search"
                    type="search"
                    maxLength={100}
                    value={searchText}
                    onChange={(event) => setSearchText(event.target.value)}
                    placeholder="Search by event name"
                  />
                  <InputGroupAddon>
                    <Search className="size-4" />
                  </InputGroupAddon>
                </InputGroup>
              </Field>
              <Field>
                <FieldLabel htmlFor="event-status">Status</FieldLabel>
                <Select
                  value={filters.status || "all"}
                  onValueChange={(value) =>
                    updateUrlParam("status", value === "all" ? "" : value)
                  }
                >
                  <SelectTrigger id="event-status" className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectItem value="all">All statuses</SelectItem>
                      {EVENT_STATUSES.map((status) => (
                        <SelectItem key={status} value={status}>
                          {status.charAt(0).toUpperCase() + status.slice(1)}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </Field>
              <Field>
                <FieldLabel htmlFor="event-date-filter">Date</FieldLabel>
                <Select
                  value={filters.when || "any"}
                  onValueChange={(value) =>
                    updateUrlParam("when", value === "any" ? "" : value)
                  }
                >
                  <SelectTrigger id="event-date-filter" className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectItem value="any">Any date</SelectItem>
                      <SelectItem value="upcoming">Upcoming</SelectItem>
                      <SelectItem value="past">Past</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </Field>
              <Button type="submit" variant="outline" className="md:mb-0.5">
                Search
              </Button>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="font-medium">Your events</h2>
          <p className="text-sm text-muted-foreground">
            {total.toLocaleString()} {total === 1 ? "event" : "events"}
            {total > 0 && ` · Showing ${firstItem}–${lastItem}`}
          </p>
        </div>
        {eventsQuery.isFetching && (
          <span className="text-xs text-muted-foreground" role="status">
            Updating results…
          </span>
        )}
      </div>

      {events.length ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {events.map((event) => (
            <EventCard
              key={event.id || event._id || event.slug}
              event={event}
            />
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="flex min-h-72 flex-col items-center justify-center gap-4 py-10 text-center">
            <div className="flex size-12 items-center justify-center rounded-xl bg-accent text-accent-foreground">
              <CalendarDays className="size-5" />
            </div>
            <div className="flex flex-col gap-1">
              <CardTitle>
                {filters.q || filters.status || filters.when
                  ? "No matching events"
                  : "Your events start here"}
              </CardTitle>
              <CardDescription className="max-w-sm">
                {filters.q || filters.status || filters.when
                  ? "Try changing the search or filters to find an event."
                  : "Create your first event to start building your organization’s calendar."}
              </CardDescription>
            </div>
            {filters.q || filters.status || filters.when ? (
              <Button
                type="button"
                variant="outline"
                onClick={() => setSearchParams(new URLSearchParams())}
              >
                Clear filters
              </Button>
            ) : (
              <Button
                render={<Link to={ROUTES.DASHBOARD_CREATE_EVENT} />}
                nativeButton={false}
              >
                <Plus data-icon="inline-start" />
                Create event
              </Button>
            )}
          </CardContent>
        </Card>
      )}

      {totalPages > 1 && (
        <div className="flex flex-col items-center justify-between gap-3 border-t border-border/70 pt-5 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            Page {currentPage} of {totalPages}
          </p>
          <Pagination className="mx-0 w-auto">
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious
                  href="#previous"
                  aria-disabled={currentPage <= 1 || paginationDisabled}
                  className={cn(
                    (currentPage <= 1 || paginationDisabled) &&
                      "pointer-events-none opacity-50",
                  )}
                  onClick={(event) => changePage(currentPage - 1, event)}
                />
              </PaginationItem>
              {getVisiblePages(currentPage, totalPages).map((item) =>
                typeof item === "string" ? (
                  <PaginationItem key={item}>
                    <PaginationEllipsis />
                  </PaginationItem>
                ) : (
                  <PaginationItem key={item}>
                    <PaginationLink
                      href={`#page-${item}`}
                      isActive={item === currentPage}
                      aria-label={`Go to page ${item}`}
                      aria-disabled={paginationDisabled}
                      className={cn(
                        paginationDisabled && "pointer-events-none opacity-50",
                      )}
                      onClick={(event) => changePage(item, event)}
                    >
                      {item}
                    </PaginationLink>
                  </PaginationItem>
                ),
              )}
              <PaginationItem>
                <PaginationNext
                  href="#next"
                  aria-disabled={
                    currentPage >= totalPages || paginationDisabled
                  }
                  className={cn(
                    (currentPage >= totalPages || paginationDisabled) &&
                      "pointer-events-none opacity-50",
                  )}
                  onClick={(event) => changePage(currentPage + 1, event)}
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      )}
    </div>
  );
}
