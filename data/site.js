// Contact details and links shared across the site.

export const site = {
  name: 'Mountain Design & Build',
  email: 'mountaindesign.va@gmail.com',
  phone: '+91 98990 04090',
  address: 'Mauna, Next to Patwari Chowki, Uttarakhand - 263138',
}

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/gallery/', label: 'Gallery' },
  { href: '/contact/', label: 'Enquire now' },
]

// Icon links, by icon name (see components/Icon.js).
export const links = {
  phone: { href: 'tel:+919899004090', label: 'Call us' },
  mail: { href: `mailto:${site.email}`, label: 'Email us' },
  map: { href: 'https://maps.app.goo.gl/Z11WLKL1vG2Zo4op6', label: 'Find us on Google Maps' },
  instagram: { href: 'https://www.instagram.com/mountain.design.build/', label: 'Instagram' },
  linkedin: { href: 'https://www.linkedin.com/feed/update/urn:li:activity:7127702416539496449', label: 'LinkedIn' },
}

// Live weather badge in the header (OpenWeatherMap). The key is public by design: it runs in the browser.
export const weather = { place: 'Mauna', lat: 29.5305, lon: 79.6445, apiKey: 'b8d34deb768709ae641f75651a19f084' }

// The enquiry form posts here. FormSubmit emails each enquiry to the address
// (the first submission sends a one-time activation email). Swap for Formspree, Netlify Forms, etc.
export const formAction = `https://formsubmit.co/${site.email}`
