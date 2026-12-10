import { useEventStatusMutation } from "./useEventStatusMutation"

export function useCloseRegistrations() {
  return useEventStatusMutation("close")
}
