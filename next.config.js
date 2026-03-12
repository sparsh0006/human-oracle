/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: { serverComponentsExternalPackages: ["@web3-storage/w3up-client"] },
};
module.exports = nextConfig;
