import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      { source: "/about_us", destination: "/about-us", permanent: true },
      { source: "/contactus", destination: "/about-us#contact", permanent: false },
      { source: "/contact-us", destination: "/about-us#contact", permanent: false },
      { source: "/work", destination: "/#work", permanent: true },
      { source: "/projects/:slug", destination: "/#work", permanent: true },
      { source: "/services/3d-modeling-drawing-services", destination: "/services", permanent: true },
      { source: "/services/build-design-solutions", destination: "/services", permanent: true },
      { source: "/services/complete-nterior-solutions", destination: "/services/interior-design", permanent: true },
      { source: "/services/design-to-delivery-architecture", destination: "/services/architecture", permanent: true },
      { source: "/services/landscape-excellence-services", destination: "/services/architecture", permanent: true },
      { source: "/services/site-viability-analysis", destination: "/services/architecture", permanent: true },
    ];
  },
  async headers() {
    return [{
      source: "/:path*",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "X-Frame-Options", value: "SAMEORIGIN" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
      ],
    }];
  },
};

export default nextConfig;
