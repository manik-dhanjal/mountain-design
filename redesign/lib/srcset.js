// Builds image URLs from the compact data made by lib/photo-data.js (browser-safe).
export const webpSet = p => p.widths.map(w => `/img/${p.name}-${w}.webp ${w}w`).join(', ')
export const largest = p => `/img/${p.name}-${p.widths.at(-1)}.webp`
export const fallback = p => `/img/${p.name}-${p.jpg}.jpg`
