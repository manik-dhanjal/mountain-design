// Compact photo data that can be handed to client components, and the srcset strings built from it.
// toClient() runs at build time; the rest is safe to use in the browser.
import { image } from './images'

export function toClient(name, alt = '', extra = {}) {
  const e = image(name)
  return { name, alt, w: e.w, h: e.h, color: e.color, widths: e.widths, jpg: e.jpg.at(-1), ...extra }
}
