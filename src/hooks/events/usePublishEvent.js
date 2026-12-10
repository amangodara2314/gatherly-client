import { useEventStatusMutation } from "./useEventStatusMutation"

export function usePublishEvent() {
  return useEventStatusMutation("publish")
}
