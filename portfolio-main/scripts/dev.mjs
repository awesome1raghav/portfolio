import net from "node:net";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const projectRoot = dirname(fileURLToPath(import.meta.url));
function findAvailablePort() {
  return new Promise((resolvePort) => {
    const server = net.createServer();

    server.once("listening", () => {
      const address = server.address();
      server.close(() => resolvePort(address.port));
    });

    server.listen(0, "0.0.0.0");
  });
}

const port = await findAvailablePort();
const nextBin = resolve(
  projectRoot,
  "..",
  "node_modules",
  "next",
  "dist",
  "bin",
  "next",
);

const child = spawn(process.execPath, [nextBin, "dev", "-p", String(port)], {
  cwd: resolve(projectRoot, ".."),
  stdio: "inherit",
  env: process.env,
});

child.on("exit", (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
    return;
  }

  process.exit(code ?? 0);
});
