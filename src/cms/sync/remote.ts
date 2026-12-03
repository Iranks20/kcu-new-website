// Fetches the content snapshot from the live admin (/api/site-snapshot) for the static-site build.
// Files uploaded in the admin are downloaded into public/cms-media/, so the website serves its own copies
// and keeps working even when the admin is down.
import fs from "fs";
import path from "path";

const mediaDir = path.resolve(process.cwd(), "public/cms-media");
// "/api/media/file/x.webp" or "https://admin.example.com/api/media/file/x.webp", as a JSON string value.
const mediaUrl = /"((?:https?:\/\/[^"/]+)?\/api\/media\/file\/([^"?#]+))(?:\?[^"]*)?"/g;

export async function fetchRemoteSnapshot(cmsUrl: string, token: string): Promise<Record<string, string>> {
  const base = cmsUrl.replace(/\/+$/, "");
  const res = await fetch(`${base}/api/site-snapshot`, { headers: { Authorization: `Bearer ${token}` } });
  if (!res.ok) throw new Error(`Snapshot request failed: ${res.status} ${await res.text()}`);
  const { files } = (await res.json()) as { files: Record<string, string> };
  if (!files?.schools || !files?.programmes || !files?.news) throw new Error("Snapshot is missing schools, programmes or news.");

  // Collect every uploaded file the content refers to, then download each once.
  const wanted = new Map<string, string>(); // encoded file name -> source URL
  for (const text of Object.values(files)) {
    // Always from the admin the snapshot came from (the URLs in it may name its public address).
    for (const [, , name] of text.matchAll(mediaUrl)) wanted.set(name, `${base}/api/media/file/${name}`);
  }
  fs.mkdirSync(mediaDir, { recursive: true });
  for (const [name, url] of wanted) {
    const file = path.join(mediaDir, decodeURIComponent(name));
    if (path.dirname(file) !== mediaDir) throw new Error(`Unexpected media file name: ${name}`);
    if (fs.existsSync(file)) continue;
    const media = await fetch(url);
    if (!media.ok) throw new Error(`Could not download ${url}: ${media.status}`);
    fs.writeFileSync(file, Buffer.from(await media.arrayBuffer()));
  }

  return Object.fromEntries(
    Object.entries(files).map(([file, text]) => [file, text.replace(mediaUrl, (_m, _url, name) => `"/cms-media/${name}"`)]),
  );
}
