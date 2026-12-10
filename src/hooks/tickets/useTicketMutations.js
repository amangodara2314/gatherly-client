import { useMutation, useQueryClient } from "@tanstack/react-query"
import { QUERY_KEYS } from "../../constants/queryKeys"
import { ticketService } from "../../services/ticketService"

function useInvalidateEvent(eventId) {
  const queryClient = useQueryClient()
  return () =>
    queryClient.invalidateQueries({
      queryKey: QUERY_KEYS.EVENTS.DETAIL(eventId),
    })
}

export function useCreateTicketCategory(eventId) {
  const invalidateEvent = useInvalidateEvent(eventId)
  return useMutation({
    mutationFn: (payload) => ticketService.createCategory({ eventId, payload }),
    onSuccess: invalidateEvent,
  })
}

export function useUpdateTicketCategory(eventId) {
  const invalidateEvent = useInvalidateEvent(eventId)
  return useMutation({
    mutationFn: ({ categoryId, payload }) =>
      ticketService.updateCategory({ eventId, categoryId, payload }),
    onSuccess: invalidateEvent,
  })
}

export function useDeleteTicketCategory(eventId) {
  const invalidateEvent = useInvalidateEvent(eventId)
  return useMutation({
    mutationFn: (categoryId) =>
      ticketService.deleteCategory({ eventId, categoryId }),
    onSuccess: invalidateEvent,
  })
}

export function useUpdateRegistrationSettings(eventId) {
  const invalidateEvent = useInvalidateEvent(eventId)
  return useMutation({
    mutationFn: (payload) =>
      ticketService.updateRegistrationSettings({ eventId, payload }),
    onSuccess: invalidateEvent,
  })
}
