/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    dangerouslyAllowLocalIP: process.env.NODE_ENV === "development",
    remotePatterns: [
      new URL("https://api-nightclub-sz9j.onrender.com/file-bucket/**"),
      new URL("http://localhost:4001/file-bucket/**"),
    ],
  },
};

export default nextConfig;
