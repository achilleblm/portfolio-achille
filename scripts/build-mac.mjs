// Builds the Mac version (mac/, Vite) and copies it to public/mac/ so Next.js serves it at /mac/.
// Runs automatically before `next build` and `next dev` (see package.json).
import { execSync } from "node:child_process";
import { cpSync, existsSync, rmSync } from "node:fs";

const run = (cmd) => execSync(cmd, { stdio: "inherit", cwd: "mac" });
const force = process.argv.includes("--force");

if (!force && process.env.npm_lifecycle_event === "predev" && existsSync("public/mac/index.html")) {
  console.log("[mac] public/mac already built, skipping (npm run build:mac to rebuild)");
  process.exit(0);
}
if (!existsSync("mac/node_modules/.bin/vite")) run("npm ci --include=dev --no-audit --no-fund"); // Vercel sets NODE_ENV=production, which would skip Vite and TypeScript
run("npm run build:mac");
rmSync("public/mac", { recursive: true, force: true });
cpSync("mac/dist", "public/mac", { recursive: true });
console.log("[mac] built into public/mac");
