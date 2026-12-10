import { useEffect, useState } from "react"
import {
  ArrowDown,
  ArrowUp,
  Check,
  CirclePlus,
  ClipboardList,
  LockKeyhole,
  Pencil,
  Save,
  Trash2,
} from "lucide-react"
import { toast } from "sonner"
import { useOutletContext } from "react-router-dom"
import { Alert, AlertDescription, AlertTitle } from "../../components/ui/alert"
import { Badge } from "../../components/ui/badge"
import { Button } from "../../components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../components/ui/card"
import { FormFieldDialog } from "../../components/events/management/FormFieldDialog"
import { Spinner } from "../../components/ui/spinner"
import { useUpdateRegistrationForm } from "../../hooks/registrations/useUpdateRegistrationForm"

function FieldCard({
  field,
  index,
  count,
  hasRegistrations,
  isReadOnly,
  onEdit,
  onRemove,
  onMove,
}) {
  const cannotRemove =
    isReadOnly ||
    field.locked ||
    (hasRegistrations && !field._draftId) ||
    count <= 1

  return (
    <Card>
      <CardContent className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
        <div className="flex min-w-0 flex-1 items-start gap-3">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted text-sm font-semibold text-muted-foreground">
            {index + 1}
          </div>
          <div className="flex min-w-0 flex-col gap-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-medium">{field.label}</h3>
              {field.isRequired && <Badge variant="secondary">Required</Badge>}
              {field.locked && (
                <Badge variant="outline">
                  <LockKeyhole data-icon="inline-start" />
                  Built-in
                </Badge>
              )}
            </div>
            <p className="text-sm text-muted-foreground">
              {field.type}
              {field.placeholder ? ` · ${field.placeholder}` : ""}
              {field.options?.length
                ? ` · ${field.options.length} options`
                : ""}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-1">
          <Button
            type="button"
            size="icon-sm"
            variant="ghost"
            onClick={() => onMove(index, -1)}
            disabled={isReadOnly || index === 0}
            aria-label={`Move ${field.label} up`}
          >
            <ArrowUp />
          </Button>
          <Button
            type="button"
            size="icon-sm"
            variant="ghost"
            onClick={() => onMove(index, 1)}
            disabled={isReadOnly || index === count - 1}
            aria-label={`Move ${field.label} down`}
          >
            <ArrowDown />
          </Button>
          <Button
            type="button"
            size="icon-sm"
            variant="ghost"
            onClick={onEdit}
            disabled={isReadOnly}
            aria-label={`Edit ${field.label}`}
          >
            <Pencil />
          </Button>
          <Button
            type="button"
            size="icon-sm"
            variant="ghost"
            onClick={onRemove}
            disabled={cannotRemove}
            aria-label={`Remove ${field.label}`}
          >
            <Trash2 />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

export function RegistrationFormPage() {
  const { event, eventId } = useOutletContext()
  const mutation = useUpdateRegistrationForm(eventId)
  const [fields, setFields] = useState(() => event.formFields || [])
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingField, setEditingField] = useState(null)
  const [isAdding, setIsAdding] = useState(false)
  const [serverError, setServerError] = useState("")
  const [isDirty, setIsDirty] = useState(false)
  const hasRegistrations = Number(event.registeredCount) > 0
  const isReadOnly = event.status === "cancelled"

  useEffect(() => {
    setFields(event.formFields || [])
    setIsDirty(false)
  }, [event.formFields])

  function openAddField() {
    setEditingField(null)
    setIsAdding(true)
    setDialogOpen(true)
  }

  function openEditField(field) {
    setEditingField(field)
    setIsAdding(false)
    setDialogOpen(true)
  }

  async function saveField(nextField) {
    if (isAdding) {
      if (fields.length >= 30) {
        throw new Error("A registration form can have at most 30 fields.")
      }
      setFields((current) => [
        ...current,
        { ...nextField, _draftId: `draft-${Date.now()}-${current.length}` },
      ])
    } else {
      setFields((current) =>
        current.map((field) =>
          field.key
            ? field.key === nextField.key
              ? { ...field, ...nextField }
              : field
            : field._draftId === nextField._draftId
              ? { ...field, ...nextField }
              : field,
        ),
      )
    }
    setIsDirty(true)
  }

  function removeField(field) {
    setFields((current) =>
      current.filter((item) =>
        field.key
          ? item.key !== field.key
          : item._draftId !== field._draftId,
      ),
    )
    setIsDirty(true)
  }

  function moveField(index, direction) {
    const target = index + direction
    if (target < 0 || target >= fields.length) return
    setFields((current) => {
      const next = [...current]
      ;[next[index], next[target]] = [next[target], next[index]]
      return next
    })
    setIsDirty(true)
  }

  async function saveForm() {
    setServerError("")
    try {
      const payload = fields.map(({ _draftId, ...field }) => field)
      await mutation.mutateAsync(payload)
      setIsDirty(false)
      toast.success("Registration form updated.")
    } catch (error) {
      setServerError(error.message || "The registration form could not be saved.")
    }
  }

  return (
    <div className="flex flex-col gap-5">
      <Card className="border-primary/20 bg-primary/[0.03]">
        <CardContent className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <ClipboardList />
            </div>
            <div className="flex flex-col gap-1">
              <h2 className="font-semibold">Registration form builder</h2>
              <p className="max-w-2xl text-sm text-muted-foreground">
                Arrange and customize the questions attendees answer when they
                register. Full Name and Email are built-in fields.
              </p>
            </div>
          </div>
          <Button
            type="button"
            variant="outline"
            onClick={openAddField}
            disabled={isReadOnly || fields.length >= 30}
          >
            <CirclePlus data-icon="inline-start" />
            Add field
          </Button>
        </CardContent>
      </Card>

      {hasRegistrations && (
        <Alert>
          <AlertTitle>Registrations already exist</AlertTitle>
          <AlertDescription>
            Existing fields cannot be removed or changed to a different answer
            type. You can still add fields, rename or reorder them, and update
            their options and rules.
          </AlertDescription>
        </Alert>
      )}
      {isReadOnly && (
        <Alert variant="destructive">
          <AlertTitle>This event is read-only</AlertTitle>
          <AlertDescription>
            Registration form fields cannot be changed for cancelled events.
          </AlertDescription>
        </Alert>
      )}
      {serverError && (
        <Alert variant="destructive">
          <AlertTitle>Could not save registration form</AlertTitle>
          <AlertDescription>{serverError}</AlertDescription>
        </Alert>
      )}

      {fields.length ? (
        <div className="flex flex-col gap-3">
          {fields.map((field, index) => (
            <FieldCard
              key={field.key || field._draftId || `new-field-${index}`}
              field={field}
              index={index}
              count={fields.length}
              hasRegistrations={hasRegistrations}
              isReadOnly={isReadOnly}
              onEdit={() => openEditField(field)}
              onRemove={() => removeField(field)}
              onMove={moveField}
            />
          ))}
        </div>
      ) : (
        <Card className="border-dashed">
          <CardContent className="flex flex-col items-center gap-3 py-12 text-center">
            <h3 className="font-semibold">No registration fields</h3>
            <p className="text-sm text-muted-foreground">
              Add at least one field before saving the form.
            </p>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Form changes</CardTitle>
          <CardDescription>
            {fields.length} of 30 fields · Changes are applied to the attendee
            registration form.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex justify-end border-t pt-4">
          <Button
            type="button"
            onClick={saveForm}
            disabled={!isDirty || mutation.isPending || isReadOnly || !fields.length}
          >
            {mutation.isPending ? (
              <Spinner data-icon="inline-start" />
            ) : isDirty ? (
              <Save data-icon="inline-start" />
            ) : (
              <Check data-icon="inline-start" />
            )}
            {mutation.isPending
              ? "Saving form..."
              : isDirty
                ? "Save form"
                : "All changes saved"}
          </Button>
        </CardContent>
      </Card>

      <FormFieldDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        field={editingField}
        typeDisabled={
          Boolean(editingField) &&
          (Boolean(editingField.locked) || hasRegistrations)
        }
        requiredDisabled={Boolean(editingField?.locked && editingField.isRequired)}
        onSave={saveField}
      />
    </div>
  )
}
