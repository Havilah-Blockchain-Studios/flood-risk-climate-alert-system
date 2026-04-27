// Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ["@flood-risk/cesium-flood-engine", "@flood-risk/data-connectors", "@flood-risk/geo-processing"],
  webpack: (config, { buildId, dev, isServer, defaultLoaders, webpack }) => {
    // Cesium requires these node built-ins to be available
    config.externals = config.externals || [];

    // Copy Cesium static assets
    config.plugins.push(
      new webpack.DefinePlugin({
        CESIUM_BASE_URL: JSON.stringify("/cesium"),
      }),
    );

    // Cesium uses dynamic requires
    config.module.rules.push({
      test: /\.js$/,
      include: /node_modules\/cesium/,
      use: defaultLoaders.babel,
    });

    return config;
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
          { key: "Cross-Origin-Embedder-Policy", value: "require-corp" },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
