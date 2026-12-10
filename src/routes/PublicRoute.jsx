import { Navigate, Outlet } from "react-router-dom"
import { PageLoader } from "../components/shared/PageLoader"
import { ROUTES, USER_ROLES } from "../constants/appConstants"
import { useAuth } from "../hooks/auth/useAuth"

export function PublicRoute() {
  const { isAuthenticated, isInitializing, user } = useAuth()

  if (isInitializing) {
    return <PageLoader label="Checking session..." />
  }

  if (isAuthenticated) {
    const destination =
      user?.role === USER_ROLES.ADMIN ? ROUTES.ADMIN : ROUTES.DASHBOARD
    return <Navigate to={destination} replace />
  }

  return <Outlet />
}
