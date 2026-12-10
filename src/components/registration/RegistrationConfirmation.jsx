import { CalendarDays, CheckCircle2, Clock3, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Separator } from "../ui/separator";
import { ROUTES } from "../../constants/appConstants";
import { formatEventDate } from "../../lib/publicEventUtils";
import { RegistrationIdCard } from "./RegistrationIdCard";

function formatRegisteredAt(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Registration confirmed";
  return new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

function ConfirmationDetail({ icon: Icon, label, value }) {
  if (!value) return null;

  return (
    <div className="flex items-start gap-3">
      <Icon
        aria-hidden="true"
        className="mt-0.5 size-4 shrink-0 text-muted-foreground"
      />
      <div className="min-w-0">
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="mt-0.5 break-words text-sm font-medium">{value}</p>
      </div>
    </div>
  );
}

export function RegistrationConfirmation({ registration, event }) {
  const eventTime = [event.startTime, event.endTime]
    .filter(Boolean)
    .join(" – ");
  const eventDate = formatEventDate(event.date);

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl items-center px-4 py-10 sm:px-6">
      <Card className="w-full overflow-visible shadow-sm">
        <CardHeader className="items-center gap-4 pb-6 text-center">
          <div className="flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary">
            <CheckCircle2 aria-hidden="true" className="size-7" />
          </div>
          <Badge variant="secondary">Registration confirmed</Badge>
          <div className="flex flex-col gap-2">
            <CardTitle className="text-3xl font-semibold tracking-tight sm:text-4xl">
              You’re registered!
            </CardTitle>
            <CardDescription className="text-base">
              {event.name}
            </CardDescription>
          </div>
          <p className="text-sm text-muted-foreground">
            Thanks, {registration.name}. Your place is confirmed.
          </p>
        </CardHeader>

        <CardContent className="flex flex-col gap-6">
          <RegistrationIdCard registrationId={registration.registrationId} />

          <div className="grid gap-5 rounded-xl border p-4 sm:grid-cols-2 sm:p-5">
            <ConfirmationDetail
              icon={CalendarDays}
              label="Event date"
              value={eventDate}
            />
            <ConfirmationDetail
              icon={Clock3}
              label="Event time"
              value={eventTime}
            />
            {event.mode === "offline" && (
              <ConfirmationDetail
                icon={MapPin}
                label="Venue"
                value={event.venue}
              />
            )}
            <ConfirmationDetail
              icon={CheckCircle2}
              label="Ticket category"
              value={registration.ticketCategory}
            />
            <ConfirmationDetail
              icon={Clock3}
              label="Registered"
              value={formatRegisteredAt(registration.registeredAt)}
            />
          </div>

          <div className="flex flex-col gap-2 rounded-xl bg-muted/40 p-4 text-sm">
            <p className="font-medium">Confirmation email</p>
            <p className="text-muted-foreground">
              The organizer may send a confirmation email separately. Email
              delivery is best-effort and is not guaranteed.
            </p>
          </div>
        </CardContent>

        <Separator />
        <CardFooter className="justify-center pt-6">
          <Button
            render={<Link to={ROUTES.PUBLIC_EVENT(event.slug)} />}
            nativeButton={false}
          >
            Return to event page
          </Button>
        </CardFooter>
      </Card>
    </main>
  );
}
