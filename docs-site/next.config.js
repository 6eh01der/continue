/** @type {import('next').NextConfig} */

// Served at the root of the custom domain continue.readthedocs.io (via GitHub Pages),
// so there is no base path. (public/CNAME sets the custom domain.)

const rtdLang = process.env.READTHEDOCS_LANGUAGE || "en";
const rtdVersion = process.env.READTHEDOCS_VERSION || "latest";
const basePath =
  process.env.READTHEDOCS === "True" ? `/${rtdLang}/${rtdVersion}` : "";

const nextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  assetPrefix: basePath || undefined,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;

