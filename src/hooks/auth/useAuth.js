import { useCallback } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { ROUTES } from "../../constants/appConstants";
import { loggedOut } from "../../features/auth/authSlice";
import { clearAccessToken } from "../../config/axios";
import { authService } from "../../services/authService";

export function useAuth() {
  const dispatch = useDispatch();
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const { accessToken, user, isInitializing } = useSelector(
    (state) => state.auth,
  );

  const { mutate: requestLogout } = useMutation({
    mutationFn: () => authService.logout(),
    onError: (error) => {
      toast.error(error.message || "Unable to complete server logout.");
    },
    onSettled: () => {
      clearAccessToken();
      dispatch(loggedOut());
      queryClient.clear();
      navigate(ROUTES.LOGIN, { replace: true });
    },
  });

  const logout = useCallback(() => {
    requestLogout();
  }, [requestLogout]);

  return {
    user,
    accessToken,
    isAuthenticated: Boolean(accessToken && user),
    isInitializing,
    logout,
  };
}
