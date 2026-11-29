# Mountain Design & Build: the new site

A redesigned website for **Mountain Design & Build** and **The Dak Bungalows** at Mauna, Kumaon.
It lives on the `redesign` branch, in this folder. The original site at the root of the repository is unchanged;
its text, photos and brand were the starting point.

Built with [Next.js](https://nextjs.org) 16 and React 19 as a static export: every page is rendered to plain HTML
at build time. Only a few small pieces run in the browser: the phone menu, the gallery and floor-plan viewer,
the enquiry form, the mist video and the live weather card on the home banner.

```bash
cd redesign
npm install
npm run dev       # http://localhost:3000
npm run build     # prepares the photos, then writes the finished site to out/
npm run preview   # serves out/ locally
```

## Where things are

```
app/                  one folder per page
  page.js             /                    home
  the-dak-bungalows/  /the-dak-bungalows/  plan, floor plans, room-by-room photos, the founder's note, questions, enquiry
  gallery/            /gallery/            three photo sets (#cottages, #building, #life)
  our-work/           /our-work/           Cygnett Resort Mountain Breeze, The Acron, homes at Thano
  contact/            /contact/            contact details and enquiry form
  thanks/             /thanks/             shown after an enquiry sent without JavaScript
  layout.js           header, footer, fonts and site-wide metadata
  globals.css         all styles, mobile first (colours and sizes at the top)
components/           Header, Footer, Picture, Gallery, Lightbox, FloorPlans, EnquiryForm, Schedule, WeatherCard, MistVideo, Sections
data/
  site.js             phone, email, address, links, menu, form settings
  cottage.js          schedule of accommodation, floors and room sizes, photo captions, the founder's note, questions
  gallery.js          gallery photos and their descriptions
  projects.js         other projects and their figures
assets/photos/        original photos (copied from the old site)
scripts/build-images.mjs   makes the responsive photo files in public/img and lib/images.json
public/               logos (brand/), video, fonts, _redirects, _headers
docs/research.md      brand and competitor research behind the design
```

Most edits happen in one place: contact details in `data/site.js`, cottage facts and captions in `data/cottage.js`,
colours and type sizes in the `:root` block of `app/globals.css`.

**Adding a photo:** put the file in `assets/photos/`, then use its file name without the extension
(for example `dsc04209-hdr-1`) in a list in `data/`. The build makes WebP files at several widths plus JPEG fallbacks,
records each photo's size and main colour, and the pages reserve the right space before it loads.
Photos that need a different crop on phones are listed under `crops` in `scripts/build-images.mjs`.

**The home banner** always shows the whole cottage, above the fold, on any screen. `.hero-photo` in
`app/globals.css` records where the cottage sits in the photo (and in its phone crop); the banner's height,
width and the photo's position are worked out from that. If you change the banner photo, update those numbers
and the phone crop box in `scripts/build-images.mjs`.

## Design

- **Colours.** The brand's own navy (`#0e223f`) and yellow (`#ffd936`) from the old site and the press advertisement,
  used as dusk and lamplight: navy for the header, footer and headings, yellow only on things you can press.
  Sand (`#e7e7dd`), also from the old site, is the second surface.
- **Type.** Libre Caslon for headings and text (Caslon was the face of the printers of British India, the era of the
  dak bungalows) and Cabin for menus, buttons and figures (a humanist sans in the line of Johnston and Gill).
  Cabin's narrow width sets the numbers in the schedule, in the spirit of the tall "Mt." in the logo.
- **One flourish.** The header's scalloped lower edge is the trim under the cottages' verandah roofs.
  Nothing else is decorative.
- **The logo** was traced from the original PNG into SVG (`public/brand/`), so it is sharp at any size and
  comes in white and navy.
- Mobile first: single column with full-width photos on phones, a 12-column grid from 900px.
  Photos keep their shape; rows of photos share a height. Keyboard focus is visible, motion respects
  "reduce motion", and the video has a pause button.

## Contact form

Enquiries go to [FormSubmit](https://formsubmit.co), which emails them to the address in `data/site.js`.
The first enquiry sends a one-time activation email to that inbox: click the link in it once and enquiries
arrive from then on.

## Deploying on Netlify

Live at **https://mountain-design-redesign.netlify.app** (Netlify project `mountain-design-redesign`), linked to
this repository's `redesign` branch: every push to that branch builds and publishes the site.
The original site stays on the `mountain-design` project, which deploys from `main`.

Settings (already in `netlify.toml` here and at the repository root):

| Setting | Value |
| --- | --- |
| Branch | `redesign` |
| Base directory | `redesign` |
| Build command | `npm run build` |
| Publish directory | `out` |

`public/_redirects` sends the old addresses (`/the-dak-bungalow/`, `/other-projects/`) to the new ones.
Canonical links and the sitemap use Netlify's `URL`; set `SITE_URL` once a custom domain is live.

## Worth checking before launch

- **Price.** The site does not show one. The only figure found was "starting 1.85 Cr" in a 2023 newspaper
  advertisement (it is in the gallery). Add the current price to the questions in `data/cottage.js` if you want it shown.
- **The Acron.** The old site spells it "The Acron"; hotel listings for the resort at Mangoli on the Kaladhungi road
  use "The Cozy Acorn Resort". Confirm the name in `data/projects.js`.
- **Distance from Almora** ("about 25 km") comes from the census village directory for Mona, the village under
  Mauna gram panchayat with PIN 263138. Adjust it in `components/Sections.js` and `data/cottage.js` if the road distance differs.
- **WhatsApp.** If +91 98990 04090 is on WhatsApp, a "Message us" link (`https://wa.me/919899004090`) is a
  one-line addition to the header menu and the contact page.
- The weather card on the home banner uses [Open-Meteo](https://open-meteo.com) (free, no key) with the coordinates in `data/site.js`,
  and refreshes every 15 minutes. On big screens it floats over the trees beside the cottage; on phones and short
  screens it is a band under the photo. It is left out if the weather service does not answer.
