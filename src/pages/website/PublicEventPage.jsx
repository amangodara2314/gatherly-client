import { Link, useParams } from "react-router-dom";
import { AlertCircle } from "lucide-react";
import { Button } from "../../components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";
import { Skeleton } from "../../components/ui/skeleton";
import { TemplateRenderer } from "../../components/events/public/TemplateRenderer";
import { ROUTES } from "../../constants/appConstants";
import { usePublicEvent } from "../../hooks/events/usePublicEvent";

function PublicEventLoading() {
  return (
    <main
      className="mx-auto flex min-h-svh w-full max-w-7xl flex-col gap-8 px-4 py-6 sm:px-6 sm:py-8 lg:px-8"
      aria-label="Loading event"
      aria-busy="true"
    >
      <header className="flex h-16 items-center justify-between border-b pb-3">
        <div className="flex items-center gap-3">
          <Skeleton className="size-10 rounded-xl" />
          <div className="flex flex-col gap-2">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-3 w-20" />
          </div>
        </div>
        <Skeleton className="h-9 w-28 rounded-lg" />
      </header>
      <section className="grid items-center gap-8 py-2 lg:grid-cols-2">
        <div className="flex flex-col gap-4">
          <Skeleton className="h-6 w-40 rounded-full" />
          <Skeleton className="h-12 w-full max-w-xl" />
          <Skeleton className="h-7 w-4/5 max-w-lg" />
          <Skeleton className="h-20 w-full max-w-lg" />
          <div className="grid gap-2 sm:grid-cols-3">
            <Skeleton className="h-16 rounded-xl" />
            <Skeleton className="h-16 rounded-xl" />
            <Skeleton className="h-16 rounded-xl" />
          </div>
          <Skeleton className="h-11 w-40 rounded-lg" />
        </div>
        <Skeleton className="aspect-[1.05] w-full rounded-2xl sm:aspect-[1.25]" />
      </section>
      <Skeleton className="h-48 w-full rounded-2xl" />
    </main>
  );
}

function PublicEventUnavailable({ error, onRetry }) {
  const notFound = error?.response?.status === 404;
  const message = notFound
    ? "This event page may have been unpublished or the link may be incorrect."
    : error?.response?.data?.message ||
      error?.message ||
      "Please try again in a moment.";

  return (
    <main className="flex min-h-svh items-center justify-center bg-background px-4 py-12">
      <Card className="w-full max-w-lg gap-0 overflow-hidden rounded-2xl shadow-sm">
        <CardHeader className="gap-3 border-b bg-muted/30 px-5 py-5 sm:px-6">
          <span className="flex size-10 items-center justify-center rounded-xl bg-destructive/10 text-destructive">
            <AlertCircle aria-hidden="true" className="size-5" />
          </span>
          <div className="flex flex-col gap-1.5">
            <CardTitle className="text-xl tracking-tight">
              {notFound ? "Event page not found" : "Event page unavailable"}
            </CardTitle>
            <CardDescription className="leading-6">{message}</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2 px-5 py-5 sm:px-6">
          {!notFound && (
            <Button type="button" variant="outline" onClick={() => onRetry()}>
              Try again
            </Button>
          )}
          <Button render={<Link to={ROUTES.HOME} />} nativeButton={false}>
            Return to Gatherly
          </Button>
        </CardContent>
      </Card>
    </main>
  );
}

export function PublicEventPage() {
  const { slug } = useParams();
  const eventQuery = usePublicEvent(slug);
  const event = eventQuery.data?.data?.event ?? eventQuery.data?.event ?? null;

  if (eventQuery.isLoading) return <PublicEventLoading />;
  if (eventQuery.isError || !event) {
    return (
      <PublicEventUnavailable
        error={eventQuery.error}
        onRetry={eventQuery.refetch}
      />
    );
  }

  return <TemplateRenderer event={event} />;
}
