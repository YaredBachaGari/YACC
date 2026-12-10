#!/usr/bin/env node
// yacc-hq — run YACC for the git repo you're in.
import { readFileSync } from "node:fs";

const pkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
const args = process.argv.slice(2);

if (args.includes("--version") || args.includes("-v")) {
  console.log(pkg.version);
  process.exit(0);
}
if (args.includes("--help") || args.includes("-h")) {
  console.log(`YACC ${pkg.version} — a command center for teams of AI agents.

Usage:
  yacc-hq [options]              run inside a git repo (any project: code, writing, research)

Options:
  --repo <path>   the git repo to manage (default: current folder)
  --port <n>      HQ server port (default: 7420)
  --no-open       don't open the browser
  -v, --version   print the version
  -h, --help      show this help

Needs: Node.js 20+ and git. Agents run in Docker Sandboxes (sbx), or in Local
mode with Claude Code, Codex or Gemini CLI. GitHub (gh) only for pull requests.
HQ checks all of this on start and shows how to fix anything missing.
Docs: ${pkg.homepage ?? "https://github.com/YaredBachaGari/YACC"}`);
  process.exit(0);
}

const major = Number(process.versions.node.split(".")[0]);
if (major < 20) {
  console.error(`YACC needs Node.js 20 or newer (you have ${process.versions.node}).`);
  process.exit(1);
}

// Check option values here so a typo gets a clear message instead of a silent default.
const fail = (msg) => {
  console.error(`yacc-hq: ${msg}\nRun "yacc-hq --help" for usage.`);
  process.exit(1);
};
for (const name of ["--repo", "--port"]) {
  const i = args.indexOf(name);
  if (i === -1) continue;
  const value = args[i + 1];
  if (value === undefined || value.startsWith("-")) fail(`${name} needs a value.`);
  if (name === "--port" && !(/^\d+$/.test(value) && Number(value) >= 1024 && Number(value) <= 65535)) fail(`--port must be a number from 1024 to 65535 (got "${value}").`);
}

// Run from a clone (the npm package has no server/ folder): warn when the source is newer than
// the build, since `git pull` changes the source but YACC runs the built files.
{
  const { existsSync, readdirSync, statSync } = await import("node:fs");
  const { dirname, join } = await import("node:path");
  const { fileURLToPath } = await import("node:url");
  const root = join(dirname(fileURLToPath(import.meta.url)), "..");
  const built = join(root, "dist-server", "main.mjs");
  if (existsSync(join(root, "server")) && existsSync(join(root, "src"))) {
    if (!existsSync(built)) {
      console.error(`YACC isn't built yet. In ${root}, run: pnpm install && pnpm build`);
      process.exit(1);
    }
    let newest = 0;
    let newestFile = "";
    const walk = (dir, depth) => {
      if (depth > 8) return;
      for (const e of readdirSync(dir, { withFileTypes: true })) {
        const p = join(dir, e.name);
        if (e.isDirectory()) walk(p, depth + 1);
        else if (/\.(ts|tsx|css)$/.test(e.name)) {
          const t = statSync(p).mtimeMs;
          if (t > newest) (newest = t), (newestFile = p);
        }
      }
    };
    try {
      walk(join(root, "server"), 0);
      walk(join(root, "src"), 0);
    } catch {
      newest = 0;
    }
    const builtAt = Math.min(statSync(built).mtimeMs, existsSync(join(root, "dist", "index.html")) ? statSync(join(root, "dist", "index.html")).mtimeMs : Infinity);
    if (newest > builtAt + 1000) {
      console.warn(`
  ⚠  YACC's source changed after it was last built, so this run uses the old build.
     Newest change: ${newestFile.slice(root.length + 1)}
     Stop YACC and run, in ${root}:  pnpm install && pnpm build
`);
    }
  }
}

await import("../dist-server/main.mjs");
