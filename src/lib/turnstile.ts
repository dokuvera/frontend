type TurnstileVerificationResponse = {
  success?: boolean;
  hostname?: string;
  action?: string;
};

export async function verifyTurnstileToken({
  secret,
  token,
  hostname,
  remoteIp,
}: {
  secret: string;
  token: string;
  hostname: string;
  remoteIp?: string;
}): Promise<boolean> {
  const body = new URLSearchParams({
    secret,
    response: token,
  });
  if (remoteIp) body.set("remoteip", remoteIp);

  const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body,
  });

  if (!response.ok) {
    throw new Error(`Turnstile verification returned HTTP ${response.status}`);
  }

  const result = (await response.json()) as TurnstileVerificationResponse;
  return result.success === true && result.action === "contact" && result.hostname === hostname;
}
