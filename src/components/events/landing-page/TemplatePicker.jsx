import { Check, LayoutTemplate } from "lucide-react";
import { cn } from "cn";
import { Badge } from "../../ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../ui/card";
import { LANDING_PAGE_TEMPLATES } from "../../../lib/landingPageEditor";

function TemplateThumbnail({ template, event }) {
  const banner = event.bannerUrl;
  const title = event.name || "Your event";

  if (template === "modern") {
    return (
      <div className="relative flex h-28 overflow-hidden rounded-lg border bg-muted">
        {banner ? (
          <img
            src={banner}
            alt=""
            className="absolute inset-0 size-full object-cover"
          />
        ) : null}
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/35 to-transparent" />
        <div className="relative flex w-3/4 flex-col justify-center gap-2 p-3 text-background">
          <span className="h-1 w-8 rounded-full bg-background/70" />
          <span className="line-clamp-2 text-sm font-semibold">{title}</span>
          <span className="h-1.5 w-16 rounded-full bg-background/30" />
        </div>
      </div>
    );
  }

  if (template === "elegant") {
    return (
      <div className="flex h-28 flex-col items-center justify-center gap-2 rounded-lg border bg-background px-5 text-center">
        <span className="text-[9px] uppercase tracking-[0.3em] text-muted-foreground">
          {event.category || "Gathering"}
        </span>
        <span className="line-clamp-2 font-serif text-sm italic">{title}</span>
        <span className="h-px w-9 bg-primary/40" />
      </div>
    );
  }

  return (
    <div className="grid h-28 grid-cols-[1fr_0.75fr] overflow-hidden rounded-lg border bg-background">
      <div className="flex flex-col justify-center gap-2 p-3">
        <span className="h-1 w-8 rounded-full bg-primary/40" />
        <span className="line-clamp-2 text-sm font-semibold">{title}</span>
        <span className="h-1.5 w-14 rounded-full bg-muted-foreground/20" />
      </div>
      {banner ? (
        <img src={banner} alt="" className="size-full object-cover" />
      ) : (
        <div className="flex items-center justify-center bg-primary/10">
          <LayoutTemplate className="size-6 text-primary/70" />
        </div>
      )}
    </div>
  );
}

export function TemplatePicker({
  event,
  value,
  savedValue,
  onChange,
  disabled,
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Choose a template</CardTitle>
        <CardDescription>
          Select a visual direction. Your event content and registration flow
          stay the same.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-3 md:grid-cols-3">
        {LANDING_PAGE_TEMPLATES.map((template) => {
          const selected = value === template.id;
          const saved = savedValue === template.id;

          return (
            <button
              key={template.id}
              type="button"
              aria-pressed={selected}
              disabled={disabled}
              onClick={() => onChange(template.id)}
              className={cn(
                "group flex min-w-0 flex-col gap-3 rounded-xl border p-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-60",
                selected
                  ? "border-primary bg-primary/[0.03] ring-1 ring-primary/30"
                  : "hover:border-primary/40 hover:bg-muted/40",
              )}
            >
              <TemplateThumbnail template={template.id} event={event} />
              <span className="flex w-full items-start justify-between gap-2">
                <span className="flex min-w-0 flex-col gap-1">
                  <span className="text-sm font-semibold">{template.name}</span>
                  <span className="text-xs leading-5 text-muted-foreground">
                    {template.description}
                  </span>
                </span>
                {selected ? (
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Check aria-hidden="true" className="size-3.5" />
                  </span>
                ) : null}
              </span>
              <span className="flex min-h-5 items-center">
                {saved ? <Badge variant="secondary">Published design</Badge> : null}
              </span>
            </button>
          );
        })}
      </CardContent>
    </Card>
  );
}
