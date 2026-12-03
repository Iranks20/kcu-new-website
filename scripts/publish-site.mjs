// Publishes the public website from the admin: builds it from the published content and copies the changed
// files into cPanel's public_html. Runs on the admin server (the cPanel Web App container).
//   node scripts/publish-site.mjs               build and upload now
//   node scripts/publish-site.mjs --if-pending  only if a publish was requested and hasn't run yet (used at start-up)
// The admin starts it a moment after content is published (src/cms/sync/hooks.ts).
//
// How:
// 1. The project is copied into .site-build/ (only changed files). The static build can't run in the admin's own
//    folder: it would overwrite the running admin's .next/ folder.
// 2. `npm run build:site` there reads the content from this admin (/api/site-snapshot on 127.0.0.1) and writes out/.
// 3. out/ is uploaded to public_html over SFTP. Only files that changed since the last publish are sent (each is
//    uploaded under a temporary name and then renamed, so visitors never see half a file). Files the previous
//    publish uploaded but this one no longer has are removed; files this script never uploaded are left alone.
//    The SSH key is authorised for SFTP only (internal-sftp): no shell, no commands, no port forwarding.
//
// Environment (the tunnel settings are shared with scripts/with-db-tunnel.mjs):
//   DB_TUNNEL_HOST, DB_TUNNEL_USER, DB_TUNNEL_HOST_KEY, DB_TUNNEL_PORT   the cPanel server, user and host key
//   SITE_PUBLISH_KEY_FILE   SFTP private key (default .secrets/site-publish)
//   SITE_PUBLISH_DIR        target folder (default /home/<DB_TUNNEL_USER>/public_html)
//   SITE_SNAPSHOT_TOKEN     reads the content from this admin
//   PORT                    this admin's port (default 3000)
import { spawn } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import ssh2 from "ssh2";

const env = process.env;
const root = process.cwd();
const work = path.join(root, ".site-build");
const stateFile = path.join(root, ".site-publish-state.json");
const requestFile = path.join(root, ".site-publish-request");
// In /tmp, so a lock left by a stopped container never blocks the next one.
const lockFile = path.join(os.tmpdir(), "kcu-site-publish.lock");
const log = (msg) => console.log(`[publish-site] ${msg}`);

// ---------- lock (one publish at a time) ----------
function lock() {
  try {
    fs.writeFileSync(lockFile, String(process.pid), { flag: "wx" });
    return true;
  } catch (err) {
    if (err.code !== "EEXIST") throw err;
    const pid = Number(fs.readFileSync(lockFile, "utf8"));
    try {
      process.kill(pid, 0);
      return false; // still running: it will see the request when it finishes
    } catch {
      fs.rmSync(lockFile, { force: true });
      return lock();
    }
  }
}
const unlock = () => fs.rmSync(lockFile, { force: true });

// ---------- 1. copy the project into .site-build ----------
// Top-level entries that are not part of the website's source.
const skipTop = new Set([".git", ".next", ".site-build", ".secrets", "node_modules", "out", "media", "coverage", ".env", "kcu-site.zip"]);
// Inside .site-build, made by the build itself: never deleted as "stale".
const keepInWork = new Set(["node_modules", ".next", "out", "public/cms-media", "next-env.d.ts", "tsconfig.tsbuildinfo"]);

function syncDir(from, to, rel = "") {
  fs.mkdirSync(to, { recursive: true });
  const seen = new Set();
  for (const entry of fs.readdirSync(from, { withFileTypes: true })) {
    const relPath = rel ? `${rel}/${entry.name}` : entry.name;
    if (!rel && (skipTop.has(entry.name) || entry.name.startsWith(".site-publish") || entry.name.startsWith(".env"))) continue;
    if (keepInWork.has(relPath)) continue;
    seen.add(entry.name);
    const src = path.join(from, entry.name);
    const dest = path.join(to, entry.name);
    if (entry.isDirectory()) {
      syncDir(src, dest, relPath);
    } else if (entry.isFile()) {
      const a = fs.statSync(src);
      const b = fs.existsSync(dest) ? fs.statSync(dest) : null;
      if (!b || b.size !== a.size || Math.trunc(b.mtimeMs) !== Math.trunc(a.mtimeMs)) {
        fs.copyFileSync(src, dest);
        fs.utimesSync(dest, a.atime, a.mtime);
      }
    }
  }
  // Remove files deleted from the source (a stale page file would otherwise still be built).
  for (const name of fs.readdirSync(to)) {
    const relPath = rel ? `${rel}/${name}` : name;
    if (!seen.has(name) && !keepInWork.has(relPath)) fs.rmSync(path.join(to, name), { recursive: true, force: true });
  }
}

