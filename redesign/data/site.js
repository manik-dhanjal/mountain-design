// Contact details, links and settings shared across the site.
// Most day-to-day edits happen here.

export const site = {
  name: 'Mountain Design & Build',
  tagline: 'Born of the mountains',
  // Netlify sets URL on its builds; SITE_URL overrides it (e.g. once a custom domain is live).
  url: (process.env.SITE_URL || process.env.URL || 'https://mountain-design-redesign.netlify.app').replace(/\/$/, ''),
  email: 'mountaindesign.va@gmail.com',
  phone: '+91 98990 04090',
  phoneHref: 'tel:+919899004090',
  address: {
    project: 'The Dak Bungalows',
    lines: ['Mauna, next to Patwari Chowki', 'Uttarakhand 263138'],
  },
  mapUrl: 'https://maps.app.goo.gl/Z11WLKL1vG2Zo4op6',
  instagram: 'https://www.instagram.com/mountain.design.build/',
  linkedin: 'https://www.linkedin.com/feed/update/urn:li:activity:7127702416539496449',
  credit: { name: 'Manik Dhanjal', url: 'https://manikdhanjal.com' },
}

export const nav = [
  { href: '/the-dak-bungalows/', label: 'The Dak Bungalows' },
  { href: '/gallery/', label: 'Gallery' },
  { href: '/our-work/', label: 'Our work' },
  { href: '/contact/', label: 'Contact' },
]

// Live weather on the home page (Open-Meteo, no key needed). Hidden if the request fails.
export const weather = { place: 'Mauna', lat: 29.5305, lon: 79.6445 }

// Enquiries are emailed to site.email by FormSubmit (https://formsubmit.co).
// The very first enquiry sends a one-time activation email to that inbox; click the link in it once.
export const form = {
  action: `https://formsubmit.co/${site.email}`,
  ajax: `https://formsubmit.co/ajax/${site.email}`,
  cities: ['Delhi NCR', 'Mumbai', 'Bengaluru', 'Pune', 'Hyderabad', 'Chennai', 'Kolkata', 'Ahmedabad', 'Lucknow', 'Dehradun', 'Elsewhere in India', 'Outside India'],
}
