function appendFormField(formData, key, value) {
  if (value === undefined || value === null) return

  if (value instanceof Date) {
    formData.append(key, value.toISOString())
    return
  }

  if (typeof Blob !== "undefined" && value instanceof Blob) {
    formData.append(key, value)
    return
  }

  if (Array.isArray(value)) {
    value.forEach((item, index) => {
      appendFormField(formData, `${key}[${index}]`, item)
    })
    return
  }

  if (typeof value === "object") {
    Object.entries(value).forEach(([nestedKey, nestedValue]) => {
      appendFormField(formData, `${key}[${nestedKey}]`, nestedValue)
    })
    return
  }

  formData.append(key, String(value))
}

export function toFormData(payload) {
  if (payload instanceof FormData) return payload

  const formData = new FormData()
  Object.entries(payload || {}).forEach(([key, value]) => {
    appendFormField(formData, key, value)
  })
  return formData
}
