import { useId } from "react";
import { Palette, Type } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../ui/card";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "../../ui/field";
import { Input } from "../../ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../ui/select";
import { LANDING_PAGE_FONTS } from "../../../lib/landingPageEditor";

function ColorField({ label, description, value, onChange, disabled }) {
  const inputId = useId();

  return (
    <Field>
      <FieldLabel htmlFor={inputId}>{label}</FieldLabel>
      <div className="flex items-center gap-2">
        <Input
          id={inputId}
          type="color"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          disabled={disabled}
          className="h-9 w-12 cursor-pointer p-1"
          aria-label={`${label} color picker`}
        />
        <Input
          value={value}
          onChange={(event) => onChange(event.target.value)}
          disabled={disabled}
          maxLength={7}
          aria-label={`${label} hex value`}
          className="font-mono uppercase"
        />
      </div>
      <FieldDescription>{description}</FieldDescription>
    </Field>
  );
}

export function LandingPageThemeEditor({
  theme,
  onChange,
  disabled,
}) {
  const fontId = useId();

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Palette aria-hidden="true" className="size-4 text-primary" />
          Page style
        </CardTitle>
        <CardDescription>
          Set the colors and font used across the selected template.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <FieldGroup className="grid gap-5 md:grid-cols-2">
          <ColorField
            label="Accent color"
            description="Used for primary actions, links, and highlights."
            value={theme.primaryColor}
            onChange={(primaryColor) => onChange({ ...theme, primaryColor })}
            disabled={disabled}
          />
          <ColorField
            label="Background color"
            description="The page canvas behind event content."
            value={theme.backgroundColor}
            onChange={(backgroundColor) =>
              onChange({ ...theme, backgroundColor })
            }
            disabled={disabled}
          />
          <ColorField
            label="Text color"
            description="The default color for headings and body copy."
            value={theme.textColor}
            onChange={(textColor) => onChange({ ...theme, textColor })}
            disabled={disabled}
          />
          <Field>
            <FieldLabel htmlFor={fontId} className="gap-2">
              <Type aria-hidden="true" className="size-4 text-muted-foreground" />
              Font family
            </FieldLabel>
            <Select
              value={theme.fontFamily}
              onValueChange={(fontFamily) =>
                onChange({ ...theme, fontFamily })
              }
              disabled={disabled}
            >
              <SelectTrigger id={fontId} className="w-full">
                <SelectValue placeholder="Choose a font" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {LANDING_PAGE_FONTS.map((font) => (
                    <SelectItem key={font} value={font}>
                      {font}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
            <FieldDescription>
              A curated set of fonts available throughout Gatherly.
            </FieldDescription>
          </Field>
        </FieldGroup>
      </CardContent>
    </Card>
  );
}
