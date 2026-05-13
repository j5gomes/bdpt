import { serve } from "@hono/node-server";
import { serveStatic } from "@hono/node-server/serve-static";
import { readFileSync } from "node:fs";
import { Hono } from "hono";
import { cors } from "hono/cors";
import { logger } from "hono/logger";
import { db } from "./lib/db";

const isProd = process.env.NODE_ENV === "production";

// API router
const api = new Hono();

api.use(logger());
api.use(
  cors({
    origin: isProd
      ? (process.env.APP_URL ?? "*")
      : "http://localhost:3000",
  })
);

api.get("/health", (c) => c.json({ status: "ok" }));

// Series
api.get("/series", async (c) => {
  const series = await db.series.findMany({
    include: { publisher: true, genres: { include: { genre: true } } },
    orderBy: { createdAt: "desc" },
  });
  return c.json(series);
});

api.get("/series/:slug", async (c) => {
  const series = await db.series.findUnique({
    where: { slug: c.req.param("slug") },
    include: {
      publisher: true,
      genres: { include: { genre: true } },
      albums: { orderBy: { volume: "asc" } },
    },
  });
  if (!series) return c.json({ error: "Not found" }, 404);
  return c.json(series);
});

// Albums
api.get("/albums", async (c) => {
  const albums = await db.album.findMany({
    include: {
      series: { include: { publisher: true } },
      authors: { include: { author: true } },
    },
    orderBy: { publishedAt: "desc" },
  });
  return c.json(albums);
});

api.get("/albums/:slug", async (c) => {
  const album = await db.album.findUnique({
    where: { slug: c.req.param("slug") },
    include: {
      series: true,
      authors: { include: { author: true } },
    },
  });
  if (!album) return c.json({ error: "Not found" }, 404);
  return c.json(album);
});

// Authors
api.get("/authors", async (c) => {
  const authors = await db.author.findMany({ orderBy: { name: "asc" } });
  return c.json(authors);
});

api.get("/authors/:slug", async (c) => {
  const author = await db.author.findUnique({
    where: { slug: c.req.param("slug") },
    include: {
      albums: { include: { album: { include: { series: true } } } },
    },
  });
  if (!author) return c.json({ error: "Not found" }, 404);
  return c.json(author);
});

// Root app
const app = new Hono();

app.route("/api", api);

if (isProd) {
  app.use("/*", serveStatic({ root: "./dist" }));
  const indexHtml = readFileSync("./dist/index.html", "utf-8");
  app.get("*", (c) => c.html(indexHtml));
}

const port = Number(process.env.PORT ?? 3001);

serve({ fetch: app.fetch, port }, () => {
  console.log(`Server running at http://localhost:${port}`);
});
