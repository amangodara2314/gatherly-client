import { ChevronDown, ChevronUp, Rows3 } from "lucide-react";
import { cn } from "cn";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../ui/card";
import { Button } from "../../ui/button";
import { Field, FieldDescription, FieldLabel } from "../../ui/field";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../ui/select";
import { Switch } from "../../ui/switch";
import {
  LANDING_PAGE_SECTIONS,
  getLandingPageSectionKey,
} from "../../../lib/landingPageEditor";

export function LandingPageSectionList({
  sections,
  activeSectionKey,
  onSelect,
  onMove,
  onToggle,
  onAdd,
  disabled,
  togglePending,
}) {
  const addedTypes = new Set(sections.map((section) => section.type));
  const availableTypes = LANDING_PAGE_SECTIONS.filter(
    (section) => section.type !== "hero" && !addedTypes.has(section.type),
  );

  function handleAdd(type) {
    if (typeof type !== "string" || !type) return;
    onAdd(type);
  }

  return (
    <Card className="h-fit">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Rows3 aria-hidden="true" className="size-4 text-primary" />
          Page sections
        </CardTitle>
        <CardDescription>
          Arrange the content visitors see. The hero remains enabled.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-2">
        {sections.map((section, index) => {
          const sectionInfo = LANDING_PAGE_SECTIONS.find(
            (item) => item.type === section.type,
          );
          const key = getLandingPageSectionKey(section);

          return (
            <div
              key={key}
              className={cn(
                "flex min-w-0 items-center gap-1 rounded-xl border p-2 transition-colors",
                activeSectionKey === key
                ? "border-primary/40 bg-primary/[0.03]"
                  : "bg-background",
              )}
            >
              <Button
                type="button"
                variant="ghost"
                onClick={() => onSelect(key)}
                disabled={disabled}
                aria-current={activeSectionKey === key ? "true" : undefined}
                className="h-auto min-w-0 flex-1 justify-start px-2 py-2 text-left"
              >
                <span className="min-w-0">
                  <span className="block truncate text-sm font-medium">
                    {sectionInfo?.name || section.type}
                  </span>
                  <span className="block truncate text-xs text-muted-foreground">
                    {section.enabled ? "Visible on page" : "Hidden from page"}
                  </span>
                </span>
              </Button>
              <div className="flex shrink-0 items-center gap-0.5">
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  aria-label={`Move ${sectionInfo?.name || section.type} up`}
                  disabled={disabled || index === 0}
                  onClick={() => onMove(index, -1)}
                >
                  <ChevronUp />
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  aria-label={`Move ${sectionInfo?.name || section.type} down`}
                  disabled={disabled || index === sections.length - 1}
                  onClick={() => onMove(index, 1)}
                >
                  <ChevronDown />
                </Button>
              </div>
              <Field className="w-auto items-center px-1">
                <Switch
                  checked={section.enabled}
                  disabled={
                    disabled ||
                    togglePending ||
                    section.type === "hero"
                  }
                  aria-label={`Show ${sectionInfo?.name || section.type}`}
                  onCheckedChange={(enabled) => onToggle(section, enabled)}
                />
              </Field>
            </div>
          );
        })}

        <Field className="mt-2">
          <FieldLabel htmlFor="add-landing-section">Add a section</FieldLabel>
          <Select
            key={sections.length}
            defaultValue={null}
            onValueChange={handleAdd}
            disabled={disabled || !availableTypes.length || sections.length >= 9}
          >
            <SelectTrigger id="add-landing-section" className="w-full">
              <SelectValue
                placeholder={
                  sections.length >= 9
                    ? "Section limit reached"
                    : "Choose a section"
                }
              />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {availableTypes.map(({ type, name }) => (
                  <SelectItem key={type} value={type}>
                    {name}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
          <FieldDescription>
            Each section type can be added once, up to 9 sections.
          </FieldDescription>
        </Field>

      </CardContent>
    </Card>
  );
}
