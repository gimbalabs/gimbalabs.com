// Populate these when the program destinations are confirmed.
// Keep null values until then; the page renders an honest unavailable state.
export const sustainabilityHackathonLinks: {
  registration: string | null;
  sponsorship: string | null;
  repository: string;
} = {
  registration:
    process.env.REGISTRATION_OPEN === "true"
      ? "/sustainabilityhackathon/register"
      : null,
  sponsorship: null,
  repository: "https://github.com/gimbalabs/sustainability-hackathon",
};
