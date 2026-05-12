import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { cors } from "hono/cors";
import { logger } from "hono/logger";
import { db } from "./lib/db";

const app = new Hono().basePath("/api");

app.use(logger());
app.use(cors({ origin: "http://localhost:3000" }));

app.get("/health", (c) => c.json({ status: "ok" }));

// Series
app.get("/series", async (c) => {
  const series = await db.series.findMany({
    include: { publisher: true, genres: { include: { genre: true } } },
    orderBy: { createdAt: "desc" },
  });
  return c.json(series);
});

app.get("/series/:slug", async (c) => {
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
app.get("/albums", async (c) => {
  const albums = await db.album.findMany({
    include: {
      series: true,
      authors: { include: { author: true } },
    },
    orderBy: { publishedAt: "desc" },
  });
  return c.json(albums);
});

app.get("/albums/:slug", async (c) => {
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
app.get("/authors", async (c) => {
  const authors = await db.author.findMany({ orderBy: { name: "asc" } });
  return c.json(authors);
});

app.get("/authors/:slug", async (c) => {
  const author = await db.author.findUnique({
    where: { slug: c.req.param("slug") },
    include: {
      albums: { include: { album: { include: { series: true } } } },
    },
  });
  if (!author) return c.json({ error: "Not found" }, 404);
  return c.json(author);
});

const port = Number(process.env.PORT ?? 3001);

serve({ fetch: app.fetch, port }, () => {
  console.log(`API running at http://localhost:${port}`);
});
