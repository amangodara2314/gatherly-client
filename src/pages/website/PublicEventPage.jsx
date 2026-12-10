import { Link, useParams } from "react-router-dom";
import { Alert, AlertDescription, AlertTitle } from "../../components/ui/alert";
import { Button } from "../../components/ui/button";
import { Skeleton } from "../../components/ui/skeleton";
import {
  EventGallery,
  PromoVideo,
} from "../../components/events/public/EventMedia";
import {
  EventInformation,
  PublicEventFooter,
  PublicEventHeader,
  PublicEventHero,
} from "../../components/events/public/PublicEventChrome";
import { LandingPageSectionRenderer } from "../../components/events/public/LandingPageSectionRenderer";
import { PublicEventRegistration } from "../../components/events/public/PublicEventRegistration";
import {
  canRegisterForEvent,
  getPublicThemeStyle,
} from "../../lib/publicEventUtils";
import { ROUTES } from "../../constants/appConstants";
import { usePublicEvent } from "../../hooks/events/usePublicEvent";

function PublicEventLoading() {
  return (
    <main
      className="mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-8 px-4 py-10 sm:px-6 lg:px-8"
      aria-label="Loading event"
      aria-busy="true"
    >
      <Skeleton className="h-14 w-full" />
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="flex flex-col gap-4">
          <Skeleton className="h-5 w-32" />
          <Skeleton className="h-16 w-full max-w-xl" />
          <Skeleton className="h-24 w-full max-w-lg" />
          <Skeleton className="h-10 w-40" />
        </div>
        <Skeleton className="aspect-[1.18] w-full rounded-2xl" />
      </div>
      <Skeleton className="h-64 w-full rounded-2xl" />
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
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col justify-center px-4 py-16 sm:px-6">
      <Alert variant="destructive">
        <AlertTitle>
          {notFound ? "Event page not found" : "Event page unavailable"}
        </AlertTitle>
        <AlertDescription className="flex flex-col gap-4">
          <span>{message}</span>
          <div className="flex flex-wrap gap-2">
            {!notFound && (
              <Button type="button" variant="outline" onClick={() => onRetry()}>
                Try again
              </Button>
            )}
            <Button render={<Link to={ROUTES.HOME} />} nativeButton={false}>
              Return to Gatherly
            </Button>
          </div>
        </AlertDescription>
      </Alert>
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

  const sections = event.landingPage?.sections || [];
  const heroSection = sections.find((section) => section?.type === "hero");
  const heroData =
    heroSection?.data && typeof heroSection.data === "object"
      ? heroSection.data
      : {};
  const registrationOpen = canRegisterForEvent(event);

  return (
    <main
      className="min-h-screen"
      style={getPublicThemeStyle(event.landingPage?.theme)}
    >
      <PublicEventHeader event={event} registrationOpen={registrationOpen} />
      <PublicEventHero
        event={event}
        heroData={heroData}
        registrationOpen={registrationOpen}
      />
      <EventInformation event={event} />
      <LandingPageSectionRenderer sections={sections} />
      <EventGallery urls={event.galleryUrls} eventName={event.name} />
      <PromoVideo url={event.promoVideoUrl} />
      <PublicEventRegistration event={event} slug={slug} />
      <PublicEventFooter event={event} />
    </main>
  );
}
