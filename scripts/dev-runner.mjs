import { spawn, spawnSync } from "node:child_process";
import { createServer } from "node:net";
import { mkdir, open, readFile, unlink } from "node:fs/promises";
import { unlinkSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const nodeVersion = process.versions.node.split(".").map(Number);
const supportedNode = nodeVersion[0] >= 24 || (nodeVersion[0] === 22 && nodeVersion[1] >= 13) || (nodeVersion[0] === 20 && nodeVersion[1] >= 19);
if (!supportedNode) {
  console.error(`Use Node.js 20.19+, 22.13+, or 24+. Found ${process.versions.node}.`);
  process.exit(1);
}

const lockPath = resolve(root, ".next", "runner.lock");
await mkdir(dirname(lockPath), { recursive: true });
process.on("exit", () => { try { unlinkSync(lockPath); } catch {} });
let lock;
try {
  lock = await open(lockPath, "wx");
  await lock.writeFile(String(process.pid));
} catch {
  try {
    const existingPid = Number(await readFile(lockPath, "utf8"));
    process.kill(existingPid, 0);
    console.log(`A KRAVE development runner is already active (PID ${existingPid}). Stop it before starting another.`);
    process.exit(0);
  } catch {
    await unlink(lockPath).catch(() => {});
    lock = await open(lockPath, "wx");
    await lock.writeFile(String(process.pid));
  }
}

const run = (command, args, options = {}) => {
  const executable = process.platform === "win32" ? (process.env.ComSpec ?? "cmd.exe") : command;
  const commandArgs = process.platform === "win32" ? ["/d", "/s", "/c", `${command} ${args.join(" ")}`] : args;
  return spawnSync(executable, commandArgs, { cwd: root, stdio: "inherit", windowsHide: true, ...options });
};
const npm = process.platform === "win32" ? "npm.cmd" : "npm";
const npmVersion = process.platform === "win32"
  ? spawnSync(process.env.ComSpec ?? "cmd.exe", ["/d", "/s", "/c", "npm --version"], { cwd: root, encoding: "utf8", windowsHide: true })
  : spawnSync(npm, ["--version"], { cwd: root, encoding: "utf8" });
if (npmVersion.status !== 0) {
  console.error("npm was not found. Install Node.js with npm, then run this launcher again.");
  await lock.close(); await unlink(lockPath).catch(() => {}); process.exit(1);
}
console.log(`Using npm ${npmVersion.stdout.trim()}.`);
try { await import("node:fs/promises").then(({ access }) => access(resolve(root, "package-lock.json"))); }
catch {
  console.error("package-lock.json is missing. Restore the npm lockfile before starting the project.");
  await lock.close(); await unlink(lockPath).catch(() => {}); process.exit(1);
}
console.log("No required environment variables. Optional canonical URL settings are documented in .env.example.");
if (!await import("node:fs/promises").then(({ access }) => access(resolve(root, "node_modules")).then(() => true).catch(() => false))) {
  console.log("Dependencies are missing. Installing with the npm lockfile…");
  const install = run(npm, ["ci"]);
  if (install.status !== 0) {
    console.error("Dependency installation failed. Check the npm output above and try again.");
    await lock.close(); await unlink(lockPath).catch(() => {}); process.exit(install.status ?? 1);
  }
}

async function portAvailable(port) {
  return new Promise((resolvePort) => {
    const server = createServer();
    server.once("error", () => resolvePort(false));
    server.listen(port, "127.0.0.1", () => server.close(() => resolvePort(true)));
  });
}
let port;
for (let candidate = 3000; candidate <= 3010; candidate++) {
  if (await portAvailable(candidate)) { port = candidate; break; }
}
if (!port) {
  console.error("Ports 3000–3010 are occupied. Stop a project you own or free a port, then try again.");
  await lock.close(); await unlink(lockPath).catch(() => {}); process.exit(1);
}

const url = `http://localhost:${port}`;
console.log(`Starting KRAVE at ${url}. Press Ctrl+C to stop the server.`);
const serverArgs = ["run", "dev", "--", "--hostname", "127.0.0.1", "--port", String(port)];
const child = process.platform === "win32"
  ? spawn(process.env.ComSpec ?? "cmd.exe", ["/d", "/s", "/c", `npm ${serverArgs.join(" ")}`], {
      cwd: root, stdio: ["inherit", "pipe", "pipe"], env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1", NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL ?? url },
    })
  : spawn(npm, serverArgs, {
      cwd: root, stdio: ["inherit", "pipe", "pipe"], env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1", NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL ?? url },
    });
child.stdout.on("data", (chunk) => process.stdout.write(chunk));
child.stderr.on("data", (chunk) => process.stderr.write(chunk));
let opened = false;
let checking = false;
const readiness = setInterval(async () => {
  if (opened || checking || child.exitCode !== null) return;
  checking = true;
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(1200) });
    if (response.ok || response.status < 500) {
      opened = true;
      clearInterval(readiness);
      console.log(`Website ready: ${url}`);
      const browser = process.platform === "win32"
        ? spawn("cmd", ["/c", "start", "", url], { cwd: root, windowsHide: true, stdio: "ignore" })
        : process.platform === "darwin" ? spawn("open", [url], { stdio: "ignore" }) : spawn("xdg-open", [url], { stdio: "ignore" });
      browser.on("error", () => console.log(`Open this address in your browser: ${url}`));
    }
  } catch {} finally { checking = false; }
}, 800);
const timeout = setTimeout(() => {
  if (!opened) console.error("The server did not report ready within two minutes. Check the development logs above.");
}, 120_000);

async function cleanup() {
  clearInterval(readiness); clearTimeout(timeout);
  if (child.exitCode === null) {
    if (process.platform === "win32" && child.pid) spawnSync("taskkill", ["/pid", String(child.pid), "/t", "/f"], { stdio: "ignore", windowsHide: true });
    else child.kill("SIGTERM");
  }
  await lock.close().catch(() => {}); await unlink(lockPath).catch(() => {});
}
process.on("SIGINT", async () => { await cleanup(); process.exit(130); });
process.on("SIGTERM", async () => { await cleanup(); process.exit(143); });
child.on("exit", async (code) => { await cleanup(); process.exit(code ?? 0); });
child.on("error", async (error) => { console.error(`Could not start the development server: ${error.message}`); await cleanup(); process.exit(1); });
