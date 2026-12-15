import { access, cp, mkdir, rm } from "node:fs/promises";
import { constants } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const source = join(root, ".output", "public");
const dest = join(root, "dist");

async function main() {
  try {
    await access(join(source, "index.html"), constants.F_OK);
  } catch {
    throw new Error(
      `No prerendered static build found at ${source}. ` +
        "Make sure tanstackStart.prerender is enabled in vite.config.ts.",
    );
  }

  await rm(dest, { recursive: true, force: true });
  await mkdir(dest, { recursive: true });
  await cp(source, dest, { recursive: true });

  console.log(`\n[export-dist] Static site ready in: ${dest}`);
  console.log("[export-dist] Upload everything inside that folder to your server over FTP.\n");
}

main().catch((error) => {
  console.error(`[export-dist] ${error.message}`);
  process.exitCode = 1;
});
