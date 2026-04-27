// Copyright (c) 2026 Flood Risk & Climate Alert System Contributors. All rights reserved.

/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ["@flood-risk/data-connectors", "@flood-risk/geo-processing"],
};

module.exports = nextConfig;
