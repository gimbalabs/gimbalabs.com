import type { NextApiRequest, NextApiResponse } from "next";
import { registrationConfig } from "~/lib/registration-config";
import { registration } from "~/lib/registration";

export const config = {
  api: { bodyParser: { sizeLimit: "128kb" } },
  maxDuration: 30,
};
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false });
  }
  const origin = req.headers.origin;
  if (
    !origin ||
    !URL.canParse(origin) ||
    new URL(origin).host !== req.headers.host ||
    req.headers["sec-fetch-site"] === "cross-site"
  )
    return res.status(403).json({ ok: false });
  if (req.headers["content-type"]?.split(";")[0]?.trim() !== "application/json")
    return res.status(415).json({ ok: false });
  const settings = registrationConfig();
  if (!settings) return res.status(503).json({ ok: false });
  const parsed = registration.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ ok: false });
  try {
    const response = await fetch(settings.endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secret: settings.secret, ...parsed.data }),
      signal: AbortSignal.timeout(20000),
    });
    const result: unknown = await response.json();
    if (
      response.ok &&
      result &&
      typeof result === "object" &&
      "ok" in result &&
      result.ok === true
    )
      return res.status(200).json({ ok: true, booking: settings.booking });
  } catch {
    // Never log participant details or bridge credentials.
  }
  return res.status(502).json({ ok: false });
}
