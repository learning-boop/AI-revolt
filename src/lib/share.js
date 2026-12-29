export const whatsappLink = (text) => `https://wa.me/?text=${encodeURIComponent(text)}`

export async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    return false
  }
}
