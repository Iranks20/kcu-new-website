// Starts the admin on cPanel with its database reached through an SSH tunnel.
//   npm run start:cpanel              (the import if needed, the server, and any interrupted website publish)
//   node scripts/with-db-tunnel.mjs "<command>"
//
// Why: cPanel's PostgreSQL only accepts connections from the server itself, and Web Apps run the admin
// in a container. The container connects back to the cPanel account over SSH, and PostgreSQL connections
// go through that encrypted tunnel to 127.0.0.1:5432 on the server.
// The SSH key is authorised on the account for port forwarding to 127.0.0.1:5432 only (no shell, no commands).
//
// Environment:
//   DB_TUNNEL_HOST        the cPanel server (e.g. 92.205.232.195). Without it, the command runs with no tunnel.
//   DB_TUNNEL_USER        the cPanel user name
//   DB_TUNNEL_KEY_FILE    path to the private key file (on cPanel: /app/.secrets/db-tunnel, mode 0600), or
//   DB_TUNNEL_KEY         the private key, base64-encoded (env values can't hold line breaks)
//   DB_TUNNEL_HOST_KEY    the server's host key fingerprint, "SHA256:..." (ssh-keygen -lf), so the tunnel
//                         refuses to connect to anything pretending to be the server
//   DB_TUNNEL_PORT        SSH port, default 22
//   DB_TUNNEL_LOCAL_PORT  local port the database is reached on, default 5433 (DATABASE_URL points here)
//   DB_TUNNEL_REMOTE      database address on the server, default 127.0.0.1:5432
import { spawn } from "node:child_process";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import net from "node:net";
import ssh2 from "ssh2";

const env = process.env;
// The import runs alongside the server: a first import takes a few minutes, and cPanel restarts an app that
// doesn't answer within about a minute. On later starts it finds the content and does nothing.
// A website publish that was interrupted (e.g. by a restart) runs again two minutes after start-up.
// The server must stay the last (foreground) command: when it ends, the app ends.
const command =
  process.argv.slice(2).join(" ") ||
  "npm run cms:seed:if-empty & (sleep 120 && node scripts/publish-site.mjs --if-pending) & npm run start";
const log = (msg) => console.log(`[db-tunnel] ${msg}`);

function run() {
  const child = spawn(command, { shell: true, stdio: "inherit", env });
  for (const signal of ["SIGTERM", "SIGINT"]) process.on(signal, () => child.kill(signal));
  child.on("exit", (code, signal) => process.exit(code ?? (signal ? 1 : 0)));
}

if (!env.DB_TUNNEL_HOST) {
  run();
} else {
  for (const name of ["DB_TUNNEL_USER", "DB_TUNNEL_HOST_KEY"]) {
    if (!env[name]) throw new Error(`[db-tunnel] ${name} is not set.`);
  }
  if (!env.DB_TUNNEL_KEY_FILE && !env.DB_TUNNEL_KEY) throw new Error("[db-tunnel] Set DB_TUNNEL_KEY_FILE or DB_TUNNEL_KEY.");
  const privateKey = env.DB_TUNNEL_KEY_FILE ? readFileSync(env.DB_TUNNEL_KEY_FILE) : Buffer.from(env.DB_TUNNEL_KEY, "base64");
  const [remoteHost, remotePort] = (env.DB_TUNNEL_REMOTE || "127.0.0.1:5432").split(":");
  const localPort = Number(env.DB_TUNNEL_LOCAL_PORT || 5433);
  const expectedHostKey = env.DB_TUNNEL_HOST_KEY.replace(/^SHA256:/, "").replace(/=+$/, "");

  let client = null;
  let ready = false;
  let waiting = [];
  let retryDelay = 1000;
  let started = false;

  const whenReady = () =>
    ready ? Promise.resolve(client) : new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error("tunnel not ready after 30s")), 30_000);
      waiting.push((c) => (clearTimeout(timer), resolve(c)));
    });

  function connect() {
    const c = new ssh2.Client();
    c.on("ready", () => {
      log(`connected to ${env.DB_TUNNEL_HOST}`);
      client = c;
      ready = true;
      retryDelay = 1000;
      const queued = waiting;
      waiting = [];
      queued.forEach((resolve) => resolve(c));
      if (!started) ((started = true), run());
    });
    c.on("error", (err) => log(`error: ${err.message}`));
    c.on("close", () => {
      if (client === c) ((ready = false), (client = null));
      log(`connection closed; reconnecting in ${retryDelay / 1000}s`);
      setTimeout(connect, retryDelay);
      retryDelay = Math.min(retryDelay * 2, 30_000);
    });
    c.connect({
      host: env.DB_TUNNEL_HOST,
      port: Number(env.DB_TUNNEL_PORT || 22),
      username: env.DB_TUNNEL_USER,
      privateKey,
      hostVerifier: (key) => createHash("sha256").update(key).digest("base64").replace(/=+$/, "") === expectedHostKey,
      keepaliveInterval: 15_000,
      keepaliveCountMax: 4,
      readyTimeout: 20_000,
    });
  }

  const server = net.createServer((socket) => {
    socket.on("error", () => {});
    whenReady()
      .then((c) =>
        c.forwardOut("127.0.0.1", 0, remoteHost, Number(remotePort), (err, stream) => {
          if (err) {
            log(`forward failed: ${err.message}`);
            return socket.destroy();
          }
          stream.on("error", () => socket.destroy());
          socket.pipe(stream).pipe(socket);
          stream.on("close", () => socket.destroy());
          socket.on("close", () => stream.end());
        }),
      )
      .catch((err) => (log(err.message), socket.destroy()));
  });
  server.listen(localPort, "127.0.0.1", () => {
    log(`listening on 127.0.0.1:${localPort} -> ${remoteHost}:${remotePort} on the server`);
    connect();
  });
}
