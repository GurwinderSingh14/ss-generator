/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // you probably already have this
  images: {
    unoptimized: true,  // <-- add this line
  },
};

module.exports = nextConfig;
