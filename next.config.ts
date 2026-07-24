import type { NextConfig } from "next";

const isStaticExport = process.env.GITVERSE_STATIC === "1";

const nextConfig: NextConfig = {
  output: isStaticExport ? "export" : undefined,
  trailingSlash: isStaticExport,
};

export default nextConfig;
