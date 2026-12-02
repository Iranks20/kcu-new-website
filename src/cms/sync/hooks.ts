/* eslint-disable @typescript-eslint/no-explicit-any */
// Keeps the website in step with the admin. After content is saved or deleted:
// - in development, the JSON snapshot is refreshed a moment later, so the local site updates on its own;
// - in production, the GitHub "Deploy website" workflow is started (GITHUB_DEPLOY_TOKEN, GITHUB_REPO), which
//   reads the content from /api/site-snapshot, builds the static site and uploads it to cPanel.
import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, CollectionConfig, GlobalAfterChangeHook, GlobalConfig, Payload, PayloadRequest } from "payload";

let timer: ReturnType<typeof setTimeout> | undefined;

async function sync(payload: Payload, req: PayloadRequest, reason: string) {
  if (req.context?.skipSync) return;

  if (process.env.NODE_ENV === "development") {
    clearTimeout(timer);
    timer = setTimeout(async () => {
      try {
        const { pullContent } = await import("./pull");
        const changed = await pullContent(payload);
        if (changed.length) payload.logger.info(`[cms] Site content refreshed (${changed.join(", ")}) after ${reason}`);
      } catch (err) {
        payload.logger.warn(`[cms] Could not refresh site content: ${String(err)}`);
      }
    }, 1500);
    return;
  }

  const { GITHUB_DEPLOY_TOKEN: token, GITHUB_REPO: repo, GITHUB_DEPLOY_REF: ref = "main" } = process.env;
  if (!token || !repo) return;
  // Editors often save several things in a row: wait until it has been quiet for 30 seconds, then rebuild once.
  clearTimeout(timer);
  timer = setTimeout(async () => {
    try {
      const res = await fetch(`https://api.github.com/repos/${repo}/actions/workflows/deploy-site.yml/dispatches`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" },
        body: JSON.stringify({ ref, inputs: { reason: `CMS: ${reason}`.slice(0, 100) } }),
      });
      if (!res.ok) throw new Error(`${res.status} ${await res.text()}`);
      payload.logger.info(`[cms] Website rebuild started after ${reason}`);
    } catch (err) {
      payload.logger.warn(`[cms] Could not start the website rebuild: ${String(err)}`);
    }
  }, 30_000);
}

/** Saving a draft doesn't change the live site, unless it unpublishes a published document. */
const affectsSite = (doc: any, previousDoc: any) => doc?._status !== "draft" || previousDoc?._status === "published";

export function withSiteSync(collection: CollectionConfig): CollectionConfig {
  const afterChange: CollectionAfterChangeHook = async ({ doc, previousDoc, req, operation }) => {
    if (affectsSite(doc, previousDoc)) await sync(req.payload, req, `${operation} in ${collection.slug}`);
    return doc;
  };
  const afterDelete: CollectionAfterDeleteHook = async ({ doc, req }) => {
    await sync(req.payload, req, `delete in ${collection.slug}`);
    return doc;
  };
  return {
    ...collection,
    hooks: {
      ...collection.hooks,
      afterChange: [...(collection.hooks?.afterChange ?? []), afterChange],
      afterDelete: [...(collection.hooks?.afterDelete ?? []), afterDelete],
    },
  };
}

export function withGlobalSiteSync(global: GlobalConfig): GlobalConfig {
  const afterChange: GlobalAfterChangeHook = async ({ doc, req }) => {
    await sync(req.payload, req, `update of ${global.slug}`);
    return doc;
  };
  return { ...global, hooks: { ...global.hooks, afterChange: [...(global.hooks?.afterChange ?? []), afterChange] } };
}
