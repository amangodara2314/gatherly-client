import { ClassicTemplate } from "./templates/ClassicTemplate";
import { ElegantTemplate } from "./templates/ElegantTemplate";
import { ModernTemplate } from "./templates/ModernTemplate";

const TEMPLATES = {
  classic: ClassicTemplate,
  modern: ModernTemplate,
  elegant: ElegantTemplate,
};

export function TemplateRenderer({ event, isPreview = false }) {
  const Template = TEMPLATES[event?.landingPage?.template] || ClassicTemplate;
  return <Template event={event} isPreview={isPreview} />;
}
