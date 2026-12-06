// Bundle analytics/entry.ts (PostHog, pinned in package.json) into public/analytics.js, one self-contained script that
// every page of all three sites loads with <script src=".../analytics.js" defer>. Run: npm run build:analytics
import { build } from "esbuild";
await build({
  entryPoints: ["analytics/entry.ts"],
  bundle: true,
  minify: true,
  format: "iife",
  target: "es2019",
  outfile: "public/analytics.js",
  legalComments: "none",
  banner: { js: "/* ricksegrest.com site analytics (PostHog). Source: analytics/entry.ts */" },
});
console.log("wrote public/analytics.js");
