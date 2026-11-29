// Builds responsive copies of every photo in assets/photos into public/img,
// and writes lib/images.json, which <Picture> reads at build time.
//
//   node scripts/build-images.mjs          (runs before `next build` and `next dev`)
//
// Each photo becomes WebP files at several widths plus two JPEG fallbacks.
// Photos listed in `crops` also get an art-directed crop for phones.
// Files that are already up to date are skipped, so re-runs are quick.

import { mkdir, readdir, stat, writeFile } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const root = path.resolve(import.meta.dirname, '..')
const srcDir = path.join(root, 'assets/photos')
const outDir = path.join(root, 'public/img')
const manifestFile = path.join(root, 'lib/images.json')

const WIDTHS = [480, 800, 1200, 1600, 2000]
const JPEG_WIDTHS = [800, 1600]

// Banner photos are shown full width, so they get a higher WebP quality than the rest (74).
const quality = { 'dsc04209-hdr-1': 86, 'dji-0191-copy31': 84 }

// Art-directed crops, used on phones (under 600px). Either aspect (width / height) with x and y
// (0 to 1) saying where to centre the crop, or box: [left, top, width, height] as fractions of the photo.
const crops = {
  'dji-0225': { phone: { aspect: 4 / 5, x: 0.2, y: 0.5 } },
  'dji-0191-copy31': { phone: { aspect: 4 / 5, x: 0.5, y: 0.45 } },
  // Home banner: the whole cottage (it sits at x 4.5 to 62% and y 22.5 to 86% of the photo) with room around it.
  'dsc04209-hdr-1': { phone: { box: [0, 0.089, 0.665, 0.907] } },
  'dji-0222': { phone: { aspect: 4 / 5, x: 0.3, y: 0.5 } },
  'picture-11': { phone: { aspect: 4 / 5, x: 0.5, y: 0.5 } },
  'img-8741-1': { phone: { aspect: 4 / 5, x: 0.5, y: 0.55 } },
}

const slugOf = file => file.replace(/\.[^.]+$/, '').toLowerCase()

async function isFresh(target, sourceTime) {
  try {
    return (await stat(target)).mtimeMs >= sourceTime
  } catch {
    return false
  }
}

function hex([r, g, b]) {
  return '#' + [r, g, b].map(v => Math.round(v).toString(16).padStart(2, '0')).join('')
}

async function writeVariants(image, slug, width, sourceTime, q = 74) {
  const widths = WIDTHS.filter(w => w < width)
  widths.push(Math.min(width, 2400))
  const jpgs = JPEG_WIDTHS.filter(w => w < width)
  if (!jpgs.length || width <= 1600) jpgs.push(Math.min(width, 1600))

  for (const w of new Set(widths)) {
    const file = path.join(outDir, `${slug}-${w}.webp`)
    if (!(await isFresh(file, sourceTime))) {
      await image.clone().resize({ width: w, withoutEnlargement: true }).webp({ quality: q, effort: 5 }).toFile(file)
    }
  }
  for (const w of new Set(jpgs)) {
    const file = path.join(outDir, `${slug}-${w}.jpg`)
    if (!(await isFresh(file, sourceTime))) {
      await image.clone().resize({ width: w, withoutEnlargement: true }).flatten({ background: '#ffffff' })
        .jpeg({ quality: 78, mozjpeg: true }).toFile(file)
    }
  }
  return { widths: [...new Set(widths)].sort((a, b) => a - b), jpg: [...new Set(jpgs)].sort((a, b) => a - b) }
}

async function processFile(file) {
  const src = path.join(srcDir, file)
  const sourceTime = (await stat(src)).mtimeMs
  const slug = slugOf(file)
  const image = sharp(src).rotate() // respect EXIF orientation
  const { width, height } = await image.metadata()
  const { dominant } = await image.clone().resize(64).stats()
  const q = quality[slug]
  const entry = { w: width, h: height, color: hex([dominant.r, dominant.g, dominant.b]), ...(await writeVariants(image, slug, width, sourceTime, q)) }

  for (const [name, c] of Object.entries(crops[slug] ?? {})) {
    let left, top, cw, ch
    if (c.box) {
      [left, top, cw, ch] = c.box.map((v, i) => Math.round(v * (i % 2 ? height : width)))
      cw = Math.min(cw, width - left)
      ch = Math.min(ch, height - top)
    } else {
      cw = width
      ch = Math.round(width / c.aspect)
      if (ch > height) { ch = height; cw = Math.round(height * c.aspect) }
      left = Math.round(Math.min(Math.max(c.x * width - cw / 2, 0), width - cw))
      top = Math.round(Math.min(Math.max(c.y * height - ch / 2, 0), height - ch))
    }
    const cropped = sharp(await image.clone().extract({ left, top, width: cw, height: ch }).toBuffer())
    entry.crops ??= {}
    entry.crops[name] = { w: cw, h: ch, ...(await writeVariants(cropped, `${slug}--${name}`, cw, sourceTime, q)) }
  }
  return [slug, entry]
}

async function main() {
  await mkdir(outDir, { recursive: true })
  const files = (await readdir(srcDir)).filter(f => /\.(jpe?g|png|webp)$/i.test(f)).sort()
  const started = Date.now()
  const results = []
  // A few at a time keeps memory steady on small build machines.
  for (let i = 0; i < files.length; i += 4) {
    results.push(...(await Promise.all(files.slice(i, i + 4).map(processFile))))
  }
  const manifest = Object.fromEntries(results)

  // Social sharing image (1200 x 630).
  const og = path.join(root, 'public/og.jpg')
  await sharp(path.join(srcDir, 'dsc04209-hdr-1.jpg')).resize(1200, 630, { fit: 'cover', position: 'attention' })
    .jpeg({ quality: 80, mozjpeg: true }).toFile(og)

  await writeFile(manifestFile, JSON.stringify(manifest, null, 1) + '\n')
  console.log(`images: ${files.length} photos ready in ${((Date.now() - started) / 1000).toFixed(1)}s`)
}

main().catch(err => {
  console.error(err)
  process.exit(1)
})
