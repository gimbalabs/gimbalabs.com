/**
 * Run `build` or `dev` with `SKIP_ENV_VALIDATION` to skip env validation. This is especially useful
 * for Docker builds.
 */
import "./src/env.js";
import { registrationConfig } from "./src/lib/registration-config.js";

/** @type {import("next").NextConfig} */
const config = {
  reactStrictMode: true,
  env: { REGISTRATION_OPEN: String(Boolean(registrationConfig())) },

  /**
   * If you are using `appDir` then you must comment the below `i18n` config out.
   *
   * @see https://github.com/vercel/next.js/issues/41980
   */
  i18n: {
    locales: ["en"],
    defaultLocale: "en",
  },
};

export default config;
