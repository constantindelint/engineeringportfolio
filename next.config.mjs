/** @type {import('next').NextConfig} */
const isGitHubPages = Boolean(process.env.GITHUB_ACTIONS);

const nextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: isGitHubPages ? "/engineeringportfolio" : "",
  env: {
    NEXT_PUBLIC_BASE_PATH: isGitHubPages ? "/engineeringportfolio" : "",
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
