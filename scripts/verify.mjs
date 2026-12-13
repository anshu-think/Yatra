import { spawnSync } from "node:child_process";

const steps = [
  ["npm", ["run", "typecheck", "--prefix", "apps/storefront"]],
  ["npm", ["test", "--prefix", "apps/storefront"]],
  ["npm", ["run", "build", "--prefix", "apps/storefront"]],
];

for (const [cmd, args] of steps) {
  console.log(`\n> ${cmd} ${args.join(" ")}`);
  const result = spawnSync(cmd, args, { stdio: "inherit" });
  if (result.status !== 0) process.exit(result.status ?? 1);
}

console.log("\nverify passed");
