/** @type {import('next').NextConfig} */
export default {
  output: 'export', // `npm run build` writes a fully static site to /out
  trailingSlash: true, // /gallery/ -> out/gallery/index.html, same URLs as the old site
}
