import type { NextConfig } from "next";

const config: NextConfig = {
  async redirects() {
    return [{ source: "/articles", destination: "/#posts", permanent: false }];
  },
};
export default config;
