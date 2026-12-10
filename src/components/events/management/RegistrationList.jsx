import { Eye } from "lucide-react";
import { Avatar, AvatarFallback } from "../../ui/avatar";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "../../ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../ui/table";
import {
  formatDashboardDate,
  getInitials,
} from "../../../lib/dashboardUtils";
import { RegistrationEmailStatusBadge } from "./RegistrationEmailStatusBadge";

function AttendeeIdentity({ registration }) {
  const name = registration.name || "Unnamed attendee";

  return (
    <div className="flex min-w-0 items-center gap-3">
      <Avatar>
        <AvatarFallback>
          {getInitials(registration.name || registration.email) || "NA"}
        </AvatarFallback>
      </Avatar>
      <div className="min-w-0">
        <p className="truncate font-medium">{name}</p>
        {registration.email ? (
          <a
            href={`mailto:${registration.email}`}
            className="block truncate text-xs text-muted-foreground hover:text-primary"
          >
            {registration.email}
          </a>
        ) : (
          <span className="text-xs text-muted-foreground">
            No email provided
          </span>
        )}
      </div>
    </div>
  );
}

function ViewDetailsButton({ registration, onView }) {
  return (
    <Button
      type="button"
      size="sm"
      variant="ghost"
      onClick={() => onView(registration)}
      aria-label={`View ${
        registration.name || registration.registrationId || "attendee"
      } details`}
    >
      <Eye data-icon="inline-start" />
      Details
    </Button>
  );
}

function RegistrationMobileCard({ registration, onView }) {
  return (
    <Card size="sm">
      <CardHeader className="flex flex-row items-start justify-between gap-3">
        <AttendeeIdentity registration={registration} />
        <RegistrationEmailStatusBadge status={registration.emailStatus} />
      </CardHeader>
      <CardContent className="grid grid-cols-2 gap-3">
        <div className="flex min-w-0 flex-col gap-1">
          <span className="text-xs text-muted-foreground">Ticket</span>
          <span className="truncate text-sm font-medium">
            {registration.ticketCategory || "—"}
          </span>
        </div>
        <div className="flex min-w-0 flex-col gap-1">
          <span className="text-xs text-muted-foreground">Registered</span>
          <time
            className="text-sm"
            dateTime={registration.registeredAt || undefined}
          >
            {formatDashboardDate(registration.registeredAt, {
              hour: "numeric",
              minute: "2-digit",
            })}
          </time>
        </div>
      </CardContent>
      <CardFooter className="justify-between gap-3 border-t">
        <span className="truncate font-mono text-xs text-muted-foreground">
          {registration.registrationId || "—"}
        </span>
        <ViewDetailsButton registration={registration} onView={onView} />
      </CardFooter>
    </Card>
  );
}

export function RegistrationList({ registrations, onView }) {
  return (
    <>
      <div className="hidden md:block">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/30 hover:bg-muted/30">
              <TableHead className="w-[30%]">Attendee</TableHead>
              <TableHead>Ticket category</TableHead>
              <TableHead>Registered</TableHead>
              <TableHead>Email</TableHead>
              <TableHead className="text-right">Details</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {registrations.map((registration, index) => (
              <TableRow
                key={
                  registration.registrationId ||
                  `${registration.email || "attendee"}-${index}`
                }
              >
                <TableCell className="max-w-0">
                  <AttendeeIdentity registration={registration} />
                </TableCell>
                <TableCell>
                  <Badge variant="outline">
                    {registration.ticketCategory || "—"}
                  </Badge>
                </TableCell>
                <TableCell>
                  <time
                    className="text-sm text-muted-foreground"
                    dateTime={registration.registeredAt || undefined}
                  >
                    {formatDashboardDate(registration.registeredAt, {
                      hour: "numeric",
                      minute: "2-digit",
                    })}
                  </time>
                </TableCell>
                <TableCell>
                  <RegistrationEmailStatusBadge
                    status={registration.emailStatus}
                  />
                </TableCell>
                <TableCell className="text-right">
                  <ViewDetailsButton
                    registration={registration}
                    onView={onView}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="flex flex-col gap-3 p-4 md:hidden">
        {registrations.map((registration, index) => (
          <RegistrationMobileCard
            key={
              registration.registrationId ||
              `${registration.email || "attendee"}-${index}`
            }
            registration={registration}
            onView={onView}
          />
        ))}
      </div>
    </>
  );
}
