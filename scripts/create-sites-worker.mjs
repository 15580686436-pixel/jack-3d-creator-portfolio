import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const serverDir = join(process.cwd(), "dist", "server");

await mkdir(serverDir, { recursive: true });
await writeFile(
  join(serverDir, "index.js"),
  `const immutableAssetPattern = /\\.[a-zA-Z0-9]+$/;

function withCacheHeaders(response, pathname) {
  const headers = new Headers(response.headers);

  if (immutableAssetPattern.test(pathname) && pathname !== "/index.html") {
    headers.set("cache-control", "public, max-age=31536000, immutable");
  } else {
    headers.set("cache-control", "public, max-age=60");
  }

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const assetResponse = await env.ASSETS.fetch(request);

    if (assetResponse.status !== 404) {
      return withCacheHeaders(assetResponse, url.pathname);
    }

    if (request.method === "GET" && !immutableAssetPattern.test(url.pathname)) {
      const fallbackUrl = new URL("/index.html", request.url);
      const fallbackResponse = await env.ASSETS.fetch(new Request(fallbackUrl, request));
      return withCacheHeaders(fallbackResponse, "/index.html");
    }

    return assetResponse;
  },
};
`,
  "utf8",
);
