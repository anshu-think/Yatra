import { spawnSync } from "node:child_process";

function run(args) {
  const result = spawnSync("npm", args, { stdio: "inherit" });
  if (result.status !== 0) process.exit(result.status ?? 1);
}

run(["exec", "--prefix", "apps/backend", "--", "medusa", "db:migrate"]);
run(["run", "seed", "--prefix", "apps/backend"]);
