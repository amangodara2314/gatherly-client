import { useState } from "react"
import {
  Armchair,
  CirclePlus,
  Pencil,
  Ticket,
  Trash2,
  Users,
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
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "../../components/ui/dialog"
import { Progress } from "../../components/ui/progress"
import { Spinner } from "../../components/ui/spinner"
import { TicketCategoryDialog } from "../../components/events/management/TicketCategoryDialog"
import {
  useCreateTicketCategory,
  useDeleteTicketCategory,
  useUpdateTicketCategory,
} from "../../hooks/tickets/useTicketMutations"

function CategoryCard({ category, onEdit, onDelete, disabled }) {
  const quantity = Number(category.quantity) || 0
  const registered = Number(category.registered) || 0
  const remaining =
    category.remaining == null
      ? Math.max(quantity - registered, 0)
      : Number(category.remaining)
  const usage = quantity > 0 ? Math.min((registered / quantity) * 100, 100) : 0

  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between gap-4">
        <div className="flex min-w-0 flex-col gap-1.5">
          <CardTitle className="truncate">{category.name}</CardTitle>
          <CardDescription className="min-h-5">
            {category.description || "No description provided."}
          </CardDescription>
        </div>
        <Badge variant={remaining === 0 ? "secondary" : "outline"}>
          {remaining === 0 ? "Sold out" : `${remaining} remaining`}
        </Badge>
      </CardHeader>
      <CardContent className="flex flex-col gap-5">
        <div className="grid grid-cols-2 gap-3">
          <div className="flex items-center gap-2 rounded-lg bg-muted/60 p-3">
            <Armchair className="size-4 text-muted-foreground" />
            <div>
              <p className="text-xs text-muted-foreground">Total seats</p>
              <p className="font-semibold tabular-nums">{quantity}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 rounded-lg bg-muted/60 p-3">
            <Users className="size-4 text-muted-foreground" />
            <div>
              <p className="text-xs text-muted-foreground">Registered</p>
              <p className="font-semibold tabular-nums">{registered}</p>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-muted-foreground">Capacity used</span>
            <span className="font-medium tabular-nums">
              {Math.round(usage)}%
            </span>
          </div>
          <Progress value={usage} aria-label={`${category.name} capacity used`} />
        </div>
        <div className="flex justify-end gap-2 border-t pt-4">
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={onEdit}
            disabled={disabled}
          >
            <Pencil data-icon="inline-start" />
            Edit
          </Button>
          <Button
            type="button"
            size="sm"
            variant="destructive"
            onClick={onDelete}
            disabled={disabled || registered > 0}
            aria-label={`Delete ${category.name}`}
          >
            <Trash2 data-icon="inline-start" />
            Delete
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

export function TicketCategoriesPage() {
  const { event, eventId } = useOutletContext()
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingCategory, setEditingCategory] = useState(null)
  const [deleteCategory, setDeleteCategory] = useState(null)
  const createCategory = useCreateTicketCategory(eventId)
  const updateCategory = useUpdateTicketCategory(eventId)
  const removeCategory = useDeleteTicketCategory(eventId)
  const categories = event.ticketCategories || []
  const availableSeats = categories.reduce((total, category) => {
    const quantity = Number(category.quantity) || 0
    const registered = Number(category.registered) || 0
    const remaining =
      category.remaining == null
        ? Math.max(quantity - registered, 0)
        : Math.max(Number(category.remaining) || 0, 0)
    return total + remaining
  }, 0)
  const registeredCount = categories.reduce(
    (total, category) => total + (Number(category.registered) || 0),
    0,
  )
  const isPending =
    createCategory.isPending ||
    updateCategory.isPending ||
    removeCategory.isPending

  async function saveCategory(payload) {
    if (editingCategory) {
      await updateCategory.mutateAsync({
        categoryId: editingCategory._id,
        payload,
      })
      toast.success("Ticket category updated.")
    } else {
      await createCategory.mutateAsync(payload)
      toast.success("Ticket category created.")
    }
  }

  async function confirmDelete() {
    if (!deleteCategory) return
    try {
      await removeCategory.mutateAsync(deleteCategory._id)
      toast.success("Ticket category deleted.")
      setDeleteCategory(null)
    } catch (error) {
      toast.error(error.message || "The category could not be deleted.")
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h2 className="text-xl font-semibold tracking-tight">
            Ticket categories
          </h2>
          <p className="text-sm text-muted-foreground">
            Set ticket types and seat limits for your attendees.
          </p>
        </div>
        <Button
          type="button"
          onClick={() => {
            setEditingCategory(null)
            setDialogOpen(true)
          }}
          disabled={categories.length >= 10 || event.status === "cancelled"}
        >
          <CirclePlus data-icon="inline-start" />
          Add category
        </Button>
      </header>

      <div className="grid gap-3 sm:grid-cols-3">
        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Ticket />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Categories</p>
              <p className="text-xl font-semibold tabular-nums">
                {categories.length}
                <span className="text-sm font-normal text-muted-foreground">
                  {" "}
                  / 10
                </span>
              </p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Armchair />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Available seats</p>
              <p className="text-xl font-semibold tabular-nums">
                {availableSeats}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Users />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Registered</p>
              <p className="text-xl font-semibold tabular-nums">
                {registeredCount}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {categories.length >= 10 && (
        <Alert>
          <AlertTitle>Category limit reached</AlertTitle>
          <AlertDescription>
            Events can have up to 10 ticket categories. Edit or remove an
            unused category to make room.
          </AlertDescription>
        </Alert>
      )}

      {event.status === "cancelled" && (
        <Alert variant="destructive">
          <AlertTitle>This event can no longer be edited</AlertTitle>
          <AlertDescription>
            Ticket categories are read-only for cancelled events.
          </AlertDescription>
        </Alert>
      )}

      {categories.length ? (
        <div className="grid gap-4 md:grid-cols-2">
          {categories.map((category) => (
            <CategoryCard
              key={category._id}
              category={category}
              disabled={isPending || event.status === "cancelled"}
              onEdit={() => {
                setEditingCategory(category)
                setDialogOpen(true)
              }}
              onDelete={() => setDeleteCategory(category)}
            />
          ))}
        </div>
      ) : (
        <Card className="border-dashed">
          <CardContent className="flex flex-col items-center gap-3 py-12 text-center">
            <div className="flex size-12 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
              <Ticket />
            </div>
            <div className="flex flex-col gap-1">
              <h3 className="font-semibold">No ticket categories yet</h3>
              <p className="max-w-md text-sm text-muted-foreground">
                Add a category to define attendee capacity and make registration
                available for this event.
              </p>
            </div>
            <Button
              type="button"
              onClick={() => setDialogOpen(true)}
              disabled={event.status === "cancelled"}
            >
              <CirclePlus data-icon="inline-start" />
              Create first category
            </Button>
          </CardContent>
        </Card>
      )}

      <TicketCategoryDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        category={editingCategory}
        onSave={saveCategory}
        isPending={createCategory.isPending || updateCategory.isPending}
      />

      <Dialog
        open={Boolean(deleteCategory)}
        onOpenChange={(open) => {
          if (!open) {
            setDeleteCategory(null)
            removeCategory.reset()
          }
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete ticket category?</DialogTitle>
            <DialogDescription>
              {deleteCategory
                ? `“${deleteCategory.name}” will be permanently removed.`
                : ""}
              {" "}Categories with registrations cannot be deleted.
            </DialogDescription>
          </DialogHeader>
          {removeCategory.isError && (
            <Alert variant="destructive">
              <AlertTitle>Could not delete category</AlertTitle>
              <AlertDescription>
                {removeCategory.error.message}
              </AlertDescription>
            </Alert>
          )}
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setDeleteCategory(null)}
              disabled={removeCategory.isPending}
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant="destructive"
              onClick={confirmDelete}
              disabled={removeCategory.isPending}
            >
              {removeCategory.isPending && <Spinner data-icon="inline-start" />}
              {removeCategory.isPending ? "Deleting..." : "Delete category"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
