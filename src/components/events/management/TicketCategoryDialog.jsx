import { useEffect, useState } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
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
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "../../ui/field"
import { Input } from "../../ui/input"
import { Spinner } from "../../ui/spinner"
import { Textarea } from "../../ui/textarea"

const categorySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Category name must be at least 2 characters.")
    .max(60, "Category name must be 60 characters or fewer."),
  description: z
    .string()
    .trim()
    .max(200, "Description must be 200 characters or fewer."),
  quantity: z.coerce
    .number()
    .int("Quantity must be a whole number.")
    .min(1, "Quantity must be at least 1.")
    .max(100000, "Quantity cannot exceed 100,000."),
})

export function TicketCategoryDialog({
  open,
  onOpenChange,
  category,
  onSave,
  isPending,
}) {
  const [serverError, setServerError] = useState("")
  const form = useForm({
    resolver: zodResolver(categorySchema),
    defaultValues: {
      name: "",
      description: "",
      quantity: 1,
    },
  })
  const { reset } = form

  useEffect(() => {
    if (!open) return
    setServerError("")
    reset({
      name: category?.name || "",
      description: category?.description || "",
      quantity: category?.quantity ?? 1,
    })
  }, [category, open, reset])

  async function submit(values) {
    setServerError("")
    try {
      await onSave({
        name: values.name.trim(),
        description: values.description.trim(),
        quantity: values.quantity,
      })
      onOpenChange(false)
    } catch (error) {
      setServerError(error.message || "The category could not be saved.")
    }
  }

  const nameError = form.formState.errors.name
  const descriptionError = form.formState.errors.description
  const quantityError = form.formState.errors.quantity

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {category ? "Edit ticket category" : "Create ticket category"}
          </DialogTitle>
          <DialogDescription>
            Set a clear name and the total number of seats available in this
            category.
          </DialogDescription>
        </DialogHeader>
        {serverError && (
          <Alert variant="destructive">
            <AlertTitle>Could not save category</AlertTitle>
            <AlertDescription>{serverError}</AlertDescription>
          </Alert>
        )}
        <form
          id="ticket-category-form"
          className="flex flex-col gap-4"
          noValidate
          onSubmit={form.handleSubmit(submit)}
        >
          <FieldGroup>
            <Field data-invalid={nameError ? true : undefined}>
              <FieldLabel htmlFor="ticket-category-name">Name</FieldLabel>
              <Input
                id="ticket-category-name"
                placeholder="General admission"
                aria-invalid={Boolean(nameError)}
                {...form.register("name")}
              />
              <FieldDescription>
                Use a distinct name that helps attendees choose the right
                ticket.
              </FieldDescription>
              {nameError && <FieldError>{nameError.message}</FieldError>}
            </Field>
            <Field data-invalid={descriptionError ? true : undefined}>
              <FieldLabel htmlFor="ticket-category-description">
                Description
              </FieldLabel>
              <Textarea
                id="ticket-category-description"
                placeholder="What does this ticket include?"
                aria-invalid={Boolean(descriptionError)}
                {...form.register("description")}
              />
              <FieldDescription>
                Optional, up to 200 characters.
              </FieldDescription>
              {descriptionError && (
                <FieldError>{descriptionError.message}</FieldError>
              )}
            </Field>
            <Field data-invalid={quantityError ? true : undefined}>
              <FieldLabel htmlFor="ticket-category-quantity">
                Total quantity
              </FieldLabel>
              <Input
                id="ticket-category-quantity"
                type="number"
                min="1"
                max="100000"
                step="1"
                aria-invalid={Boolean(quantityError)}
                {...form.register("quantity")}
              />
              <FieldDescription>
                Maximum number of tickets available, from 1 to 100,000.
              </FieldDescription>
              {quantityError && (
                <FieldError>{quantityError.message}</FieldError>
              )}
            </Field>
          </FieldGroup>
        </form>
        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={isPending}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            form="ticket-category-form"
            disabled={isPending}
          >
            {isPending && <Spinner data-icon="inline-start" />}
            {isPending ? "Saving..." : category ? "Save changes" : "Create category"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
