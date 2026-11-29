/** @type {import('next').NextConfig} */
export default {
  output: 'export', // `npm run build` renders every page to static HTML in out/
  trailingSlash: true, // /gallery/ -> out/gallery/index.html
  images: { unoptimized: true }, // photos are prepared by scripts/build-images.mjs instead
  poweredByHeader: false,
  turbopack: { root: import.meta.dirname }, // this folder is its own project inside the repository
}
