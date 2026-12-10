import { Navigate, Route, Routes } from "react-router-dom";
import { DashboardLayout } from "../components/layout/DashboardLayout";
import { ROUTES, USER_ROLES } from "../constants/appConstants";
import { AdminDashboardPage } from "../pages/admin/AdminDashboardPage";
import { CreateEventPage } from "../pages/organization/CreateEventPage";
import { DashboardPage } from "../pages/organization/DashboardPage";
import { EventsPage } from "../pages/organization/EventsPage";
import { EventDetailsPage } from "../pages/organization/EventDetailsPage";
import { EventManagementLayout } from "../components/events/management/EventManagementLayout";
import { TicketCategoriesPage } from "../pages/organization/TicketCategoriesPage";
import { RegistrationFormPage } from "../pages/organization/RegistrationFormPage";
import { RegistrationSettingsPage } from "../pages/organization/RegistrationSettingsPage";
import { EventRegistrationsPage } from "../pages/organization/EventRegistrationsPage";
import { LandingPageEditorPage } from "../pages/organization/LandingPageEditorPage";
import { HomePage } from "../pages/website/HomePage";
import { LoginPage } from "../pages/website/LoginPage";
import { SignupPage } from "../pages/website/SignupPage";
import { PublicEventPage } from "../pages/website/PublicEventPage";
import { RegistrationConfirmationPage } from "../pages/website/RegistrationConfirmationPage";
import { ProtectedRoute } from "./ProtectedRoute";
import { PublicRoute } from "./PublicRoute";

export function AppRouter() {
  return (
    <Routes>
      <Route path={ROUTES.HOME} element={<HomePage />} />
      <Route path="/event/:slug" element={<PublicEventPage />} />
      <Route
        path="/registration/confirmation/:registrationId"
        element={<RegistrationConfirmationPage />}
      />

      <Route element={<PublicRoute />}>
        <Route path={ROUTES.LOGIN} element={<LoginPage />} />
        <Route path={ROUTES.SIGNUP} element={<SignupPage />} />
      </Route>

      <Route element={<ProtectedRoute allowedRoles={[USER_ROLES.ORG]} />}>
        <Route path={ROUTES.DASHBOARD} element={<DashboardLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="events" element={<EventsPage />} />
          <Route path="events/new" element={<CreateEventPage />} />
          <Route path="events/:eventId" element={<EventDetailsPage />} />
          <Route
            path="events/:eventId/manage"
            element={<EventManagementLayout />}
          >
            <Route index element={<Navigate to="tickets" replace />} />
            <Route path="tickets" element={<TicketCategoriesPage />} />
            <Route
              path="registration-form"
              element={<RegistrationFormPage />}
            />
            <Route
              path="registration-settings"
              element={<RegistrationSettingsPage />}
            />
            <Route
              path="registrations"
              element={<EventRegistrationsPage />}
            />
            <Route
              path="landing-page"
              element={<LandingPageEditorPage />}
            />
          </Route>
          <Route
            path="*"
            element={<Navigate to={ROUTES.DASHBOARD} replace />}
          />
        </Route>
      </Route>

      <Route element={<ProtectedRoute allowedRoles={[USER_ROLES.ADMIN]} />}>
        <Route path={ROUTES.ADMIN} element={<AdminDashboardPage />} />
        <Route path={`${ROUTES.ADMIN}/*`} element={<AdminDashboardPage />} />
      </Route>

      <Route path="*" element={<Navigate to={ROUTES.HOME} replace />} />
    </Routes>
  );
}
