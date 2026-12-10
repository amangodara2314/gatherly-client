import { useEventStatusMutation } from "./useEventStatusMutation"

export function useUnpublishEvent() {
  return useEventStatusMutation("unpublish")
}
