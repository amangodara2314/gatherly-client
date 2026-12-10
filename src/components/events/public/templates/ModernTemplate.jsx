import { useState } from "react";
import {
  ArrowDown,
  CalendarDays,
  Clock3,
  Globe2,
  MapPin,
  UsersRound,
} from "lucide-react";
import { Badge } from "../../../ui/badge";
import { Button } from "../../../ui/button";
import { EventGallery, PromoVideo } from "../EventMedia";
import { EventInformation, PublicEventFooter, ThemedButton } from "../PublicEventChrome";
import { LandingPageSectionRenderer } from "../LandingPageSectionRenderer";
import { PublicEventRegistration } from "../PublicEventRegistration";
import {
  canRegisterForEvent,
  formatEventDate,
  getPublicThemeStyle,
} from "../../../../lib/publicEventUtils";

function ModernHeader({ event, registrationOpen }) {
  const organizationName =
    event.organization?.name || event.organizer?.name || "Gatherly";

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-xl"
      style={{
        borderColor: "color-mix(in srgb, var(--event-text) 12%, transparent)",
        backgroundColor:
          "color-mix(in srgb, var(--event-background) 90%, transparent)",
      }}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a href="#top" className="min-w-0 truncate text-sm font-semibold">
          {organizationName}
          <span className="ml-2 hidden font-normal opacity-60 sm:inline">
            / {event.category || "Event"}
          </span>
        </a>
        {registrationOpen ? (
          <ThemedButton
            size="sm"
            render={<a href="#tickets" />}
            nativeButton={false}
          >
            Register
            <ArrowDown data-icon="inline-end" />
          </ThemedButton>
        ) : (
          <Button size="sm" variant="outline" disabled>
            Registration unavailable
          </Button>
        )}
      </div>
    </header>
  );
}

