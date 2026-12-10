import { useId, useRef, useState } from "react";
import { ImagePlus, Trash2, Upload } from "lucide-react";
import { Button } from "../../ui/button";
import { Field, FieldDescription, FieldLabel } from "../../ui/field";
import { Progress } from "../../ui/progress";

const ACCEPTED_IMAGE_TYPES = "image/jpeg,image/png,image/webp";

export function ImageUploadField({
  label,
  description,
  value,
  disabled,
  onChange,
  onUploadImage,
}) {
  const inputRef = useRef(null);
  const inputId = useId();
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");

  async function handleFileChange(event) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    setError("");
    setUploading(true);
    setProgress(0);
    try {
      const url = await onUploadImage(file, setProgress);
      onChange(url);
      setProgress(100);
    } catch (uploadError) {
      setError(uploadError?.message || "The image could not be uploaded.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <Field>
      <FieldLabel htmlFor={inputId}>{label}</FieldLabel>
      {value ? (
        <div className="flex items-center gap-3 rounded-lg border p-2.5">
          <img
            src={value}
            alt=""
            className="size-12 shrink-0 rounded-md border object-cover"
          />
          <span className="min-w-0 flex-1 truncate text-xs text-muted-foreground">
            Uploaded image
          </span>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label={`Remove ${label.toLowerCase()}`}
            disabled={disabled || uploading}
            onClick={() => {
              onChange(null);
              setError("");
            }}
          >
            <Trash2 />
          </Button>
        </div>
      ) : (
        <div className="flex items-center gap-3 rounded-lg border border-dashed p-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
            <ImagePlus aria-hidden="true" className="size-4" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium">No image selected</p>
            <p className="text-xs text-muted-foreground">
              JPEG, PNG, or WebP up to 2 MB
            </p>
          </div>
          <input
            id={inputId}
            ref={inputRef}
            type="file"
            accept={ACCEPTED_IMAGE_TYPES}
            onChange={handleFileChange}
            disabled={disabled || uploading}
            className="sr-only"
            tabIndex={-1}
            aria-label={`Select ${label.toLowerCase()}`}
          />
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={disabled || uploading}
            onClick={() => inputRef.current?.click()}
          >
            <Upload data-icon="inline-start" />
            {uploading ? "Uploading..." : "Upload"}
          </Button>
        </div>
      )}
      {uploading ? (
        <Progress
          value={progress}
          aria-label={`Uploading ${label.toLowerCase()} ${progress}%`}
        />
      ) : null}
      <FieldDescription>{description}</FieldDescription>
      {error ? (
        <p role="alert" className="text-xs text-destructive">
          {error}
        </p>
      ) : null}
    </Field>
  );
}
