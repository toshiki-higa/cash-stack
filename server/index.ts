import { Hono } from "hono";
import { TrieRouter } from "hono/router/trie-router";

import { api } from "./api/index.ts";
import type { Bindings } from "./env.ts";

type StartFetch = (request: Request) => Response | Promise<Response>;

interface Env {
  Bindings: Bindings;
}

export const createApp = (startFetch: StartFetch) =>
  // Avoid the unfixed RegExpRouter middleware issue in Hono 5.0.0-rc.1.
  new Hono<Env>({ router: new TrieRouter() })
    .route("/api", api)
    .all("/api/*", (c) => c.json({ message: "Not Found" }, 404))
    .all("*", async (c) => await startFetch(c.req.raw));
