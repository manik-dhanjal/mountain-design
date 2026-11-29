// Contact details, links and settings shared across the site. Most day-to-day edits happen here.

export const site = {
  name: 'Mountain Design & Build',
  tagline: 'Born of the mountains',
  // Netlify sets URL on its builds; SITE_URL overrides it (for example once the domain points here).
  url: (process.env.SITE_URL || process.env.URL || 'https://mountaindesign.in').replace(/\/$/, ''),
  domain: 'mountaindesign.in',
  email: 'mountaindesign.va@gmail.com',
  phone: '+91 98990 04090',
  phoneHref: 'tel:+919899004090',
  address: ['The Dak Bungalows, Mauna', 'next to Patwari Chowki', 'Uttarakhand 263138'],
  mapUrl: 'https://maps.app.goo.gl/Z11WLKL1vG2Zo4op6',
  instagram: 'https://www.instagram.com/mountain.design.build/',
  linkedin: 'https://www.linkedin.com/feed/update/urn:li:activity:7127702416539496449',
  credit: { name: 'Manik Dhanjal', url: 'https://manikdhanjal.com' },
}

export const nav = [
  { href: '/projects/', label: 'Projects' },
  { href: '/projects/the-dak-bungalows/', label: 'The Dak Bungalows' },
  { href: '/studio/', label: 'Studio' },
]

// Enquiries are emailed to site.email by FormSubmit (https://formsubmit.co).
// The very first enquiry sends a one-time activation email to that inbox: click the link in it once.
export const form = {
  action: `https://formsubmit.co/${site.email}`,
  ajax: `https://formsubmit.co/ajax/${site.email}`,
  interests: ['Seeing the Dak Bungalows', 'A home in the hills', 'A resort or hotel', 'Something else'],
}
