// Checks the session route on the built app, without a key or network: it
// starts `next start` with a preloaded stub (stub-muzekit-api.mjs) that
// answers Muzekit's API, then calls the route. Run `npm run build` first.
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import fs from "node:fs";

if (!fs.existsSync(".next/BUILD_ID")) {
  console.error("Build first: npm run build");
  process.exit(1);
}

const port = 3900 + Math.floor(Math.random() * 90);
const server = spawn("npx", ["next", "start", "-p", String(port)], {
  env: { ...process.env, MUZEKIT_SECRET_KEY: "mk_test_stub", NODE_OPTIONS: "--import ./scripts/stub-muzekit-api.mjs" },
  stdio: ["ignore", "pipe", "inherit"],
});

try {
  await new Promise((resolve, reject) => {
    server.stdout.on("data", (d) => /Ready|started/i.test(d) && resolve());
    server.on("exit", (code) => reject(new Error(`next start exited (${code})`)));
    setTimeout(() => reject(new Error("next start didn't start in 30s")), 30_000);
  });
  const res = await fetch(`http://127.0.0.1:${port}/api/muzekit-session`, { method: "POST" });
  assert.equal(res.status, 200);
  // The stub only answers a request with the key and the demo user, so this checks both.
  assert.deepEqual(await res.json(), { client_secret: "cs_stub" });
  console.log("ok: the session route answers a client secret");
} finally {
  server.kill();
}
