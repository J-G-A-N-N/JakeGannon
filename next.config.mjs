/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable React strict mode (kept from original config)
  reactStrictMode: true,
  // Export a fully static site to the /out directory (for GitHub Pages)
  output: 'export',
  // The portfolio is hosted from the JakeGannon project repository.
  basePath: process.env.NODE_ENV === 'production' ? '/JakeGannon' : '',
  assetPrefix: process.env.NODE_ENV === 'production' ? '/JakeGannon/' : '',
  // Disable Next.js Image Optimization so <Image> works in static export & Pages
  images: {
    unoptimized: true,
  },
};

export default nextConfig;

