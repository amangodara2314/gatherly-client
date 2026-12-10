export function getImageUrl(image) {
  if (typeof image === "string") return image
  return image?.url || image?.secure_url || null
}
