# Mountain Design

The website of **Mountain Design & Build** and **The Dak Bungalows** (Mauna, Uttarakhand), rebuilt
from Wayback Machine snapshots of the old WordPress/Elementor site (Dec 2023 – Apr 2025)
as a small static React site. Text, layout, colours and photos come from those snapshots.

Built with [Next.js](https://nextjs.org) as a static export: every page is rendered to plain HTML at build time.

```bash
npm install
npm run dev       # http://localhost:3000
npm run build     # writes the finished site to out/
npm run preview   # serves out/ locally
```

## Where things are

```
app/                 one folder per page (same URLs as the old site)
  page.js            /                    home
  the-dak-bungalow/  /the-dak-bungalow/   photos, story, facts, floor plan
  gallery/           /gallery/            filterable gallery (/gallery/#life opens the second tab)
  other-projects/    /other-projects/
  contact/           /contact/            enquiry form
  layout.js          header + footer around every page, site title
  globals.css        all styles, in page order (colours at the top)
components/          Header, Footer, Hero, Slider, Gallery, Photo, Icon, Socials, Weather
data/site.js         phone, email, address, social links, menu, weather + form settings
data/gallery.js      the gallery's photo lists
public/images/       all photos and logos
public/video/        the home page background video
```

Most edits are one place: contact details in `data/site.js`, page text in that page's `page.js`,
colours in the `:root` block of `globals.css`.

**Adding a photo:** put the file in `public/images/` and reference its file name, e.g. add it to a list in
`data/gallery.js` or a row on the Dak Bungalow page. Its size is read automatically at build time.

## Contact form

The form posts to [FormSubmit](https://formsubmit.co), which emails each enquiry to the address in
`data/site.js`. The first enquiry triggers a one-time activation email to that inbox; click the link and
enquiries arrive from then on. To use another service (Formspree, Netlify Forms, …), change `formAction`.

## Deploying

Upload the contents of `out/` to any static host: Netlify, Vercel, Cloudflare Pages, GitHub Pages,
or plain web hosting (e.g. GoDaddy cPanel's `public_html`). No server or database is needed.

## Photos the archive did not give back

**Never archived** (add them back to `public/images/` if you still have the files):

- 25 gallery photos: 21 in “Life in the Mountains”, 4 in “The Dak Bungalows”
- Cygnett Resort Mountain Breeze: logo, banner and photos (the project is shown with text only)
- The “Our Merits” graphic on Other Projects (section left out)
- Dak Bungalow photos DSC04056-HDR (dining row) and DSC04110-HDR1 (guest bedroom: DSC04107-HDR,
  the same room, stands in)

**Archived, but the Wayback Machine's storage returned errors for them** during the rebuild.
Try these links again later, save each into `public/images/` under the name shown, and add the name back
where noted:

- [`dsc03958-hdr.jpg`](https://web.archive.org/web/20240813105812id_/https://mountaindesign.in/wp-content/uploads/2024/05/DSC03958-HDR.jpg) – The Dak Bungalow: hero slideshow
- [`dsc04041-hdr.jpg`](https://web.archive.org/web/20240813105810id_/https://mountaindesign.in/wp-content/uploads/2024/05/DSC04041-HDR-1024x683.jpg) – The Dak Bungalow: balcony row (dsc04044-hdr.jpg stands in)
- [`img-41341.jpg`](https://web.archive.org/web/20240813105821id_/https://mountaindesign.in/wp-content/uploads/2024/06/IMG_41341-1024x683.jpg) – The Dak Bungalow: second photo of the “drinks on the balcony” and “terrain” rows
- [`picture-5.jpg`](https://web.archive.org/web/20240813105810id_/https://mountaindesign.in/wp-content/uploads/2023/11/Picture-5-1024x771.jpg), [`picture-6.jpg`](https://web.archive.org/web/20240813105809id_/https://mountaindesign.in/wp-content/uploads/2023/11/Picture-6-1024x769.jpg) – Other Projects: The Acron, first row
- [`picture-9.jpg`](https://web.archive.org/web/20240813105817id_/https://mountaindesign.in/wp-content/uploads/2023/11/Picture-9.jpg) – Other Projects: The Acron, second row
- [`thano-logo.png`](https://web.archive.org/web/20240814112813id_/https://mountaindesign.in/wp-content/uploads/2023/11/Group-31-1024x959.png) – Other Projects: Thano banner (`logo: 'thano-logo.png'`)
- [`picture-165.jpg`](https://web.archive.org/web/20240813105821id_/https://mountaindesign.in/wp-content/uploads/2023/11/Picture-165-769x1024.jpg), [`picture-198.jpg`](https://web.archive.org/web/20240813105822id_/https://mountaindesign.in/wp-content/uploads/2023/11/Picture-198.jpg) – Other Projects: Thano photo rows
- [`dsc04006-hdr.jpg`](https://web.archive.org/web/20240814112809id_/https://mountaindesign.in/wp-content/uploads/2024/05/DSC04006-HDR.jpg) – Gallery: The Dak Bungalows

One gallery video tile uses YouTube's own thumbnail (`youtube-cplvm4jz2ko.jpg`) because its screenshot was lost.
