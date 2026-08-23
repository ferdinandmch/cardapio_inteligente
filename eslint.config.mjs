import nextVitals from "eslint-config-next/core-web-vitals";

const config = [
  {
    ignores: [
      ".agents/**",
      ".codex/**",
      ".git/**",
      ".next/**",
      ".specify/**",
      "node_modules/**",
      "specs/**",
      "next-env.d.ts",
      "pnpm-lock.yaml",
    ],
  },
  ...nextVitals,
];

export default config;
