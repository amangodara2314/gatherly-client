import { useMemo, useState } from "react";
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Search,
  UsersRound,
} from "lucide-react";
import { useOutletContext } from "react-router-dom";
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
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "../../components/ui/field";
import { Input } from "../../components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";
import { Skeleton } from "../../components/ui/skeleton";
import { RegistrationDetailsDialog } from "../../components/events/management/RegistrationDetailsDialog";
import { RegistrationList } from "../../components/events/management/RegistrationList";
import { useEventRegistrations } from "../../hooks/registrations/useEventRegistrations";

const PAGE_SIZE = 20;
const EMPTY_DRAFT_FILTERS = {
  q: "",
  ticketCategoryId: "",
  from: "",
  to: "",
};

function RegistrationsLoading() {
  return (
    <div className="flex flex-col gap-3 p-4" aria-label="Loading registrations">
      {Array.from({ length: 5 }, (_, index) => (
        <Skeleton key={index} className="h-14 w-full rounded-lg" />
      ))}
    </div>
  );
}

function RegistrationEmptyState({ hasFilters, onClear }) {
  return (
    <div className="flex flex-col items-center gap-3 px-5 py-14 text-center">
      <div className="flex size-12 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
        {hasFilters ? <Search aria-hidden="true" /> : <UsersRound aria-hidden="true" />}
      </div>
      <div className="flex flex-col gap-1">
        <h3 className="font-semibold">
          {hasFilters ? "No registrations match these filters" : "No registrations yet"}
        </h3>
        <p className="max-w-md text-sm text-muted-foreground">
          {hasFilters
            ? "Try adjusting your search or clearing one of the filters."
            : "Attendee registrations for this event will appear here."}
        </p>
      </div>
      {hasFilters && (
        <Button type="button" variant="outline" size="sm" onClick={onClear}>
          Clear filters
        </Button>
      )}
    </div>
  );
}

function sameFilters(left, right) {
  return ["q", "ticketCategoryId", "from", "to"].every(
    (key) => (left[key] || "") === (right[key] || ""),
  );
}

function getValidationMessages(error) {
  const details = error?.details?.details;
  return Array.isArray(details)
    ? details.filter((detail) => detail?.message)
    : [];
}

export function EventRegistrationsPage() {
  const { event, eventId } = useOutletContext();
  return (
    <EventRegistrationsContent
      key={eventId}
      event={event}
      eventId={eventId}
    />
  );
}

