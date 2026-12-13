import { spawn } from "node:child_process";

const children = [
  spawn("npm", ["run", "dev", "--prefix", "apps/backend"], { stdio: "inherit" }),
  spawn("npm", ["run", "dev", "--prefix", "apps/storefront"], { stdio: "inherit" }),
];

function stop() {
  for (const child of children) child.kill("SIGTERM");
}

process.on("SIGINT", stop);
process.on("SIGTERM", stop);
