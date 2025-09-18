/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['date-fns-tz'], // ✅ Fix for ESM import issues with date-fns-tz
};

export default nextConfig;
