import { useMemo, useState } from "react";
import { Download, Search } from "lucide-react";
import { Link } from "react-router-dom";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader } from "../ui/card";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "../ui/input-group";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { ROUTES } from "../../constants/appConstants";
import {
  formatDashboardDate,
  getEventId,
  getInitials,
} from "../../lib/dashboardUtils";
import { DashboardEmptyState } from "./DashboardEmptyState";
import { DashboardSectionHeader } from "./DashboardSectionHeader";

function downloadCsv(registrations) {
  const escapeCell = (value) => `"${String(value ?? "").replace(/"/g, '""')}"`;
  const rows = [
    ["Registration ID", "Name", "Email", "Ticket", "Registered", "Event"],
    ...registrations.map((registration) => [
      registration.registrationId,
      registration.name,
      registration.email,
      registration.ticketCategory,
      registration.registeredAt,
      registration.event?.name,
    ]),
  ];
  const csv = rows.map((row) => row.map(escapeCell).join(",")).join("\r\n");
  const url = URL.createObjectURL(
    new Blob([csv], { type: "text/csv;charset=utf-8" }),
  );
  const link = document.createElement("a");
  link.href = url;
  link.download = "recent-registrations.csv";
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 0);
}

function Participant({ registration }) {
  const name = registration.name || "Unnamed participant";

  return (
    <div className="flex min-w-0 items-center gap-2.5">
      <Avatar size="sm">
        <AvatarFallback>
          {getInitials(registration.name || registration.email) || "—"}
        </AvatarFallback>
      </Avatar>
      <div className="min-w-0">
        <p className="truncate text-sm font-medium text-foreground">{name}</p>
        {registration.email && (
          <a
            href={`mailto:${registration.email}`}
            className="block truncate text-xs text-muted-foreground outline-none hover:text-primary focus-visible:underline"
          >
            {registration.email}
          </a>
        )}
      </div>
    </div>
  );
}

function RegistrationEvent({ registration }) {
  const event = registration.event;
  if (!event) {
    return (
      <span className="text-sm text-muted-foreground">Event unavailable</span>
    );
  }

  const eventId = getEventId(event);
  if (!eventId) {
    return (
      <span className="text-sm font-medium">
        {event.name || "Untitled event"}
      </span>
    );
  }

  return (
    <Link
      to={`${ROUTES.DASHBOARD_EVENTS}/${encodeURIComponent(eventId)}`}
      className="block min-w-0 truncate rounded-sm text-sm font-medium outline-none hover:text-primary focus-visible:ring-2 focus-visible:ring-ring"
    >
      {event.name || "Untitled event"}
    </Link>
  );
}

function RegistrationMobileCard({ registration }) {
  return (
    <div className="flex flex-col gap-3 rounded-lg border border-border/70 bg-card p-3">
      <div className="flex min-w-0 items-center justify-between gap-3">
        <Participant registration={registration} />
        <Badge variant="secondary">{registration.ticketCategory || "—"}</Badge>
      </div>
      <div className="flex min-w-0 items-center justify-between gap-3 border-t border-border/70 pt-3">
        <RegistrationEvent registration={registration} />
        <time
          className="shrink-0 text-xs text-muted-foreground"
          dateTime={registration.registeredAt || undefined}
        >
          {formatDashboardDate(registration.registeredAt)}
        </time>
      </div>
      <p className="font-mono text-[11px] text-muted-foreground">
        {registration.registrationId || "—"}
      </p>
    </div>
  );
}

export function RecentRegistrations({ registrations }) {
  const [search, setSearch] = useState("");
  const filteredRegistrations = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return registrations;
    return registrations.filter((registration) =>
      [
        registration.name,
        registration.email,
        registration.event?.name,
        registration.registrationId,
        registration.ticketCategory,
      ]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(query)),
    );
  }, [registrations, search]);

  return (
    <Card className="min-w-0 shadow-sm shadow-foreground/[0.02]">
      <CardHeader className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <DashboardSectionHeader
          title="Recent Registrations"
          description="The latest participants joining your events."
          actionLabel="View events"
          actionTo={ROUTES.DASHBOARD_EVENTS}
        />
        <div className="flex flex-col gap-2 sm:flex-row">
          <InputGroup className="sm:w-64">
            <InputGroupInput
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search registrations"
              aria-label="Search recent registrations"
            />
            <InputGroupAddon align="inline-start">
              <Search aria-hidden="true" />
            </InputGroupAddon>
          </InputGroup>
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={!filteredRegistrations.length}
            onClick={() => downloadCsv(filteredRegistrations)}
          >
            <Download data-icon="inline-start" />
            Export CSV
          </Button>
        </div>
      </CardHeader>
      <CardContent className="flex flex-col gap-5">
        {filteredRegistrations.length ? (
          <>
            <div className="hidden md:block">
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="w-[28%]">Participant</TableHead>
                    <TableHead className="w-[24%]">Event</TableHead>
                    <TableHead>Ticket</TableHead>
                    <TableHead>Registration ID</TableHead>
                    <TableHead className="text-right">Registered</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredRegistrations.map((registration, index) => (
                    <TableRow
                      key={
                        registration.registrationId ||
                        `${registration.email}-${index}`
                      }
                    >
                      <TableCell className="max-w-0">
                        <Participant registration={registration} />
                      </TableCell>
                      <TableCell className="max-w-0">
                        <RegistrationEvent registration={registration} />
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary">
                          {registration.ticketCategory || "—"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <span className="font-mono text-xs text-muted-foreground">
                          {registration.registrationId || "—"}
                        </span>
                      </TableCell>
                      <TableCell className="text-right text-xs text-muted-foreground">
                        <time dateTime={registration.registeredAt || undefined}>
                          {formatDashboardDate(registration.registeredAt)}
                        </time>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
            <div className="flex flex-col gap-2 md:hidden">
              {filteredRegistrations.map((registration, index) => (
                <RegistrationMobileCard
                  key={
                    registration.registrationId ||
                    `${registration.email}-${index}`
                  }
                  registration={registration}
                />
              ))}
            </div>
          </>
        ) : registrations.length ? (
          <DashboardEmptyState
            icon={Search}
            title="No matching registrations"
            description="Try a different name, email, event, or registration ID."
            compact
          />
        ) : (
          <DashboardEmptyState
            title="No recent registrations"
            description="New participant registrations will appear here."
            compact
          />
        )}
      </CardContent>
    </Card>
  );
}
