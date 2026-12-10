import { EventGallery, PromoVideo } from "../EventMedia";
import {
  EventInformation,
  PublicEventFooter,
  PublicEventHeader,
  PublicEventHero,
} from "../PublicEventChrome";
import { LandingPageSectionRenderer } from "../LandingPageSectionRenderer";
import { PublicEventRegistration } from "../PublicEventRegistration";
import {
  canRegisterForEvent,
  getPublicThemeStyle,
} from "../../../../lib/publicEventUtils";

export function ClassicTemplate({ event, isPreview = false }) {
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
      data-event-template="classic"
      style={getPublicThemeStyle(event.landingPage?.theme)}
    >
      <PublicEventHeader event={event} registrationOpen={registrationOpen} />
      <LandingPageSectionRenderer
        sections={sections}
        variant="classic"
        renderHero={(heroData) => (
          <>
            <PublicEventHero
              event={event}
              heroData={heroData}
              registrationOpen={registrationOpen}
            />
            <EventInformation event={event} />
          </>
        )}
      />
      {!heroSection ? (
        <>
          <PublicEventHero
            event={event}
            heroData={{}}
            registrationOpen={registrationOpen}
          />
          <EventInformation event={event} />
        </>
      ) : null}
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
