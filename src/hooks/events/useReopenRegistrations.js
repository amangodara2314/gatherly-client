import { useEventStatusMutation } from "./useEventStatusMutation"

export function useReopenRegistrations() {
  return useEventStatusMutation("reopen")
}
