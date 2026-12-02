// Refreshes src/content/data/*.json before the website is built (see "build:site" in package.json).
//   npm run cms:pull
// - With CMS_URL and SITE_SNAPSHOT_TOKEN set (GitHub Actions), it reads the live admin's /api/site-snapshot.
// - Otherwise, with DATABASE_URL set (your PC), it reads the database directly.
// If neither works, the build continues with the snapshot already in the repository,
// unless CMS_PULL_STRICT is set (as in GitHub Actions, so a broken admin never publishes stale content silently).
import { getPayload } from "payload";
import config from "@payload-config";
import { pullContent, writeSnapshot } from "../sync/pull";
import { fetchRemoteSnapshot } from "../sync/remote";

async function main() {
  const { CMS_URL, SITE_SNAPSHOT_TOKEN, DATABASE_URL } = process.env;
  try {
    let changed: string[];
    if (CMS_URL && SITE_SNAPSHOT_TOKEN) {
      changed = writeSnapshot(await fetchRemoteSnapshot(CMS_URL, SITE_SNAPSHOT_TOKEN));
    } else if (DATABASE_URL) {
      changed = await pullContent(await getPayload({ config }));
    } else {
      console.warn("[cms:pull] Neither CMS_URL nor DATABASE_URL is set; building with the committed content snapshot.");
      return;
    }
    console.log(changed.length ? `[cms:pull] Updated: ${changed.join(", ")}` : "[cms:pull] Content snapshot is up to date.");
  } catch (err) {
    if (process.env.CMS_PULL_STRICT) throw err;
    console.warn("[cms:pull] Could not read the content; building with the committed content snapshot.", err);
  }
}

// `payload run` exits once this module has loaded, so wait for the work at the top level.
try {
  await main();
  process.exit(0);
} catch (err) {
  console.error(err);
  process.exit(1);
}
