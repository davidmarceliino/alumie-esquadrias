import { spawn } from "node:child_process";
import { mkdir, writeFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

const args = Object.fromEntries(
  process.argv.slice(2).map((arg) => {
    const [key, ...value] = arg.replace(/^--/, "").split("=");
    return [key, value.join("=")];
  }),
);

const url = args.url ?? "http://localhost:3000";
const width = Number(args.w ?? 1440);
const height = Number(args.h ?? 900);
const out = args.out ?? "shots";
const port = Number(args.port ?? 9333);
const selectors = (args.at ?? "top").split(",");
const scale = Number(args.scale ?? 1);
const clickSelector = args.click ?? "";
const scrollOffset = Number(args.scroll ?? 0);
const reducedMotion = args.reduce === "1";

const chrome = [
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
].find(Boolean);

const profile = join(tmpdir(), `alumie-shots-${Date.now()}`);
await mkdir(out, { recursive: true });
await mkdir(profile, { recursive: true });

const child = spawn(
  chrome,
  [
    "--headless=new",
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${profile}`,
    "--no-first-run",
    "--no-default-browser-check",
    "--hide-scrollbars",
    "--force-color-profile=srgb",
    "--disable-background-networking",
    "about:blank",
  ],
  { stdio: "ignore", detached: false },
);

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

let socket;
try {
  let target;
  for (let attempt = 0; attempt < 60; attempt += 1) {
    try {
      const response = await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, {
        method: "PUT",
      });
      target = await response.json();
      break;
    } catch {
      await sleep(250);
    }
  }

  if (!target?.webSocketDebuggerUrl) {
    throw new Error("Chrome did not expose a debugging target");
  }

  socket = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    socket.addEventListener("open", resolve, { once: true });
    socket.addEventListener("error", reject, { once: true });
  });

  let messageId = 0;
  const pending = new Map();
  const events = new Map();

  socket.addEventListener("message", (event) => {
    const message = JSON.parse(event.data);
    if (message.id && pending.has(message.id)) {
      const { resolve, reject } = pending.get(message.id);
      pending.delete(message.id);
      if (message.error) reject(new Error(JSON.stringify(message.error)));
      else resolve(message.result);
      return;
    }
    const listeners = events.get(message.method);
    if (listeners) {
      for (const listener of listeners) listener(message.params);
      events.delete(message.method);
    }
  });

  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      messageId += 1;
      pending.set(messageId, { resolve, reject });
      socket.send(JSON.stringify({ id: messageId, method, params }));
    });

  const once = (method) =>
    new Promise((resolve) => {
      const listeners = events.get(method) ?? [];
      listeners.push(resolve);
      events.set(method, listeners);
    });

  await send("Page.enable");
  await send("Runtime.enable");
  await send("Emulation.setDeviceMetricsOverride", {
    width,
    height,
    deviceScaleFactor: scale,
    mobile: width < 700,
  });
  await send("Emulation.setEmulatedMedia", {
    features: [
      {
        name: "prefers-reduced-motion",
        value: reducedMotion ? "reduce" : "no-preference",
      },
    ],
  });

  const loaded = once("Page.loadEventFired");
  await send("Page.navigate", { url });
  await loaded;
  await sleep(1200);

  const evaluate = async (expression) => {
    const result = await send("Runtime.evaluate", {
      expression,
      awaitPromise: true,
      returnByValue: true,
    });
    return result.result?.value;
  };

  await evaluate(
    "document.querySelector('nextjs-portal')?.remove(); document.documentElement.style.scrollBehavior='auto'; window.scrollTo(0,0);",
  );

  if (clickSelector) {
    await evaluate(
      `document.querySelector(${JSON.stringify(clickSelector)})?.click();`,
    );
    await sleep(900);
  }

  for (const selector of selectors) {
    const y = await evaluate(
      selector === "top"
        ? "0"
        : `(() => { const el = document.querySelector(${JSON.stringify(selector)}); if (!el) return null; const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0; return Math.round(el.getBoundingClientRect().top + window.scrollY - margin); })()`,
    );
    if (y === null || y === undefined) {
      console.log(`missing selector: ${selector}`);
      continue;
    }
    await evaluate(`window.scrollTo(0, ${Math.max(0, y + scrollOffset)});`);
    await sleep(1100);
    if (args.debug) {
      const info = await evaluate(
        `JSON.stringify({ reveal: document.documentElement.getAttribute('data-reveal'), items: [...document.querySelectorAll('[data-reveal]')].map((el) => ({ visible: el.getAttribute('data-visible'), top: Math.round(el.getBoundingClientRect().top), h: Math.round(el.getBoundingClientRect().height) })) })`,
      );
      console.log(`debug ${selector}: ${info}`);
    }
    const shot = await send("Page.captureScreenshot", {
      format: "jpeg",
      quality: 88,
      captureBeyondViewport: false,
    });
    const name = `${width}-${selector.replace(/[^a-z0-9_-]/gi, "") || "top"}.jpg`;
    await writeFile(join(out, name), Buffer.from(shot.data, "base64"));
    console.log(`saved ${name}`);
  }
} finally {
  socket?.close();
  child.kill();
  await sleep(300);
  await rm(profile, { recursive: true, force: true }).catch(() => {});
}