function prepareWork() {
  syncDir(root, work);
  // Use the admin's installed packages instead of installing them again.
  const link = path.join(work, "node_modules");
  if (!fs.existsSync(link)) fs.symlinkSync(path.join(root, "node_modules"), link, process.platform === "win32" ? "junction" : "dir");
}

// ---------- 2. build ----------
function build() {
  return new Promise((resolve, reject) => {
    const buildEnv = {
      ...env,
      CMS_URL: env.SITE_PUBLISH_CMS_URL || `http://127.0.0.1:${env.PORT || 3000}`,
      CMS_PULL_STRICT: "1",
      // node_modules is a link to the admin's folder, so the bundler must be allowed to read files there.
      TURBOPACK_ROOT: root,
      NEXT_TELEMETRY_DISABLED: "1",
    };
    // Lower priority on the server, so the admin stays responsive while the site builds.
    const [cmd, args] = process.platform === "win32" ? ["npm run build:site", []] : ["nice", ["-n", "10", "npm", "run", "build:site"]];
    const child = spawn(cmd, args, { cwd: work, env: buildEnv, stdio: "inherit", shell: process.platform === "win32" });
    child.on("error", reject);
    child.on("exit", (code) => (code === 0 ? resolve() : reject(new Error(`build:site exited with code ${code}`))));
  });
}

function listFiles(dir, rel = "", out = {}) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const relPath = rel ? `${rel}/${entry.name}` : entry.name;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) listFiles(full, relPath, out);
    else if (entry.isFile()) out[relPath] = createHash("sha256").update(fs.readFileSync(full)).digest("hex");
  }
  return out;
}

// ---------- 3. upload ----------
function connect() {
  for (const name of ["DB_TUNNEL_HOST", "DB_TUNNEL_USER", "DB_TUNNEL_HOST_KEY"]) if (!env[name]) throw new Error(`${name} is not set.`);
  const expected = env.DB_TUNNEL_HOST_KEY.replace(/^SHA256:/, "").replace(/=+$/, "");
  return new Promise((resolve, reject) => {
    const client = new ssh2.Client();
    client.on("ready", () => client.sftp((err, sftp) => (err ? reject(err) : resolve({ client, sftp }))));
    client.on("error", reject);
    client.connect({
      host: env.DB_TUNNEL_HOST,
      port: Number(env.DB_TUNNEL_PORT || 22),
      username: env.DB_TUNNEL_USER,
      privateKey: fs.readFileSync(env.SITE_PUBLISH_KEY_FILE || path.join(root, ".secrets/site-publish")),
      hostVerifier: (key) => createHash("sha256").update(key).digest("base64").replace(/=+$/, "") === expected,
      readyTimeout: 20_000,
      keepaliveInterval: 15_000,
    });
  });
}

const call = (fn) => new Promise((resolve, reject) => fn((err, value) => (err ? reject(err) : resolve(value))));

