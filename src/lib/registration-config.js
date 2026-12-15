// Accept a bare value or a pasted KEY=value line. Never expose either value.
/**
 * @param {string} name
 * @param {string | undefined} raw
 */
function cleanSetting(name, raw) {
  let value = raw?.trim() ?? "";
  if (value.startsWith(name + "=")) value = value.slice(name.length + 1).trim();
  return value.replace(/^(['"])(.*)\1$/, "$2").trim();
}

export function registrationStatus() {
  const url = cleanSetting(
    "SUSTAINABILITY_REGISTRATION_BRIDGE_URL",
    process.env.SUSTAINABILITY_REGISTRATION_BRIDGE_URL,
  );
  const endpoint = url.match(/^\[[^\]]+\]\(([^)]+)\)$/)?.[1] ?? url;
  const secret = cleanSetting(
    "SUSTAINABILITY_REGISTRATION_BRIDGE_SECRET",
    process.env.SUSTAINABILITY_REGISTRATION_BRIDGE_SECRET,
  );
  const validUrl =
    /^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(endpoint);
  const validSecret = /^[a-f0-9]{64}$/i.test(secret);
  if (!validUrl || !validSecret) {
    const problems = {
      url: !endpoint ? "missing" : validUrl ? "ok" : "invalid",
      secret: !secret ? "missing" : validSecret ? "ok" : "invalid",
    };
    console.error("[registration] Check production bridge settings", problems);
    return { settings: null, problems };
  }
  return { settings: { endpoint, secret }, problems: null };
}

export function registrationConfig() {
  return registrationStatus().settings;
}
