import { useMutation, useQueryClient } from "@tanstack/react-query"
import { QUERY_KEYS } from "../../constants/queryKeys"
import { eventService } from "../../services/eventService"

export function useEventStatusMutation(action) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id }) => eventService.transitionEvent({ id, action }),
    onSuccess: (response, variables) => {
      const event = response?.data?.event
      if (event) {
        queryClient.setQueryData(
          QUERY_KEYS.EVENTS.DETAIL(variables.id),
          (current) => {
            if (!current?.data?.event) return current
            return {
              ...current,
              data: {
                ...current.data,
                event: { ...current.data.event, ...event },
              },
            }
          },
        )
      }

      return Promise.all([
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.EVENTS.ALL,
        }),
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.DASHBOARD,
        }),
      ])
    },
  })
}
