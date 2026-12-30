import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Genera un servidor mínimo para la imagen de Docker.
  output: "standalone",
  // El indicador de desarrollo tapaba "Ver unidad" en celular.
  devIndicators: false,
  allowedDevOrigins: ["127.0.0.1", "localhost"],
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
};

export default nextConfig;
