import { useMutation } from "@tanstack/react-query"
import { registrationService } from "../../services/registrationService"

export function useRegisterForEvent() {
  return useMutation({
    mutationFn: ({ slug, payload }) =>
      registrationService.registerGuest({ slug, payload }),
    retry: false,
    gcTime: 0,
  })
}
