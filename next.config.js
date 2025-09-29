
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // If you still hit Jest-worker child process errors in some environments,
  // you can try disabling SWC minify as a fallback (see docs/threads).
  // swcMinify: false,
};

module.exports = nextConfig;
