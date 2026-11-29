# Mountain Design & Build: second redesign

A second take on the Mountain Design & Build website, laid out like an architecture studio's site: photographs
across the whole screen, large tight headings, a lot of white, and a few things from the drawing table (lined
paper, a paperclip, a binder clip). The layout language was studied from storeyarchitecture.co.uk
(see `docs/design.md`); the words, photographs, logo and colours are all Mountain Design's own.

It lives on the `redesign-v2` branch. The original site on `main` and the first redesign on `redesign`
are untouched.

Built with Next.js (App Router) and rendered to static HTML at build time; React runs in the browser only for the
slideshows, the drifting photographs, the menu, the photo viewer and the enquiry card. Mobile first.

## Pages

| Address | What is on it |
| --- | --- |
| `/` | Opening photographs, drifting project photographs, what we build, "Born of the mountains", the founder's note, inside a cottage, links into the cottages |
| `/projects/` | All four projects |
| `/projects/the-dak-bungalows/` | The cottages: a walk through a cottage, the plans, the founder's note, questions |
| `/projects/homes-at-thano/`, `/projects/the-acron/`, `/projects/cygnett-resort-mountain-breeze/` | The other projects |
| `/studio/` | Who we are, what we hold to, from drawing to building |

Every page ends with the enquiry card and the footer. `/thanks/` is shown after an enquiry sent without JavaScript.

## Working on it

```bash
npm install
npm run dev       # http://localhost:3000
npm run build     # static site in out/
npm run preview   # serve out/ locally
```

Node 20.9 or newer. `npm run build` first runs `scripts/build-images.mjs`, which turns every photo in
`assets/photos/` into WebP files at several widths (and JPEG fallbacks) in `public/img/`.

**Words and figures:** `data/site.js` (contact details, menu, enquiry options), `data/projects.js` (the four
projects, their facts and photographs) and `data/cottage.js` (the cottage plans, the walk through, the founder's
note, the questions).

**The opening photographs** are listed at the top of `app/page.js`. Each says where to keep in view on wide screens
(`pos`) and on narrow ones (`posNarrow`), so the cottage is never cut off; the words sit in the lower right, away
from it. A project's own opening photograph is set by `hero` in `data/projects.js`, with `side` saying which top
corner its title sits in.

## Design

- **Colours:** the brand navy `#0e223f` as the ink and for dark sections, white, drawing paper `#e9e7df`
  (close to the brand sand) for notes and the enquiry card, and the brand yellow `#ffd936` only on Enquire.
- **Type:** Instrument Sans throughout, Fragment Mono for labels and numbers, Cedarville Cursive for the
  handwritten notes. All three are under the SIL Open Font License (`fonts/`). The rupee sign comes from a 2 KB cut
  of Fragment Mono in `public/fonts/`.
- **The tick mark** on every button turns like a spinner on hover.
- **Motion:** the opening slideshow and the walk through a cottage move on by themselves and have a Pause button;
  the drifting photographs have a "Hold still" button and stop while a photograph is hovered or focused.
  With "reduce motion" switched on, nothing moves on its own.

## Enquiries

The enquiry card sends to [FormSubmit](https://formsubmit.co), which emails it to the address in `data/site.js`.
The first enquiry sends a one-time activation email to that inbox: click the link in it once.

## Deploying

Not deployed yet. On Netlify, link a project to this branch; the `netlify.toml` at the repository root already sets
the base directory (`redesign-v2`), the build command (`npm run build`) and the publish directory (`out`).
`public/_redirects` sends the original site's addresses to their new homes.
