import { useState } from "react"
import { AlertCircle, ArrowRight, CheckCircle2, Eye, EyeOff } from "lucide-react"
import { Link, useLocation, useNavigate } from "react-router-dom"
import { AuthShell } from "../../components/shared/AuthShell"
import { Alert, AlertDescription, AlertTitle } from "../../components/ui/alert"
import { Button } from "../../components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../components/ui/card"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "../../components/ui/field"
import { Input } from "../../components/ui/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "../../components/ui/input-group"
import { Spinner } from "../../components/ui/spinner"
import { BRAND, ROUTES, USER_ROLES } from "../../constants/appConstants"
import { useLogin } from "../../hooks/auth/useLogin"

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function LoginPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const loginMutation = useLogin()

  const registeredMessage = location.state?.registeredMessage || ""
  const initialEmail = location.state?.email || ""

  const [email, setEmail] = useState(initialEmail)
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [fieldErrors, setFieldErrors] = useState({})

  const validate = () => {
    const errors = {}
    const trimmedEmail = email.trim()

    if (!trimmedEmail) {
      errors.email = "Email address is required."
    } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
      errors.email = "Enter a valid email address."
    }

    if (!password) {
      errors.password = "Password is required."
    }

    setFieldErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!validate()) return

    try {
      const result = await loginMutation.mutateAsync({ email, password })
      const roleDestination =
        result?.user?.role === USER_ROLES.ADMIN
          ? ROUTES.ADMIN
          : ROUTES.DASHBOARD
      const redirectFrom = location.state?.from?.pathname
      const safeDestination =
        redirectFrom &&
        redirectFrom !== ROUTES.LOGIN &&
        redirectFrom !== ROUTES.SIGNUP
          ? redirectFrom
          : roleDestination

      navigate(safeDestination, { replace: true })
    } catch {
      // Error surfaced cleanly from loginMutation.error
    }
  }

  const backendError = loginMutation.error?.message

  return (
    <AuthShell
      badge="Organization access"
      title={`Welcome back to ${BRAND.name}.`}
      description="Sign in to manage your organization events, customize landing pages, and track participant registrations."
      footer={
        <p className="text-center text-xs text-muted-foreground">
          New to {BRAND.name}?{" "}
          <Link
            to={ROUTES.SIGNUP}
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            Create an organization account
          </Link>
        </p>
      }
    >
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Log in to your workspace</CardTitle>
          <CardDescription>
            Enter your email and password to access your dashboard.
          </CardDescription>
        </CardHeader>

        <CardContent className="flex flex-col gap-4">
          {registeredMessage && !backendError && (
            <Alert>
              <CheckCircle2 />
              <AlertTitle>Organization account created</AlertTitle>
              <AlertDescription>{registeredMessage}</AlertDescription>
            </Alert>
          )}

          {backendError && (
            <Alert variant="destructive">
              <AlertCircle />
              <AlertTitle>Unable to sign in</AlertTitle>
              <AlertDescription>{backendError}</AlertDescription>
            </Alert>
          )}

          <form
            id="login-form"
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col gap-5"
          >
            <FieldGroup>
              <Field data-invalid={fieldErrors.email ? "" : undefined}>
                <FieldLabel htmlFor="login-email">Email</FieldLabel>
                <Input
                  id="login-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@organization.org"
                  value={email}
                  aria-invalid={Boolean(fieldErrors.email)}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (fieldErrors.email) {
                      setFieldErrors((prev) => ({ ...prev, email: undefined }))
                    }
                  }}
                />
                <FieldError>{fieldErrors.email}</FieldError>
              </Field>

              <Field data-invalid={fieldErrors.password ? "" : undefined}>
                <FieldLabel htmlFor="login-password">Password</FieldLabel>
                <InputGroup>
                  <InputGroupInput
                    id="login-password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    value={password}
                    aria-invalid={Boolean(fieldErrors.password)}
                    onChange={(e) => {
                      setPassword(e.target.value)
                      if (fieldErrors.password) {
                        setFieldErrors((prev) => ({
                          ...prev,
                          password: undefined,
                        }))
                      }
                    }}
                  />
                  <InputGroupAddon>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-xs"
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                      onClick={() => setShowPassword((prev) => !prev)}
                    >
                      {showPassword ? <EyeOff /> : <Eye />}
                    </Button>
                  </InputGroupAddon>
                </InputGroup>
                <FieldError>{fieldErrors.password}</FieldError>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>

        <CardFooter className="border-t border-border bg-surface-subtle/50 pt-4">
          <Button
            type="submit"
            form="login-form"
            className="w-full"
            size="lg"
            disabled={loginMutation.isPending}
          >
            {loginMutation.isPending ? (
              <>
                <Spinner data-icon="inline-start" />
                Signing in...
              </>
            ) : (
              <>
                Log in
                <ArrowRight data-icon="inline-end" />
              </>
            )}
          </Button>
        </CardFooter>
      </Card>
    </AuthShell>
  )
}
