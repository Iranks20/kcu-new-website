// Refreshes src/content/data/*.json from the database. Runs before every build (see "prebuild" in package.json).
//   npm run cms:pull
// If the database can't be reached, the build continues with the snapshot already in the repository.
import { getPayload } from "payload";
import config from "@payload-config";
import { pullContent } from "../sync/pull";

async function main() {
  if (!process.env.DATABASE_URL) {
    console.warn("[cms:pull] DATABASE_URL is not set; building with the committed content snapshot.");
    return;
  }
  try {
    const payload = await getPayload({ config });
    const changed = await pullContent(payload);
    console.log(changed.length ? `[cms:pull] Updated: ${changed.join(", ")}` : "[cms:pull] Content snapshot is up to date.");
  } catch (err) {
    if (process.env.CMS_PULL_STRICT) throw err;
    console.warn("[cms:pull] Could not read the database; building with the committed content snapshot.", err);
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
