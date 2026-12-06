import type { NextConfig } from "next";

// Sitio 100 % estático: `next build` genera la carpeta `out/`,
// que Cloudflare Pages sirve tal cual. Sin servidor ni base de datos.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  // 404 propia para direcciones que no existen (src/app/global-not-found.tsx).
  experimental: { globalNotFound: true },
};

export default nextConfig;