function ModernHero({ event, data, registrationOpen }) {
  const [imageFailed, setImageFailed] = useState(false);
  const title = data.heading?.trim() || event.name;
  const description =
    data.subheading?.trim() || event.description?.trim() || "";
  const date = formatEventDate(event.date, {
    weekday: undefined,
    month: "short",
  });
  const time = [event.startTime, event.endTime].filter(Boolean).join("–");
  const location =
    event.mode === "online" ? "Online" : event.venue || "Location to be announced";

  return (
    <section
      id="top"
      className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-8 sm:px-6 sm:py-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-12 lg:px-8 lg:py-16"
    >
      <div className="flex min-w-0 flex-col items-start">
        <Badge
          variant="outline"
          className="mb-5 rounded-full px-3 py-1"
          style={{
            color: "var(--event-primary)",
            borderColor:
              "color-mix(in srgb, var(--event-primary) 28%, transparent)",
            backgroundColor:
              "color-mix(in srgb, var(--event-primary) 6%, transparent)",
          }}
        >
          {event.category || "Gatherly event"}
        </Badge>
        <h1 className="max-w-3xl text-4xl font-semibold leading-[1.02] tracking-[-0.045em] text-balance sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-5 max-w-xl text-base leading-7 opacity-70 sm:text-lg">
            {description}
          </p>
        ) : null}
        <div className="mt-7 flex flex-wrap gap-2 text-sm">
          <span
            className="inline-flex items-center gap-2 rounded-full border px-3 py-2"
            style={{
              borderColor: "color-mix(in srgb, var(--event-text) 12%, transparent)",
              backgroundColor: "color-mix(in srgb, var(--event-background) 96%, var(--event-primary))",
            }}
          >
            <CalendarDays
              aria-hidden="true"
              className="size-4"
              style={{ color: "var(--event-primary)" }}
            />
            {date}
          </span>
          {time ? (
            <span
              className="inline-flex items-center gap-2 rounded-full border px-3 py-2"
              style={{
                borderColor: "color-mix(in srgb, var(--event-text) 12%, transparent)",
                backgroundColor: "color-mix(in srgb, var(--event-background) 96%, var(--event-primary))",
              }}
            >
              <Clock3
                aria-hidden="true"
                className="size-4"
                style={{ color: "var(--event-primary)" }}
              />
              {time}
            </span>
          ) : null}
          <span
            className="inline-flex items-center gap-2 rounded-full border px-3 py-2"
            style={{
              borderColor: "color-mix(in srgb, var(--event-text) 12%, transparent)",
              backgroundColor: "color-mix(in srgb, var(--event-background) 96%, var(--event-primary))",
            }}
          >
            {event.mode === "online" ? (
              <Globe2
                aria-hidden="true"
                className="size-4"
                style={{ color: "var(--event-primary)" }}
              />
            ) : (
              <MapPin
                aria-hidden="true"
                className="size-4"
                style={{ color: "var(--event-primary)" }}
              />
            )}
            <span className="max-w-48 truncate">{location}</span>
          </span>
        </div>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          {registrationOpen ? (
            <ThemedButton
              size="lg"
              render={<a href="#tickets" />}
              nativeButton={false}
              className="h-11 px-5"
            >
              {data.ctaText?.trim() || "Get your ticket"}
              <ArrowDown data-icon="inline-end" />
            </ThemedButton>
          ) : (
            <Button size="lg" variant="outline" disabled className="h-11 px-5">
              Registration unavailable
            </Button>
          )}
          {event.organizer?.name || event.organization?.name ? (
            <span className="inline-flex min-h-11 items-center gap-2 px-2 text-sm opacity-65">
              <UsersRound aria-hidden="true" className="size-4" />
              Hosted by {event.organizer?.name || event.organization?.name}
            </span>
          ) : null}
        </div>
      </div>
      <div
        className="relative aspect-[1.15] overflow-hidden rounded-2xl border shadow-sm sm:aspect-[1.3] lg:aspect-[1.1]"
        style={{
          borderColor: "color-mix(in srgb, var(--event-text) 12%, transparent)",
          backgroundColor:
            "color-mix(in srgb, var(--event-primary) 10%, var(--event-background))",
        }}
      >
        {event.bannerUrl && !imageFailed ? (
          <img
            src={event.bannerUrl}
            alt={`${event.name} event`}
            className="size-full object-cover"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div
            className="flex size-full items-center justify-center"
            style={{
              color:
                "color-mix(in srgb, var(--event-primary) 55%, var(--event-text))",
            }}
          >
            <CalendarDays
              aria-hidden="true"
              className="size-14"
            />
          </div>
        )}
        {event.bannerUrl && !imageFailed ? (
          <div
            className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 pt-20"
            style={{
              backgroundImage:
                "linear-gradient(to top, color-mix(in srgb, var(--event-text) 78%, transparent), transparent)",
              color: "var(--event-background)",
            }}
          >
            <span className="truncate text-sm font-medium">{event.name}</span>
            <Badge
              variant="secondary"
              className="shrink-0"
              style={{
                backgroundColor:
                  "color-mix(in srgb, var(--event-background) 90%, transparent)",
                color: "var(--event-text)",
              }}
            >
              {event.mode === "online" ? "Online" : "In person"}
            </Badge>
          </div>
        ) : null}
      </div>
    </section>
  );
}

export function ModernTemplate({ event, isPreview = false }) {
  const sections = Array.isArray(event.landingPage?.sections)
    ? event.landingPage.sections
    : [];
  const heroSection = sections.find(
    (section) => section?.type === "hero" && section.enabled !== false,
  );
  const registrationOpen = canRegisterForEvent(event);

  return (
    <main
      className="min-h-screen"
      data-event-template="modern"
      style={getPublicThemeStyle(event.landingPage?.theme)}
    >
      <ModernHeader event={event} registrationOpen={registrationOpen} />
      <LandingPageSectionRenderer
        sections={sections}
        variant="modern"
        renderHero={(data) => (
          <ModernHero
            event={event}
            data={data || {}}
            registrationOpen={registrationOpen}
          />
        )}
      />
      {!heroSection ? (
        <ModernHero event={event} data={{}} registrationOpen={registrationOpen} />
      ) : null}
      <EventInformation event={event} />
      <EventGallery urls={event.galleryUrls} eventName={event.name} />
      <PromoVideo url={event.promoVideoUrl} />
      <PublicEventRegistration
        event={event}
        slug={event.slug}
        isPreview={isPreview}
      />
      <PublicEventFooter event={event} />
    </main>
  );
}
