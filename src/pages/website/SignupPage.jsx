import { useState } from "react"
import { AlertCircle, ArrowRight, Eye, EyeOff } from "lucide-react"
import { Link, useNavigate } from "react-router-dom"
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
  FieldDescription,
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
import { Separator } from "../../components/ui/separator"
import { Spinner } from "../../components/ui/spinner"
import { Textarea } from "../../components/ui/textarea"
import {
  AUTH_VALIDATION,
  BRAND,
  ROUTES,
} from "../../constants/appConstants"
import { useRegister } from "../../hooks/auth/useRegister"

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function SignupPage() {
  const navigate = useNavigate()
  const registerMutation = useRegister()

  const [form, setForm] = useState({
    name: "",
    orgName: "",
    email: "",
    phone: "",
    password: "",
    logo: null,
    description: "",
  })
  const [showPassword, setShowPassword] = useState(false)
  const [fieldErrors, setFieldErrors] = useState({})

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    if (fieldErrors[key]) {
      setFieldErrors((prev) => ({ ...prev, [key]: undefined }))
    }
  }

  const validate = () => {
    const errors = {}

    if (!form.name.trim()) {
      errors.name = "Your name is required."
    }

    if (!form.orgName.trim()) {
      errors.orgName = "Organization name is required."
    } else if (form.orgName.trim().length > AUTH_VALIDATION.MAX_ORG_NAME_LENGTH) {
      errors.orgName = `Organization name must be ${AUTH_VALIDATION.MAX_ORG_NAME_LENGTH} characters or less.`
    }

    if (!form.email.trim()) {
      errors.email = "Email address is required."
    } else if (!EMAIL_PATTERN.test(form.email.trim())) {
      errors.email = "Enter a valid email address."
    }

    if (!form.phone.trim()) {
      errors.phone = "Phone number is required."
    } else if (form.phone.replace(/\D/g, "").length < 7) {
      errors.phone = "Enter a valid contact phone number."
    }

    if (!form.password) {
      errors.password = "Password is required."
    } else if (form.password.length < AUTH_VALIDATION.MIN_PASSWORD_LENGTH) {
      errors.password = `Password must be at least ${AUTH_VALIDATION.MIN_PASSWORD_LENGTH} characters.`
    }

    if (form.logo && !form.logo.type.startsWith("image/")) {
      errors.logo = "Choose an image file."
    } else if (
      form.logo &&
      form.logo.size >= AUTH_VALIDATION.MAX_LOGO_SIZE_BYTES
    ) {
      errors.logo = "Logo must be smaller than 2 MB."
    }

    if (form.description.trim().length > AUTH_VALIDATION.MAX_DESCRIPTION_LENGTH) {
      errors.description = `Description must be ${AUTH_VALIDATION.MAX_DESCRIPTION_LENGTH} characters or less.`
    }

    setFieldErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!validate()) return

    try {
      const result = await registerMutation.mutateAsync(form)
      navigate(ROUTES.LOGIN, {
        replace: true,
        state: {
          registeredMessage: result.message,
          email: form.email.trim().toLowerCase(),
        },
      })
    } catch {
      // Error surfaced cleanly via registerMutation.error
    }
  }

  const backendError = registerMutation.error?.message
  const backendDetails = registerMutation.error?.details

  return (
    <AuthShell
      badge="Free organization account"
      title={`Launch your organization on ${BRAND.name}.`}
      description="Set up your organization profile in under a minute. Create events, build custom landing pages, and collect registrations without payment setup."
      footer={
        <p className="text-center text-xs text-muted-foreground">
          Already have an organization account?{" "}
          <Link
            to={ROUTES.LOGIN}
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            Log in
          </Link>
        </p>
      }
    >
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Create organization account</CardTitle>
          <CardDescription>
            Register your organization to publish events and manage participants.
          </CardDescription>
        </CardHeader>

        <CardContent className="flex flex-col gap-4">
          {backendError && (
            <Alert variant="destructive">
              <AlertCircle />
              <AlertTitle>Registration failed</AlertTitle>
              <AlertDescription>
                <span>{backendError}</span>
                {backendDetails &&
                  typeof backendDetails === "object" &&
                  Object.keys(backendDetails).length > 0 && (
                    <span>
                      {Object.values(backendDetails)
                        .filter((val) => typeof val === "string")
                        .join(" ")}
                    </span>
                  )}
              </AlertDescription>
            </Alert>
          )}

          <form
            id="signup-form"
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col gap-5"
          >
            <FieldGroup>
              <Field data-invalid={fieldErrors.name ? "" : undefined}>
                <FieldLabel htmlFor="signup-name">Your name</FieldLabel>
                <Input
                  id="signup-name"
                  name="name"
                  autoComplete="name"
                  required
                  placeholder="Your full name"
                  value={form.name}
                  aria-invalid={Boolean(fieldErrors.name)}
                  onChange={(e) => updateField("name", e.target.value)}
                />
                <FieldError>{fieldErrors.name}</FieldError>
              </Field>

              <Field data-invalid={fieldErrors.orgName ? "" : undefined}>
                <FieldLabel htmlFor="signup-org-name">
                  Organization name
                </FieldLabel>
                <Input
                  id="signup-org-name"
                  name="orgName"
                  required
                  placeholder="Northstar Design Collective"
                  value={form.orgName}
                  aria-invalid={Boolean(fieldErrors.orgName)}
                  onChange={(e) => updateField("orgName", e.target.value)}
                />
                <FieldError>{fieldErrors.orgName}</FieldError>
              </Field>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field data-invalid={fieldErrors.email ? "" : undefined}>
                  <FieldLabel htmlFor="signup-email">Work email</FieldLabel>
                  <Input
                    id="signup-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    placeholder="team@organization.org"
                    value={form.email}
                    aria-invalid={Boolean(fieldErrors.email)}
                    onChange={(e) => updateField("email", e.target.value)}
                  />
                  <FieldError>{fieldErrors.email}</FieldError>
                </Field>

                <Field data-invalid={fieldErrors.phone ? "" : undefined}>
                  <FieldLabel htmlFor="signup-phone">Phone number</FieldLabel>
                  <Input
                    id="signup-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    required
                    placeholder="9876543210"
                    value={form.phone}
                    aria-invalid={Boolean(fieldErrors.phone)}
                    onChange={(e) => updateField("phone", e.target.value)}
                  />
                  <FieldError>{fieldErrors.phone}</FieldError>
                </Field>
              </div>

              <Field data-invalid={fieldErrors.password ? "" : undefined}>
                <FieldLabel htmlFor="signup-password">Password</FieldLabel>
                <InputGroup>
                  <InputGroupInput
                    id="signup-password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    required
                    placeholder="Minimum 8 characters"
                    value={form.password}
                    aria-invalid={Boolean(fieldErrors.password)}
                    onChange={(e) => updateField("password", e.target.value)}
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
                <FieldDescription>
                  Use at least {AUTH_VALIDATION.MIN_PASSWORD_LENGTH} characters
                  with a mix of letters and numbers.
                </FieldDescription>
                <FieldError>{fieldErrors.password}</FieldError>
              </Field>

              <Separator />

              <Field data-invalid={fieldErrors.logo ? "" : undefined}>
                <FieldLabel htmlFor="signup-logo">
                  Organization logo{" "}
                  <span className="font-normal text-muted-foreground">
                    (optional)
                  </span>
                </FieldLabel>
                <Input
                  id="signup-logo"
                  name="logo"
                  type="file"
                  accept="image/*"
                  aria-invalid={Boolean(fieldErrors.logo)}
                  onChange={(e) =>
                    updateField("logo", e.target.files?.[0] || null)
                  }
                />
                <FieldDescription>Image file, smaller than 2 MB.</FieldDescription>
                <FieldError>{fieldErrors.logo}</FieldError>
              </Field>

              <Field data-invalid={fieldErrors.description ? "" : undefined}>
                <FieldLabel htmlFor="signup-description">
                  Organization description{" "}
                  <span className="font-normal text-muted-foreground">
                    (optional)
                  </span>
                </FieldLabel>
                <Textarea
                  id="signup-description"
                  name="description"
                  placeholder="Briefly describe your community, mission, or the events you host."
                  value={form.description}
                  aria-invalid={Boolean(fieldErrors.description)}
                  onChange={(e) => updateField("description", e.target.value)}
                />
                <FieldError>{fieldErrors.description}</FieldError>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>

        <CardFooter className="border-t border-border bg-surface-subtle/50 pt-4">
          <Button
            type="submit"
            form="signup-form"
            className="w-full"
            size="lg"
            disabled={registerMutation.isPending}
          >
            {registerMutation.isPending ? (
              <>
                <Spinner data-icon="inline-start" />
                Creating organization...
              </>
            ) : (
              <>
                Create organization account
                <ArrowRight data-icon="inline-end" />
              </>
            )}
          </Button>
        </CardFooter>
      </Card>
    </AuthShell>
  )
}
