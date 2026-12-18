import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
  {
    // WebGL components write to refs and uniforms every frame, outside React rendering.
    files: ["src/components/GlassSlides.tsx"],
    rules: { "react-hooks/refs": "off", "react-hooks/immutability": "off" },
  },
]);

export default eslintConfig;
