const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const { spawn } = require("node:child_process");
const path = require("node:path");

const PORT = 3456;
const BASE_URL = `http://localhost:${PORT}`;
let server;

// Start index.js as a child process on a test port and wait until it's listening
before(async () => {
  server = spawn(process.execPath, [path.join(__dirname, "index.js")], {
    env: { ...process.env, PORT: String(PORT) },
    stdio: ["ignore", "pipe", "inherit"],
  });

  await new Promise((resolve, reject) => {
    const timer = setTimeout(
      () => reject(new Error("Server did not start within 5s")),
      5000
    );
    server.stdout.on("data", (data) => {
      if (data.toString().includes("Server running")) {
        clearTimeout(timer);
        resolve();
      }
    });
    server.on("error", reject);
    server.on("exit", (code) => reject(new Error(`Server exited early (${code})`)));
  });
});

after(() => {
  if (server) server.kill();
});

test("GET / returns a greeting and an ISO timestamp", async () => {
  const res = await fetch(`${BASE_URL}/`);
  assert.equal(res.status, 200);

  const body = await res.json();
  assert.equal(body.message, "Hello from Node.js!");
  assert.ok(!Number.isNaN(Date.parse(body.time)), "time should be a valid date");
});

test("POST /echo returns the JSON body it was sent", async () => {
  const payload = { hi: "there", n: 42 };
  const res = await fetch(`${BASE_URL}/echo`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  assert.equal(res.status, 200);

  const body = await res.json();
  assert.deepEqual(body, { received: payload });
});

test("unknown routes return 404", async () => {
  const res = await fetch(`${BASE_URL}/does-not-exist`);
  assert.equal(res.status, 404);
});
