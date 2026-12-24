import { act, cleanup, render, screen, waitFor } from "@testing-library/react";
import { createElement } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Contact } from "@/components/home/Contact";
import { verifyTurnstileToken } from "@/lib/turnstile";
import server from "../server";

describe("verifyTurnstileToken", () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("renders a visible Turnstile widget for the contact form", async () => {
    const renderWidget = vi.fn((_selector: string, _options: Record<string, unknown>) => "widget");
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        observe() {}
        unobserve() {}
        disconnect() {}
      },
    );
    vi.stubGlobal("turnstile", {
      ready: (callback: () => void) => callback(),
      render: renderWidget,
      reset: vi.fn(),
      remove: vi.fn(),
    });

    render(createElement(Contact));
    await waitFor(() => expect(renderWidget).toHaveBeenCalled());

    const options = renderWidget.mock.calls[0]?.[1];
    expect(options).toMatchObject({
      sitekey: "0x4AAAAAAGyIRPoF5Aa8mC-L",
      size: "flexible",
      action: "contact",
    });
    expect(screen.getByRole("button", { name: "Continue to email" })).toBeDisabled();
    const callback = options?.["callback"] as ((token: string) => void) | undefined;
    expect(callback).toBeDefined();
    act(() => callback?.("verified-token"));
    expect(screen.getByRole("button", { name: "Continue to email" })).toBeEnabled();
  });

  it("accepts a successful contact token for the expected hostname", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValue(
        new Response(
          JSON.stringify({ success: true, action: "contact", hostname: "dokuvera.net" }),
        ),
      );
    vi.stubGlobal("fetch", fetchMock);

    await expect(
      verifyTurnstileToken({
        secret: "server-secret",
        token: "challenge-token",
        hostname: "dokuvera.net",
        remoteIp: "203.0.113.1",
      }),
    ).resolves.toBe(true);

    const [, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(new URLSearchParams(init.body as string).get("secret")).toBe("server-secret");
    expect(new URLSearchParams(init.body as string).get("response")).toBe("challenge-token");
    expect(new URLSearchParams(init.body as string).get("remoteip")).toBe("203.0.113.1");
  });

  it("rejects a token issued for a different action or hostname", async () => {
    vi.stubGlobal(
      "fetch",
      vi
        .fn()
        .mockResolvedValue(
          new Response(
            JSON.stringify({ success: true, action: "login", hostname: "evil.example" }),
          ),
        ),
    );

    await expect(
      verifyTurnstileToken({
        secret: "server-secret",
        token: "challenge-token",
        hostname: "dokuvera.net",
      }),
    ).resolves.toBe(false);
  });

  it("verifies the token through the Worker endpoint using the server secret", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValue(
        new Response(
          JSON.stringify({ success: true, action: "contact", hostname: "dokuvera.net" }),
        ),
      );
    vi.stubGlobal("fetch", fetchMock);

    const response = await server.fetch(
      new Request("https://dokuvera.net/api/verify-turnstile", {
        method: "POST",
        headers: {
          origin: "https://dokuvera.net",
          "content-type": "application/json",
          "cf-connecting-ip": "203.0.113.1",
        },
        body: JSON.stringify({ token: "challenge-token" }),
      }),
      { CLOUDFLARE_TURNSTILE_SECRET_KEY: "server-secret" },
      {},
    );

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ success: true });
    const [, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    const body = new URLSearchParams(init.body as string);
    expect(body.get("secret")).toBe("server-secret");
    expect(body.get("remoteip")).toBe("203.0.113.1");
  });

  it("rejects cross-origin verification requests", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    const response = await server.fetch(
      new Request("https://dokuvera.net/api/verify-turnstile", {
        method: "POST",
        headers: {
          origin: "https://untrusted.example",
          "content-type": "application/json",
        },
        body: JSON.stringify({ token: "challenge-token" }),
      }),
      { CLOUDFLARE_TURNSTILE_SECRET_KEY: "server-secret" },
      {},
    );

    expect(response.status).toBe(403);
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
