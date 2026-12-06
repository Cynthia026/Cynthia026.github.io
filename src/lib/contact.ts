/** Convierte un teléfono legible («+52 55 1234 5678») en un enlace tel: válido. */
export function toTelHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, '')}`;
}
