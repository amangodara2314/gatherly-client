import { useMutation, useQueryClient } from "@tanstack/react-query"
import { QUERY_KEYS } from "../../constants/queryKeys"
import { eventService } from "../../services/eventService"

export function useUpdateEvent() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, payload }) => eventService.updateEvent({ id, payload }),
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.EVENTS.ALL })
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.DASHBOARD })
      if (variables?.id) {
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.EVENTS.DETAIL(variables.id),
        })
      }
    },
  })
}
