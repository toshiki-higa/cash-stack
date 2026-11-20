import { describe, expect, it } from "vitest";

import { env } from "./env.ts";
import { createApp } from "./index.ts";

const app = createApp(() => new Response("Start"));

const request = async (path: string) =>
  await app.fetch(new Request(new URL(path, "https://worker.test")), env);

describe("HTTP application in Workers", () => {
  it("serves the API from the Worker", async () => {
    const response = await request("/api/health");

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toStrictEqual({ ok: true });
  });

  it("reports a Worker binding without exposing its value", async () => {
    const response = await request("/api/environment");

    await expect(response.json()).resolves.toStrictEqual({
      helloConfigured: true,
    });
  });

  it("rejects an invalid API parameter", async () => {
    const response = await request("/api/test/12");

    expect(response.status).toBe(400);
  });

  it("keeps unknown API routes out of Start", async () => {
    const response = await request("/api/unknown");

    expect(response.status).toBe(404);
    await expect(response.json()).resolves.toStrictEqual({
      message: "Not Found",
    });
  });

  it("delegates page requests to Start", async () => {
    const response = await request("/");

    await expect(response.text()).resolves.toBe("Start");
  });
});