function EventRegistrationsContent({ event, eventId }) {
  const [draftFilters, setDraftFilters] = useState(EMPTY_DRAFT_FILTERS);
  const [appliedFilters, setAppliedFilters] = useState({});
  const [rangeError, setRangeError] = useState("");
  const [page, setPage] = useState(1);
  const [selectedRegistration, setSelectedRegistration] = useState(null);
  const requestFilters = useMemo(
    () => ({ ...appliedFilters, page, limit: PAGE_SIZE }),
    [appliedFilters, page],
  );
  const registrationsQuery = useEventRegistrations(eventId, requestFilters);
  const result = registrationsQuery.data?.data;
  const registrations = Array.isArray(result?.items) ? result.items : [];
  const pagination = result?.pagination;
  const total = Number(pagination?.total) || 0;
  const totalPages = Number(pagination?.totalPages) || 0;
  const currentPage = Number(pagination?.page) || page;
  const hasAppliedFilters = Object.keys(appliedFilters).length > 0;
  const hasDraftFilters = Object.values(draftFilters).some(Boolean);
  const hasFilters = hasAppliedFilters || hasDraftFilters;
  const ticketCategories = event.ticketCategories || [];
  const validationMessages = getValidationMessages(registrationsQuery.error);
  const pageSummary = registrationsQuery.isFetching
    ? "Loading registrations…"
    : total
      ? `Showing ${(currentPage - 1) * PAGE_SIZE + 1}–${Math.min(
          currentPage * PAGE_SIZE,
          total,
        )} of ${total.toLocaleString()} registrations`
      : "No registrations to display";

  function updateDraftFilter(key, value) {
    setDraftFilters((current) => ({ ...current, [key]: value }));
    setRangeError("");
  }

  function clearFilters() {
    setDraftFilters({ ...EMPTY_DRAFT_FILTERS });
    setAppliedFilters({});
    setRangeError("");
    setSelectedRegistration(null);
    setPage(1);
  }

  function applyFilters(eventObject) {
    eventObject.preventDefault();
    const q = draftFilters.q.trim();
    if (draftFilters.from && draftFilters.to && draftFilters.from > draftFilters.to) {
      setRangeError("The start date must be on or before the end date.");
      return;
    }

    const nextFilters = Object.fromEntries(
      Object.entries({
        q,
        ticketCategoryId: draftFilters.ticketCategoryId,
        from: draftFilters.from,
        to: draftFilters.to,
      }).filter(([, value]) => Boolean(value)),
    );
    const unchanged = sameFilters(appliedFilters, nextFilters);
    setAppliedFilters(nextFilters);
    setPage(1);
    setSelectedRegistration(null);

    if (unchanged && page === 1) {
      registrationsQuery.refetch();
    }
  }

  function changePage(nextPage) {
    if (nextPage < 1 || nextPage > totalPages) return;
    setSelectedRegistration(null);
    setPage(nextPage);
  }

  return (
    <div className="flex flex-col gap-5">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="mt-1 flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <UsersRound aria-hidden="true" />
          </div>
          <div className="flex flex-col gap-1">
            <p className="text-sm font-medium text-primary">Attendee management</p>
            <h2 className="text-2xl font-semibold tracking-tight">Registrations</h2>
            <p className="text-sm text-muted-foreground">
              Review attendee details and submitted answers for {event.name}.
            </p>
          </div>
        </div>
        {registrationsQuery.data && (
          <Badge variant="outline" className="w-fit gap-1.5 px-2.5 py-1">
            <UsersRound aria-hidden="true" />
            {total.toLocaleString()} total
          </Badge>
        )}
      </header>

      <Card>
        <CardHeader className="border-b">
          <CardTitle className="text-base">Find registrations</CardTitle>
          <CardDescription>
            Search attendee details, choose a ticket category, or narrow by registration date.
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-5">
          <form onSubmit={applyFilters}>
            <FieldGroup className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <Field>
                <FieldLabel htmlFor="registration-search">Search</FieldLabel>
                <Input
                  id="registration-search"
                  type="search"
                  maxLength={100}
                  value={draftFilters.q}
                  onChange={(eventObject) =>
                    updateDraftFilter("q", eventObject.target.value)
                  }
                  placeholder="Name, email, phone or ID"
                />
                <FieldDescription>
                  Search the attendee’s contact details or registration ID.
                </FieldDescription>
              </Field>

              <Field>
                <FieldLabel htmlFor="registration-category">
                  Ticket category
                </FieldLabel>
                <Select
                  value={draftFilters.ticketCategoryId || null}
                  items={ticketCategories.map((category) => ({
                    value: category._id,
                    label: category.name,
                  }))}
                  onValueChange={(value) =>
                    updateDraftFilter("ticketCategoryId", value || "")
                  }
                >
                  <SelectTrigger
                    id="registration-category"
                    className="w-full"
                  >
                    <SelectValue placeholder="All categories" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      {ticketCategories.map((category) => (
                        <SelectItem
                          key={category._id}
                          value={category._id}
                        >
                          {category.name}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
                <FieldDescription>
                  Show attendees with a selected ticket type.
                </FieldDescription>
              </Field>

              <Field data-invalid={rangeError ? true : undefined}>
                <FieldLabel htmlFor="registration-from">
                  <CalendarDays aria-hidden="true" />
                  Registered from
                </FieldLabel>
                <Input
                  id="registration-from"
                  type="date"
                  value={draftFilters.from}
                  aria-invalid={Boolean(rangeError)}
                  onChange={(eventObject) =>
                    updateDraftFilter("from", eventObject.target.value)
                  }
                />
                <FieldDescription>Inclusive UTC start date.</FieldDescription>
              </Field>

              <Field data-invalid={rangeError ? true : undefined}>
                <FieldLabel htmlFor="registration-to">
                  <CalendarDays aria-hidden="true" />
                  Registered to
                </FieldLabel>
                <Input
                  id="registration-to"
                  type="date"
                  min={draftFilters.from || undefined}
                  value={draftFilters.to}
                  aria-invalid={Boolean(rangeError)}
                  onChange={(eventObject) =>
                    updateDraftFilter("to", eventObject.target.value)
                  }
                />
                {rangeError ? (
                  <FieldError>{rangeError}</FieldError>
                ) : (
                  <FieldDescription>Inclusive UTC end date.</FieldDescription>
                )}
              </Field>
            </FieldGroup>

            <div className="mt-5 flex flex-wrap items-center justify-end gap-2 border-t pt-4">
              {hasFilters && (
                <Button
                  type="button"
                  variant="ghost"
                  onClick={clearFilters}
                >
                  Clear filters
                </Button>
              )}
              <Button type="submit" disabled={Boolean(rangeError)}>
                <Search data-icon="inline-start" />
                Apply filters
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card className="gap-0 overflow-hidden">
        <CardHeader className="flex flex-col gap-1 border-b bg-muted/20 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-1">
            <CardTitle className="text-base">Attendee list</CardTitle>
            <CardDescription>
              {registrationsQuery.isError
                ? "The registration list could not be loaded."
                : registrationsQuery.isFetching
                  ? "Loading registrations…"
                  : `${total.toLocaleString()} registration${total === 1 ? "" : "s"} found.`}
            </CardDescription>
          </div>
          {pagination && (
            <Badge variant="secondary">
              Page {currentPage} of {totalPages || "—"}
            </Badge>
          )}
        </CardHeader>

        <CardContent className="p-0">
          {registrationsQuery.isPending || registrationsQuery.isFetching ? (
            <RegistrationsLoading />
          ) : registrationsQuery.isError ? (
            <div className="p-4 sm:p-6">
              <Alert variant="destructive">
                <AlertTitle>Could not load registrations</AlertTitle>
                <AlertDescription>
                  <span>
                    {registrationsQuery.error?.message ||
                      "Please try again in a moment."}
                  </span>
                  {validationMessages.length > 0 && (
                    <ul className="list-disc pl-5">
                      {validationMessages.map((detail, index) => (
                        <li key={`${detail.path || "query"}-${index}`}>
                          {detail.path ? `${detail.path}: ` : ""}
                          {detail.message}
                        </li>
                      ))}
                    </ul>
                  )}
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => registrationsQuery.refetch()}
                  >
                    Try again
                  </Button>
                </AlertDescription>
              </Alert>
            </div>
          ) : registrations.length ? (
            <RegistrationList
              registrations={registrations}
              onView={setSelectedRegistration}
            />
          ) : (
            <RegistrationEmptyState
              hasFilters={hasAppliedFilters}
              onClear={clearFilters}
            />
          )}
        </CardContent>

        <CardFooter className="flex-col items-start justify-between gap-3 border-t sm:flex-row sm:items-center">
          <p className="text-xs text-muted-foreground">{pageSummary}</p>
          <div className="flex w-full items-center justify-between gap-2 sm:w-auto sm:justify-end">
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => changePage(currentPage - 1)}
              disabled={registrationsQuery.isFetching || currentPage <= 1}
            >
              <ChevronLeft data-icon="inline-start" />
              Previous
            </Button>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => changePage(currentPage + 1)}
              disabled={
                registrationsQuery.isFetching ||
                !totalPages ||
                currentPage >= totalPages
              }
            >
              Next
              <ChevronRight data-icon="inline-end" />
            </Button>
          </div>
        </CardFooter>
      </Card>

      <RegistrationDetailsDialog
        registration={selectedRegistration}
        onClose={() => setSelectedRegistration(null)}
      />
    </div>
  );
}
