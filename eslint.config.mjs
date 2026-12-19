import coreVitals from "eslint-config-next/core-web-vitals";
import typescript from "eslint-config-next/typescript";

const config = [
  ...coreVitals,
  ...typescript,
  { ignores: [".next/**", "out/**", "ignore/**", "next-env.d.ts"] },
];

export default config;
