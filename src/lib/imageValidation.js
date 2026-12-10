const ALLOWED_IMAGE_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
]);
const MAX_IMAGE_SIZE_BYTES = 2 * 1024 * 1024;

export function validateImageFile(image, fieldName) {
  if (image === null || image === undefined || image === "") return;
  if (
    typeof Blob === "undefined" ||
    !(image instanceof Blob) ||
    !ALLOWED_IMAGE_TYPES.has(image.type)
  ) {
    throw new Error(`${fieldName} must be a JPEG, PNG, or WebP image.`);
  }
  if (image.size > MAX_IMAGE_SIZE_BYTES) {
    throw new Error(`${fieldName} must be 2 MB or smaller.`);
  }
}
