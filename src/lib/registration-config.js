// Server only. Next exposes just the availability flag to the landing page.
export function registrationConfig() {
  const endpoint = process.env.SUSTAINABILITY_REGISTRATION_BRIDGE_URL?.trim();
  const secret = process.env.SUSTAINABILITY_REGISTRATION_BRIDGE_SECRET?.trim();
  const booking = process.env.SUSTAINABILITY_BOOKING_URL?.trim();
  const privacy = process.env.SUSTAINABILITY_PRIVACY_URL?.trim();
  if (
    !endpoint ||
    !/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(
      endpoint,
    ) ||
    !secret ||
    !/^[a-f0-9]{64}$/i.test(secret) ||
    !privacy ||
    !booking
  )
    return null;
  for (const link of [privacy, booking]) {
    if (!URL.canParse(link) || new URL(link).protocol !== "https:") return null;
  }
  return { endpoint, secret, booking, privacy };
}
