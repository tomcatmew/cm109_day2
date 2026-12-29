import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
  // The X scan's scratch folder and the scheduled job's own checkout (a second copy of this repository).
  globalIgnores([".x-scan/**", ".x-scan-job/**"]),
]);

export default eslintConfig;
