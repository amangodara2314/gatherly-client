import { useEffect, useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../../ui/dialog"
import { Alert, AlertDescription, AlertTitle } from "../../ui/alert"
import { Button } from "../../ui/button"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "../../ui/field"
import { Input } from "../../ui/input"
import { Checkbox } from "../../ui/checkbox"
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "../../ui/select"
import { Textarea } from "../../ui/textarea"

const FIELD_TYPES = [
  { value: "text", label: "Short answer" },
  { value: "textarea", label: "Long answer" },
  { value: "email", label: "Email" },
  { value: "phone", label: "Phone" },
  { value: "number", label: "Number" },
  { value: "dropdown", label: "Dropdown" },
  { value: "radio", label: "Single choice" },
  { value: "checkbox", label: "Checkboxes" },
  { value: "date", label: "Date" },
]

const CHOICE_TYPES = new Set(["dropdown", "radio", "checkbox"])
const LIMIT_TYPES = new Set(["text", "textarea", "number"])

function fieldDefaults(field) {
  return {
    label: field?.label || "",
    type: field?.type || "text",
    isRequired: Boolean(field?.isRequired),
    placeholder: field?.placeholder || "",
    options: field?.options?.join("\n") || "",
    min: field?.min ?? "",
    max: field?.max ?? "",
  }
}

export function FormFieldDialog({
  open,
  onOpenChange,
  field,
  typeDisabled,
  requiredDisabled,
  onSave,
}) {
  const [values, setValues] = useState(fieldDefaults(field))
  const [error, setError] = useState("")

  useEffect(() => {
    if (!open) return
    setValues(fieldDefaults(field))
    setError("")
  }, [field, open])

  const isChoice = CHOICE_TYPES.has(values.type)
  const hasLimits = LIMIT_TYPES.has(values.type)

  function setValue(name, value) {
    setValues((current) => ({ ...current, [name]: value }))
    setError("")
  }

  async function submit(event) {
    event.preventDefault()
    const label = values.label.trim()
    if (!label || label.length > 100) {
      setError("Enter a field label between 1 and 100 characters.")
      return
    }

    const options = values.options
      .split("\n")
      .map((option) => option.trim())
      .filter(Boolean)

    if (isChoice) {
      const minimum = values.type === "checkbox" ? 1 : 2
      if (options.length < minimum || options.length > 30) {
        setError(`Add between ${minimum} and 30 options for this field.`)
        return
      }
      if (new Set(options.map((option) => option.toLowerCase())).size !== options.length) {
        setError("Options must be unique, ignoring letter case.")
        return
      }
      if (options.some((option) => option.length > 100)) {
        setError("Each option must be 100 characters or fewer.")
        return
      }
    }

    const parseLimit = (value) => (value === "" ? undefined : Number(value))
    const min = hasLimits ? parseLimit(values.min) : undefined
    const max = hasLimits ? parseLimit(values.max) : undefined
    if (
      [min, max].some((value) => value !== undefined && !Number.isFinite(value))
    ) {
      setError("Enter valid numeric limits.")
      return
    }
    if (
      values.type !== "number" &&
      [min, max].some(
        (value) => value !== undefined && (!Number.isInteger(value) || value < 0),
      )
    ) {
      setError("Text length limits must be whole numbers of 0 or more.")
      return
    }
    if (min !== undefined && max !== undefined && min > max) {
      setError("The minimum cannot be greater than the maximum.")
      return
    }

    const nextField = {
      ...(field?.key ? { key: field.key } : {}),
      ...(field?._draftId ? { _draftId: field._draftId } : {}),
      label,
      type: values.type,
      isRequired: values.isRequired,
      ...(values.placeholder.trim()
        ? { placeholder: values.placeholder.trim() }
        : {}),
      ...(isChoice ? { options } : {}),
      ...(min !== undefined ? { min } : {}),
      ...(max !== undefined ? { max } : {}),
    }

    try {
      await onSave(nextField)
      onOpenChange(false)
    } catch (saveError) {
      setError(saveError.message || "The field could not be saved.")
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{field ? "Edit form field" : "Add form field"}</DialogTitle>
          <DialogDescription>
            Configure the question attendees will see on the registration form.
          </DialogDescription>
        </DialogHeader>
        {error && (
          <Alert variant="destructive">
            <AlertTitle>Review this field</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        <form
          id="form-field-editor"
          className="flex flex-col gap-4"
          noValidate
          onSubmit={submit}
        >
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="form-field-label">Field label</FieldLabel>
              <Input
                id="form-field-label"
                value={values.label}
                onChange={(event) => setValue("label", event.target.value)}
                maxLength={100}
                placeholder="e.g. Company name"
              />
              <FieldDescription>
                A clear prompt, up to 100 characters.
              </FieldDescription>
            </Field>
            <Field>
              <FieldLabel htmlFor="form-field-type">Answer type</FieldLabel>
              <Select
                value={values.type}
                onValueChange={(value) => setValue("type", value)}
                disabled={typeDisabled}
              >
                <SelectTrigger id="form-field-type" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {FIELD_TYPES.map((type) => (
                      <SelectItem key={type.value} value={type.value}>
                        {type.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
              <FieldDescription>
                The answer type cannot be changed once registrations exist.
              </FieldDescription>
            </Field>
            <Field>
              <FieldLabel htmlFor="form-field-placeholder">
                Placeholder
              </FieldLabel>
              <Input
                id="form-field-placeholder"
                value={values.placeholder}
                onChange={(event) =>
                  setValue("placeholder", event.target.value)
                }
                maxLength={150}
                placeholder="Optional hint shown inside the input"
              />
            </Field>
            {isChoice && (
              <Field>
                <FieldLabel htmlFor="form-field-options">
                  Answer options
                </FieldLabel>
                <Textarea
                  id="form-field-options"
                  value={values.options}
                  onChange={(event) => setValue("options", event.target.value)}
                  placeholder={"Option one\nOption two"}
                />
                <FieldDescription>
                  Enter one option per line. Use 2–30 options for dropdowns and
                  single choice, or 1–30 for checkboxes.
                </FieldDescription>
              </Field>
            )}
            {hasLimits && (
              <div className="grid gap-4 sm:grid-cols-2">
                <Field>
                  <FieldLabel htmlFor="form-field-min">
                    Minimum {values.type === "number" ? "value" : "length"}
                  </FieldLabel>
                  <Input
                    id="form-field-min"
                    type="number"
                    step={values.type === "number" ? "any" : "1"}
                    min={values.type === "number" ? undefined : "0"}
                    value={values.min}
                    onChange={(event) => setValue("min", event.target.value)}
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="form-field-max">
                    Maximum {values.type === "number" ? "value" : "length"}
                  </FieldLabel>
                  <Input
                    id="form-field-max"
                    type="number"
                    step={values.type === "number" ? "any" : "1"}
                    min={values.type === "number" ? undefined : "0"}
                    value={values.max}
                    onChange={(event) => setValue("max", event.target.value)}
                  />
                </Field>
              </div>
            )}
            <Field orientation="horizontal">
              <Checkbox
                id="form-field-required"
                checked={values.isRequired}
                onCheckedChange={(checked) =>
                  setValue("isRequired", checked === true)
                }
                disabled={requiredDisabled}
              />
              <FieldLabel htmlFor="form-field-required">
                Require an answer
              </FieldLabel>
            </Field>
          </FieldGroup>
        </form>
        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>
          <Button type="submit" form="form-field-editor">
            {field ? "Save field" : "Add field"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