async function upload(outDir, files, previous) {
  const dest = (env.SITE_PUBLISH_DIR || `/home/${env.DB_TUNNEL_USER}/public_html`).replace(/\/+$/, "");
  const changed = Object.keys(files).filter((f) => previous[f] !== files[f]);
  const removed = Object.keys(previous).filter((f) => !(f in files));
  // Assets first, then pages, then .htaccess: a new page never points at a file that isn't there yet.
  const rank = (f) => (path.basename(f) === ".htaccess" ? 2 : f.endsWith(".html") ? 1 : 0);
  changed.sort((a, b) => rank(a) - rank(b));
  log(`${changed.length} changed, ${removed.length} removed, ${Object.keys(files).length - changed.length} unchanged`);
  if (!changed.length && !removed.length) return { ...files };

  const { client, sftp } = await connect();
  const state = { ...previous };
  try {
    // One promise per folder, so parallel uploads into the same new folder create it once.
    const made = new Map();
    const mkdirs = (dir) => {
      if (dir === dest || dir.length < dest.length) return Promise.resolve();
      if (!made.has(dir)) {
        made.set(
          dir,
          (async () => {
            await mkdirs(path.posix.dirname(dir));
            const stat = await call((cb) => sftp.stat(dir, cb)).catch(() => null);
            if (!stat) await call((cb) => sftp.mkdir(dir, { mode: 0o755 }, cb));
          })(),
        );
      }
      return made.get(dir);
    };
    async function put(rel) {
      const target = `${dest}/${rel}`;
      const temp = `${target}.uploading`;
      try {
        await mkdirs(path.posix.dirname(target));
        await call((cb) => sftp.fastPut(path.join(outDir, rel), temp, { mode: 0o644 }, cb));
        await call((cb) => sftp.ext_openssh_rename(temp, target, cb));
      } catch (err) {
        throw new Error(`Uploading ${rel}: ${err.message}`, { cause: err });
      }
      state[rel] = files[rel];
    }
    // A few at a time, keeping the order of the groups above.
    for (const group of [0, 1, 2]) {
      const queue = changed.filter((f) => rank(f) === group);
      await Promise.all(
        Array.from({ length: 6 }, async () => {
          for (let rel = queue.shift(); rel; rel = queue.shift()) await put(rel);
        }),
      );
    }
    for (const rel of removed) {
      await call((cb) => sftp.unlink(`${dest}/${rel}`, (err) => cb(err && err.code !== 2 ? err : null)));
      delete state[rel];
    }
    // Folders left empty (e.g. a deleted programme's page) would answer 403 instead of 404, so remove them.
    // rmdir only succeeds on an empty folder, so anything that still holds files is kept.
    const emptied = new Set();
    for (const rel of removed) for (let d = path.posix.dirname(rel); d !== "."; d = path.posix.dirname(d)) emptied.add(d);
    for (const d of [...emptied].sort((a, b) => b.split("/").length - a.split("/").length)) {
      await call((cb) => sftp.rmdir(`${dest}/${d}`, () => cb(null)));
    }
  } finally {
    // Remember what was uploaded even if something failed, so the next publish only sends the rest.
    fs.writeFileSync(stateFile, JSON.stringify({ updatedAt: new Date().toISOString(), files: state }));
    client.end();
  }
  return state;
}

// ---------- run ----------
async function publishOnce() {
  const started = Date.now();
  fs.rmSync(requestFile, { force: true });
  // --skip-build: upload the last build again (for testing the upload).
  if (!process.argv.includes("--skip-build")) {
    prepareWork();
    await build();
  }
  const outDir = path.join(work, "out");
  const files = listFiles(outDir);
  // Never publish a broken build over the live site.
  const pages = Object.keys(files).filter((f) => f.endsWith(".html")).length;
  if (!files["index.html"] || !files[".htaccess"] || pages < 50) throw new Error(`The build looks incomplete (${pages} pages); nothing was uploaded.`);
  const previous = fs.existsSync(stateFile) ? JSON.parse(fs.readFileSync(stateFile, "utf8")).files : {};
  await upload(outDir, files, previous);
  log(`Website published in ${Math.round((Date.now() - started) / 1000)}s (${pages} pages).`);
}

async function main() {
  const ifPending = process.argv.includes("--if-pending");
  if (ifPending && !fs.existsSync(requestFile)) return;
  if (!ifPending) fs.writeFileSync(requestFile, new Date().toISOString());
  // Keep going while new requests arrive during a publish; if another publish is running, it picks this one up.
  while (fs.existsSync(requestFile)) {
    if (!lock()) return log("A publish is already running; it will include these changes.");
    try {
      await publishOnce();
    } catch (err) {
      // Leave a request behind, so the next start-up or publish tries again.
      fs.writeFileSync(requestFile, new Date().toISOString());
      throw err;
    } finally {
      unlock();
    }
  }
}

main().catch((err) => {
  console.error(`[publish-site] Failed: ${err.stack || err}`);
  process.exit(1);
});
