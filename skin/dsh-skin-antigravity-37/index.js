// Host half of the 37 skin: serves only the bundled wallpaper document to the
// authenticated Web GUI so the Client half can frame it as the bottom layer.
import { readFile } from "node:fs/promises";

const PREFIX = "/skin-assets/antigravity-37";
const WALLPAPER_PATH = `${PREFIX}/wallpaper.html`;
const wallpaperUrl = new URL("./assets/wallpaper.html", import.meta.url);

/** Register the wallpaper route while the Web server is available; dispose removes it. */
export function apply(ctx) {
  ctx.inject(["webServer"], (webCtx) => {
    const server = webCtx.get("webServer");
    webCtx.effect(() => server.register({
      kind: "prefix",
      path: PREFIX,
      handler: async (req, res) => {
        if (req.method !== "GET" && req.method !== "HEAD") {
          res.writeHead(405, { Allow: "GET, HEAD" }).end();
          return;
        }
        const pathname = new URL(req.url ?? "/", "http://localhost").pathname;
        if (pathname !== WALLPAPER_PATH) {
          res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" }).end("Not found");
          return;
        }
        let bytes;
        try {
          bytes = await readFile(wallpaperUrl);
        } catch (error) {
          if (error && error.code === "ENOENT") {
            res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" }).end("Wallpaper asset missing");
            return;
          }
          throw error;
        }
        res.writeHead(200, {
          "Content-Type": "text/html; charset=utf-8",
          "Content-Length": bytes.length,
          "Cache-Control": "no-store",
          "X-Content-Type-Options": "nosniff"
        });
        res.end(req.method === "HEAD" ? undefined : bytes);
      }
    }), "skin-37: packaged wallpaper");
  });
}
