import { useState } from "react";
import { ArrowDown, ArrowUpRight, CalendarDays, MapPin } from "lucide-react";
import { Button } from "../../../ui/button";
import { EventGallery, PromoVideo } from "../EventMedia";
import { EventInformation, PublicEventFooter, ThemedButton } from "../PublicEventChrome";
import { LandingPageSectionRenderer } from "../LandingPageSectionRenderer";
import { PublicEventRegistration } from "../PublicEventRegistration";
import {
  canRegisterForEvent,
  formatEventDate,
  getOrganizationInitials,
  getPublicThemeStyle,
} from "../../../../lib/publicEventUtils";

function ElegantHeader({ event, registrationOpen }) {
  const organization = event.organization || event.organizer || {};
  const [logoFailed, setLogoFailed] = useState(false);

  return (
    <header
      className="border-b"
      style={{
        borderColor: "color-mix(in srgb, var(--event-text) 14%, transparent)",
      }}
    >
      <div className="mx-auto flex min-h-20 max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <a href="#top" className="flex min-w-0 items-center gap-3">
          {organization.logoUrl && !logoFailed ? (
            <img
              src={organization.logoUrl}
              alt=""
              className="size-9 rounded-full object-cover"
              onError={() => setLogoFailed(true)}
            />
          ) : (
            <span
              className="flex size-9 items-center justify-center rounded-full text-xs font-medium"
              style={{
                backgroundColor:
                  "color-mix(in srgb, var(--event-primary) 10%, transparent)",
                color: "var(--event-primary)",
              }}
            >
              {getOrganizationInitials(organization.name)}
            </span>
          )}
          <span className="min-w-0">
            <span className="block truncate text-sm font-medium">
              {organization.name || "Gatherly"}
            </span>
            <span className="block text-[10px] uppercase tracking-[0.18em] opacity-55">
              Invitation
            </span>
          </span>
        </a>
        {registrationOpen ? (
          <ThemedButton
            size="sm"
            render={<a href="#tickets" />}
            nativeButton={false}
          >
            Reserve a place
            <ArrowUpRight data-icon="inline-end" />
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

function ElegantHero({ event, data, registrationOpen }) {
  const [imageFailed, setImageFailed] = useState(false);
  const title = data.heading?.trim() || event.name;
  const description =
    data.subheading?.trim() || event.description?.trim() || "";

  return (
    <section
      id="top"
      className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 sm:px-6 sm:py-16 lg:grid-cols-[minmax(0,1fr)_minmax(280px,0.78fr)] lg:gap-16 lg:px-8 lg:py-20"
    >
      <div className="flex flex-col items-start">
        <p
          className="text-[10px] font-medium uppercase tracking-[0.28em]"
          style={{ color: "var(--event-primary)" }}
        >
          {event.category || "A Gatherly event"}
        </p>
        <h1 className="mt-4 max-w-3xl text-4xl font-normal leading-[1.08] tracking-tight text-balance sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-5 max-w-xl text-base leading-7 opacity-70">
            {description}
          </p>
        ) : null}
        <div
          className="mt-7 grid w-full max-w-xl gap-3 border-y py-4 sm:grid-cols-2"
          style={{
            borderColor:
              "color-mix(in srgb, var(--event-text) 14%, transparent)",
          }}
        >
          <span className="flex items-center gap-2 text-sm">
            <CalendarDays
              aria-hidden="true"
              className="size-4"
              style={{ color: "var(--event-primary)" }}
            />
            {formatEventDate(event.date, {
              weekday: undefined,
              month: "long",
            })}
          </span>
          <span className="flex items-center gap-2 text-sm">
            <MapPin
              aria-hidden="true"
              className="size-4"
              style={{ color: "var(--event-primary)" }}
            />
            {event.mode === "online" ? "Online gathering" : event.venue || "Venue details soon"}
          </span>
        </div>
        <div className="mt-7">
          {registrationOpen ? (
            <ThemedButton
              size="lg"
              render={<a href="#tickets" />}
              nativeButton={false}
              className="h-11 px-5"
            >
              {data.ctaText?.trim() || "Reserve your place"}
              <ArrowDown data-icon="inline-end" />
            </ThemedButton>
          ) : (
            <Button size="lg" variant="outline" disabled className="h-11 px-5">
              Registration unavailable
            </Button>
          )}
        </div>
      </div>
      <div
        className="relative aspect-[0.92] overflow-hidden rounded-[48%_48%_1rem_1rem] border sm:aspect-[1.1] lg:aspect-[0.9]"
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
          <div className="flex size-full items-center justify-center">
            <span
              className="text-6xl italic"
              style={{
                color:
                  "color-mix(in srgb, var(--event-primary) 55%, var(--event-text))",
              }}
            >
              {getOrganizationInitials(event.name)}
            </span>
          </div>
        )}
        {event.bannerUrl && !imageFailed ? (
          <div
            className="absolute inset-x-0 bottom-0 p-5 pt-20 text-center text-sm"
            style={{
              backgroundImage:
                "linear-gradient(to top, color-mix(in srgb, var(--event-text) 72%, transparent), transparent)",
              color: "var(--event-background)",
            }}
          >
            {event.name}
          </div>
        ) : null}
      </div>
    </section>
  );
}

export function ElegantTemplate({ event, isPreview = false }) {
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
      data-event-template="elegant"
      style={getPublicThemeStyle(event.landingPage?.theme)}
    >
      <ElegantHeader event={event} registrationOpen={registrationOpen} />
      <LandingPageSectionRenderer
        sections={sections}
        variant="elegant"
        renderHero={(data) => (
          <ElegantHero
            event={event}
            data={data || {}}
            registrationOpen={registrationOpen}
          />
        )}
      />
      {!heroSection ? (
        <ElegantHero event={event} data={{}} registrationOpen={registrationOpen} />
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
