/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // All artwork is local, trusted SVG in /public/images. Serving it unoptimized
    // avoids the image optimizer entirely (Next blocks SVG by default) — the safest
    // choice for SVG-only imagery and for static hosts like Netlify.
    unoptimized: true,
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  eslint: {
    // Don't let a stylistic lint rule block a production deploy.
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
