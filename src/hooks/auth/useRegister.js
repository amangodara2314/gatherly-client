import { useMutation } from "@tanstack/react-query"
import { authService } from "../../services/authService"

export function useRegister() {
  return useMutation({
    mutationFn: (payload) => authService.register(payload),
  })
}
