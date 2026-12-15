// Server only. Next exposes just the availability flag to the landing page.
export function registrationConfig() {
  const endpoint = process.env.SUSTAINABILITY_REGISTRATION_BRIDGE_URL?.trim();
  const secret = process.env.SUSTAINABILITY_REGISTRATION_BRIDGE_SECRET?.trim();
  if (
    !endpoint ||
    !/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(
      endpoint,
    ) ||
    !secret ||
    !/^[a-f0-9]{64}$/i.test(secret)
  )
    return null;
  return { endpoint, secret };
}
