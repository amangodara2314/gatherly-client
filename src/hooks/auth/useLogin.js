import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useDispatch } from "react-redux"
import { QUERY_KEYS } from "../../constants/queryKeys"
import { sessionRestored } from "../../features/auth/authSlice"
import { authService } from "../../services/authService"

export function useLogin() {
  const dispatch = useDispatch()
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (credentials) => authService.login(credentials),
    onSuccess: (data) => {
      dispatch(sessionRestored(data))
      if (data?.user) {
        queryClient.setQueryData(QUERY_KEYS.AUTH.CURRENT_USER, data.user)
      }
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.AUTH.CURRENT_USER })
    },
  })
}
