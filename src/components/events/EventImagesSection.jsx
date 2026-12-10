import { useState } from "react"
import { Controller, useFormContext } from "react-hook-form"
import { ImagePlus } from "lucide-react"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "../ui/field"
import { Input } from "../ui/input"
import { Checkbox } from "../ui/checkbox"
import { getImageUrl } from "./eventUtils"
import { EventFormSection } from "./EventFormSection"

function ImageUploadField({ name, id, label, description, removeName, imageUrl }) {
  const { control, setValue } = useFormContext()
  const [selected, setSelected] = useState(false)

  return (
    <FieldGroup className="gap-3">
      <Controller
        name={name}
        control={control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid ? true : undefined}>
            <FieldLabel htmlFor={id}>{label}</FieldLabel>
            <Input
              id={id}
              name={field.name}
              ref={field.ref}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              aria-invalid={fieldState.invalid}
              onBlur={field.onBlur}
              onChange={(event) => {
                const files = event.target.files
                field.onChange(files)
                const hasFile = Boolean(files?.length)
                setSelected(hasFile)
                if (hasFile) setValue(removeName, false)
              }}
            />
            <FieldDescription>{description}</FieldDescription>
            {fieldState.error && (
              <FieldError>{fieldState.error.message}</FieldError>
            )}
          </Field>
        )}
      />
      {imageUrl && (
        <Controller
          name={removeName}
          control={control}
          render={({ field }) => (
            <Field
              orientation="horizontal"
              data-disabled={selected || undefined}
            >
              <Checkbox
                id={`remove-${id}`}
                checked={field.value}
                disabled={selected}
                onCheckedChange={(checked) => field.onChange(Boolean(checked))}
              />
              <div className="flex flex-col gap-1">
                <FieldLabel htmlFor={`remove-${id}`}>
                  Remove current {name === "banner" ? "banner" : "logo"}
                </FieldLabel>
                <FieldDescription>
                  The current image will be removed when you save.
                </FieldDescription>
              </div>
            </Field>
          )}
        />
      )}
    </FieldGroup>
  )
}

export function EventImagesSection({ event }) {
  const bannerUrl = getImageUrl(event?.bannerUrl || event?.banner)
  const logoUrl = getImageUrl(event?.logoUrl || event?.logo)

  return (
    <EventFormSection
      icon={ImagePlus}
      title="Event images"
      description="Add visual assets to make your event page recognizable."
    >
      <FieldGroup className="grid gap-5 md:grid-cols-2">
        <ImageUploadField
          name="banner"
          id="event-banner"
          label="Banner image"
          description="Wide artwork used at the top of the event page. JPEG, PNG, or WebP; up to 2 MB."
          removeName="removeBanner"
          imageUrl={bannerUrl}
        />
        <ImageUploadField
          name="logo"
          id="event-logo"
          label="Event logo"
          description="Optional event or brand mark. JPEG, PNG, or WebP; up to 2 MB."
          removeName="removeLogo"
          imageUrl={logoUrl}
        />
      </FieldGroup>
    </EventFormSection>
  )
}
