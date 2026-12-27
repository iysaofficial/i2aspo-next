/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  /* Formulir lama (Google Sheets) digantikan formulir dasbor IYSA. */
  async redirects() {
    return ["/homeregist", "/registration/homeindo", "/registration/homeinter", "/registration/indo-online", "/registration/indo-offline", "/registration/inter-online", "/registration/inter-offline"].map((source) => ({
      source, destination: "/registration/homeregist", permanent: false,
    }));
  },
  images: {
    domains: ["ik.imagekit.io"],
  },
};

export default nextConfig;
