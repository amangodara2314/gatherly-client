import { Navigate, Outlet } from "react-router-dom"
import { ROUTES, USER_ROLES } from "../constants/appConstants"
import { useAuth } from "../hooks/auth/useAuth"

export function PublicRoute() {
  const { isAuthenticated, user } = useAuth()

  if (isAuthenticated) {
    const destination =
      user?.role === USER_ROLES.ADMIN ? ROUTES.ADMIN : ROUTES.DASHBOARD
    return <Navigate to={destination} replace />
  }

  return <Outlet />
}
