import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import tailwindcss from "eslint-plugin-tailwindcss";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    ...tailwindcss.configs.recommended,
    settings: {
      tailwindcss: {
        cssConfigPath: "src/app/globals.css",
      },
    },
    rules: {
      ...tailwindcss.configs.recommended.rules,
      // Ordering is owned by prettier-plugin-tailwindcss (docs/decisions.md #8);
      // this rule doesn't resolve our custom @theme tokens correctly and fights prettier's order.
      "tailwindcss/classnames-order": "off",
      // Global utilities declared by hand in globals.css (keyframe animation,
      // hang-tag "hole" decoration) — intentional, not typos.
      "tailwindcss/no-custom-classname": [
        "warn",
        { whitelist: ["rise-in", "hang-tag", "scroll-fade-x"] },
      ],
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
