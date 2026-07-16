// Cambia este número por el tuyo (formato internacional, solo dígitos).
// Ejemplo España: 34612345678 · México: 5215512345678
export const WHATSAPP_NUMBER = '34600000000'

export const MARCA = 'Piedras & Energía'

export function whatsappLink(mensaje: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensaje)}`
}
