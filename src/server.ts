import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";
import { verifyTurnstileToken } from "./lib/turnstile";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

function jsonResponse(body: object, status: number): Response {
  return Response.json(body, { status });
}

function getTurnstileSecret(env: unknown): string | undefined {
  if (typeof env !== "object" || env === null || !("CLOUDFLARE_TURNSTILE_SECRET_KEY" in env)) {
    return undefined;
  }

  const secret = env.CLOUDFLARE_TURNSTILE_SECRET_KEY;
  return typeof secret === "string" && secret.length > 0 ? secret : undefined;
}

async function handleTurnstileVerification(request: Request, env: unknown): Promise<Response> {
  if (request.method !== "POST") {
    return jsonResponse({ error: "Method not allowed." }, 405);
  }

  if (request.headers.get("origin") !== new URL(request.url).origin) {
    return jsonResponse({ error: "Request origin is not allowed." }, 403);
  }

  if (!request.headers.get("content-type")?.includes("application/json")) {
    return jsonResponse({ error: "Expected a JSON request." }, 415);
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return jsonResponse({ error: "Invalid request body." }, 400);
  }

  const token =
    typeof payload === "object" && payload !== null && "token" in payload
      ? payload.token
      : undefined;
  if (typeof token !== "string" || token.length === 0 || token.length > 2048) {
    return jsonResponse({ error: "A valid Turnstile token is required." }, 400);
  }

  const secret = getTurnstileSecret(env);
  if (!secret) {
    console.error("CLOUDFLARE_TURNSTILE_SECRET_KEY is not configured.");
    return jsonResponse({ error: "Security verification is not configured." }, 503);
  }

  try {
    const remoteIp = request.headers.get("cf-connecting-ip") ?? undefined;
    const valid = await verifyTurnstileToken({
      secret,
      token,
      hostname: new URL(request.url).hostname,
      ...(remoteIp ? { remoteIp } : {}),
    });

    return valid
      ? jsonResponse({ success: true }, 200)
      : jsonResponse({ error: "Security verification failed. Please try again." }, 403);
  } catch (error) {
    console.error("Turnstile verification request failed.", error);
    return jsonResponse({ error: "Security verification is temporarily unavailable." }, 502);
  }
}

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

// Hosting compresses every response at the edge. Never compress a body (gzip, brotli,
// CompressionStream) or set content-encoding here or in a server route: the body gets encoded
// twice and renders garbled.
export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      if (new URL(request.url).pathname === "/api/verify-turnstile") {
        return await handleTurnstileVerification(request, env);
      }

      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      return await normalizeCatastrophicSsrResponse(response);
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};
