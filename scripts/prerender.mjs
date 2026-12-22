import fs from "node:fs";
import path from "node:path";
import http from "node:http";
import { chromium } from "playwright";

const DIST_DIR = path.resolve(process.cwd(), "dist");
const ROUTES = [
  "/",
  "/price-list",
  "/laundry-service-porur",
  "/dry-cleaning-porur",
];

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".mp4": "video/mp4",
  ".xml": "application/xml",
  ".txt": "text/plain",
};

function startStaticServer(rootDir) {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const urlPath = (req.url || "/").split("?")[0];
      let filePath = path.join(rootDir, urlPath === "/" ? "index.html" : urlPath);

      if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        filePath = path.join(rootDir, "index.html");
      }

      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, {
        "Content-Type": MIME_TYPES[ext] || "application/octet-stream",
      });
      fs.createReadStream(filePath).pipe(res);
    });

    server.listen(0, "127.0.0.1", () => {
      const address = server.address();
      resolve({ server, port: address.port });
    });
  });
}

async function scrollToTriggerAnimations(page) {
  await page.evaluate(async () => {
    const step = 400;
    const totalHeight = document.body.scrollHeight;
    for (let y = 0; y <= totalHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 80));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(500);
}

async function prerender() {
  const { server, port } = await startStaticServer(DIST_DIR);
  const baseUrl = `http://127.0.0.1:${port}`;
  const browser = await chromium.launch();

  try {
    const page = await browser.newPage({
      viewport: { width: 1280, height: 800 },
    });

    for (const route of ROUTES) {
      const targetUrl = `${baseUrl}${route}`;
      await page.goto(targetUrl, { waitUntil: "networkidle" });
      await page.waitForSelector("h1", { state: "attached", timeout: 10000 });
      await scrollToTriggerAnimations(page);

      if (route === "/") {
        const selectors = [
          "#services",
          "#how-it-works",
          "#students",
          "#pickup",
          "#faq",
          "#contact-name",
          "footer",
        ];
        await scrollToTriggerAnimations(page);
        for (const sel of selectors) {
          if (sel === "footer") {
            await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
          } else {
            const scrollTarget = sel === "#contact-name" ? "#contact" : sel;
            const loc = page.locator(scrollTarget).first();
            if ((await loc.count()) > 0) {
              await loc.scrollIntoViewIfNeeded();
            }
          }
          try {
            await page.waitForSelector(sel, {
              state: "attached",
              timeout: 10000,
            });
          } catch {
            throw new Error(
              `Timed out waiting for deferred section (${sel}) to mount during prerender.`
            );
          }
        }
        await page.waitForTimeout(300);
      }

      await page.evaluate(() => {
        document
          .querySelectorAll('link[rel="modulepreload"][as="script"]')
          .forEach((el) => el.remove());
      });

      const html = await page.content();
      const outFile =
        route === "/"
          ? path.join(DIST_DIR, "index.html")
          : path.join(DIST_DIR, route.slice(1), "index.html");

      fs.mkdirSync(path.dirname(outFile), { recursive: true });
      fs.writeFileSync(outFile, html, "utf-8");
      console.log(`Prerendered ${route} -> ${path.relative(process.cwd(), outFile)}`);
    }
  } finally {
    await browser.close();
    server.close();
  }
}

prerender().catch((err) => {
  console.error("Prerender failed:", err);
  process.exit(1);
});
