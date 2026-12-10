import { EventLandingSection } from "./EventLandingSection";

export function LandingPageSectionRenderer({
  sections,
  variant = "classic",
  renderHero,
}) {
  const publicSections = Array.isArray(sections)
    ? sections.filter((section) => section && section.enabled !== false)
    : [];

  return publicSections.map((section, index) => {
    const key = section.id || `${section.type}-${index}`;
    if (section.type === "hero") {
      return (
        <div key={key}>
          {renderHero ? renderHero(section.data || {}, section) : null}
        </div>
      );
    }

    return (
      <EventLandingSection
        key={key}
        section={section}
        index={index}
        variant={variant}
      />
    );
  });
}
