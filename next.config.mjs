/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,

  // Nome exato do repositório no GitHub
  basePath: "/brenda",

  // Necessário para o GitHub Pages
  images: {
    unoptimized: true,
  },
}

export default nextConfig