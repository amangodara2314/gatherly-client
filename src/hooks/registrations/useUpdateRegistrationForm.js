import { useMutation, useQueryClient } from "@tanstack/react-query"
import { QUERY_KEYS } from "../../constants/queryKeys"
import { registrationFormService } from "../../services/registrationFormService"

export function useUpdateRegistrationForm(eventId) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (fields) =>
      registrationFormService.updateFields({ eventId, fields }),
    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.EVENTS.DETAIL(eventId),
      }),
  })
}
