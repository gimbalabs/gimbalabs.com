// Server only. Only the availability flag is sent to the registration page.
export function registrationConfig() {
  const endpoint = process.env.SUSTAINABILITY_REGISTRATION_BRIDGE_URL?.trim();
  const secret = process.env.SUSTAINABILITY_REGISTRATION_BRIDGE_SECRET?.trim();
  const validUrl =
    endpoint &&
    /^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(endpoint);
  const validSecret = secret && /^[a-f0-9]{64}$/i.test(secret);
  if (!validUrl || !validSecret) {
    console.error("[registration] Check production bridge settings", {
      url: !endpoint ? "missing" : validUrl ? "ok" : "invalid",
      secret: !secret ? "missing" : validSecret ? "ok" : "invalid",
    });
    return null;
  }
  return { endpoint, secret };
}
