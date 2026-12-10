import { useMutation } from "@tanstack/react-query"
import { registrationService } from "../../services/registrationService"

export function useExportRegistrations() {
  return useMutation({
    mutationFn: (eventId) => registrationService.exportRegistrations(eventId),
  })
}
