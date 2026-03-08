/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "babiesmart.pk",
      },
      {
        protocol: "https",
        hostname: "www.next.us",
      },
      {
        protocol: "https",
        hostname: "picsum.photos",
      },
      {
        protocol: "https",
        hostname: "img.drz.lazcdn.com",
      },
      {
        protocol: "https",
        hostname: "m.media-amazon.com",   // ✅ add Amazon images
      },
    ],
  },
};

export default nextConfig;
