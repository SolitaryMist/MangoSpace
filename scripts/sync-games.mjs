import { execSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const GAMES_TO_SYNC = [
  {
    slug: "warm-home",
    repo: "https://github.com/SolitaryMist/WarmHome.git",
  },
  {
    slug: "stone-dome-maze",
    repo: "https://github.com/SolitaryMist/StoneDomeMaze.git",
  },
];

const rootDir = process.cwd();
const tmpBase = fs.mkdtempSync(path.join(os.tmpdir(), "mangospace-sync-"));

try {
  for (const game of GAMES_TO_SYNC) {
    console.log(`\n🥭 Syncing ${game.slug} from ${game.repo}...`);
    const cloneDir = path.join(tmpBase, game.slug);
    execSync(`git clone --depth=1 ${game.repo} "${cloneDir}"`, {
      stdio: "inherit",
    });
    execSync("npm install --legacy-peer-deps --no-audit --no-fund", {
      cwd: cloneDir,
      stdio: "inherit",
    });
    execSync("npx vite build --base=./", {
      cwd: cloneDir,
      stdio: "inherit",
    });

    const targetDir = path.join(rootDir, "public", "games", game.slug);
    fs.rmSync(targetDir, { recursive: true, force: true });
    fs.mkdirSync(targetDir, { recursive: true });
    fs.cpSync(path.join(cloneDir, "dist"), targetDir, { recursive: true });
    console.log(`✅ Updated public/games/${game.slug}`);
  }
} finally {
  fs.rmSync(tmpBase, { recursive: true, force: true });
}
