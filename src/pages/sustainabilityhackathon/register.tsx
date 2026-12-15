import Head from "next/head";
import Link from "next/link";
import { useRef, useState } from "react";
import { registration, stages } from "~/lib/registration";
import { registrationStatus } from "~/lib/registration-config";
import theme from "~/styles/sustainabilityhackathon.module.css";
import css from "~/styles/registration.module.css";

export function getServerSideProps() {
  const { settings, problems } = registrationStatus();
  return { props: { canSubmit: Boolean(settings), problems } };
}

type Key = keyof typeof registration.shape;
const steps: { title: string; keys: Key[] }[] = [
  { title: "About you", keys: ["name", "email", "country"] },
  {
    title: "Your project",
    keys: ["project", "description", "website", "stage"],
  },
  {
    title: "Your sustainability goal",
    keys: ["revenue", "expenses", "human", "goal", "challenges"],
  },
  { title: "Participation agreements", keys: ["agreement"] },
];
const labels: Record<Key, string> = {
  name: "Full name",
  email: "Primary email address",
  country: "Country of residence",
  project: "Business, product or project name",
  description: "Describe your project in a few sentences.",
  website: "Project website or live product URL",
  stage: "What stage is your project at?",
  revenue: "Current monthly revenue",
  expenses: "Monthly operating costs",
  human: "Monthly human costs",
  goal: "Monthly sustainability goal",
  challenges: "What is preventing you from reaching this goal?",
  agreement: "I have read and agree to the",
};
const hints: Partial<Record<Key, string>> = {
  stage: "A working prototype or product is required for reward eligibility.",
  revenue: "Use USD throughout. Enter 0 if you have no revenue.",
  expenses:
    "List each expense and monthly amount on its own line. Divide annual costs by 12 and include only your share of shared costs.",
  human:
    "How much would you and your team need to earn each month to continue this work? Include yourself.",
  goal: "Add operating costs and human costs. We’ll review your estimate during the interview.",
};
// Add the public scheduling link here when intake slots are available.
const bookingUrl = "";

export default function Register({ canSubmit }: { canSubmit: boolean }) {
  const [step, setStep] = useState(0);
  const [values, setValues] = useState<Record<string, string | boolean>>({});
  const [errors, setErrors] = useState<Partial<Record<Key, string>>>({});
  const [busy, setBusy] = useState(false);
  const [failure, setFailure] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const current = steps[step]!;
  function move(index: number) {
    setErrors({});
    setFailure(false);
    setStep(index);
    requestAnimationFrame(() => title.current?.focus());
  }
  async function advance() {
    if (busy) return;
    const data = Object.fromEntries(
      Object.keys(labels).map((key) => [key, values[key] ?? ""]),
    );
    const parsed = registration.safeParse(data);
    if (!parsed.success) {
      const messages: Partial<Record<Key, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as Key;
        if (current.keys.includes(key)) messages[key] ??= issue.message;
      }
      const first = current.keys.find((key) => messages[key]);
      if (first) {
        setErrors(messages);
        document.getElementById(first)?.focus();
        return;
      }
    }
    if (step < steps.length - 1) {
      move(step + 1);
      return;
    }
    if (!parsed.success) return;
    if (!canSubmit) {
      setSubmitted(true);
      setValues({});
      move(0);
      return;
    }
    setBusy(true);
    setFailure(false);
    try {
      const response = await fetch("/api/sustainability-registration", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const result: unknown = await response.json();
      if (
        !response.ok ||
        !result ||
        typeof result !== "object" ||
        !("ok" in result) ||
        result.ok !== true
      )
        throw new Error();
      setSubmitted(true);
      setValues({});
      move(0);
    } catch {
      setFailure(true);
    } finally {
      setBusy(false);
    }
  }
  return (
    <main className={theme.page}>
      <Head>
        <title>Register | Sustainability Hackathon</title>
        <meta name="robots" content="noindex" />
      </Head>
      <div className={css.layout}>
        <aside>
          <Link href="/sustainabilityhackathon">
            ← Sustainability Hackathon
          </Link>
          <h1>Registration</h1>
          <p>
            Tell us about your project and monthly costs. We’ll review your
            sustainability goal together during the intake interview.
          </p>
        </aside>
        <section>
          {!canSubmit && (
            <p role="status">
              <strong>Test mode.</strong> Use sample answers only. Registration
              is temporarily unavailable. Nothing will be sent or saved.
            </p>
          )}
          {!submitted && (
            <>
              <p>Step {step + 1} of 4</p>
              <div className={css.track}>
                <div style={{ width: (step + 1) * 25 + "%" }} />
              </div>
            </>
          )}
          <h2 tabIndex={-1} ref={title}>
            {submitted
              ? canSubmit
                ? "Registration received"
                : "Test complete"
              : current.title}
          </h2>
          {submitted && !canSubmit ? (
            <>
              <p>
                Your answers passed validation. No registration was submitted.
              </p>
              <button
                type="button"
                className={theme.button}
                onClick={() => setSubmitted(false)}
              >
                Start again
              </button>
            </>
          ) : submitted ? (
            <>
              <p>
                Thank you for registering for the Sustainability Hackathon.{" "}
                {bookingUrl
                  ? "Choose a time for your intake interview."
                  : "Interview scheduling is coming soon."}
              </p>
              {bookingUrl ? (
                <a className={theme.button} href={bookingUrl}>
                  Schedule your intake interview →
                </a>
              ) : (
                <button type="button" className={theme.button} disabled>
                  Schedule your intake interview
                </button>
              )}
            </>
          ) : (
            <form
              noValidate
              onSubmit={(event) => {
                event.preventDefault();
                void advance();
              }}
            >
              {step === 3 ? (
                <ul>
                  <li>
                    I understand that I am required to publish a monthly
                    progress post.
                  </li>
                  <li>
                    I agree to participate in a recorded intake interview.
                  </li>
                  <li>
                    I understand that participation does not guarantee a
                    financial reward.
                  </li>
                </ul>
              ) : (
                <p>Required fields are marked with *.</p>
              )}
              {current.keys.map((key) => {
                const required = ![
                  "country",
                  "website",
                  "goal",
                  "challenges",
                ].includes(key);
                const props = {
                  id: key,
                  name: key,
                  required,
                  disabled: busy,
                  "aria-invalid": !!errors[key],
                  "aria-describedby": key + "-info",
                };
                const update = (value: string | boolean) => {
                  setValues({ ...values, [key]: value });
                  setErrors({ ...errors, [key]: undefined });
                };
                const value = String(values[key] ?? "");
                return (
                  <div key={key}>
                    <label htmlFor={key}>
                      {key === "agreement" && (
                        <input
                          {...props}
                          type="checkbox"
                          checked={values[key] === true}
                          onChange={(e) => update(e.target.checked)}
                        />
                      )}{" "}
                      {labels[key]}
                      {key === "agreement" && (
                        <>
                          {" "}
                          <a
                            href="/sustainabilityhackathon#rules"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Participation Agreement
                          </a>{" "}
                          and{" "}
                          <a
                            href="/sustainabilityhackathon/privacy"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Privacy Policy
                          </a>
                          .
                        </>
                      )}
                      {required ? " *" : ""}
                    </label>
                    <div id={key + "-info"}>
                      {hints[key] && <small>{hints[key]}</small>}
                      {errors[key] && (
                        <strong role="alert">{errors[key]}</strong>
                      )}
                    </div>
                    {key === "agreement" ? null : key === "stage" ? (
                      <select
                        {...props}
                        value={value}
                        onChange={(e) => update(e.target.value)}
                      >
                        <option value="">Choose a stage</option>
                        {stages.map((stage) => (
                          <option key={stage}>{stage}</option>
                        ))}
                      </select>
                    ) : [
                        "description",
                        "expenses",
                        "human",
                        "challenges",
                      ].includes(key) ? (
                      <textarea
                        {...props}
                        rows={key === "expenses" ? 5 : 3}
                        placeholder={
                          key === "expenses"
                            ? "Hosting — $30\nDomain — $2\nSoftware — $50"
                            : undefined
                        }
                        value={value}
                        onChange={(e) => update(e.target.value)}
                      />
                    ) : (
                      <input
                        {...props}
                        type={
                          key === "email"
                            ? "email"
                            : key === "website"
                              ? "url"
                              : "text"
                        }
                        inputMode={
                          ["revenue", "goal"].includes(key)
                            ? "decimal"
                            : undefined
                        }
                        value={value}
                        onChange={(e) => update(e.target.value)}
                      />
                    )}
                  </div>
                );
              })}
              {failure && (
                <strong role="alert">
                  We couldn’t confirm your registration. Your answers are still
                  here. Please try again later.
                </strong>
              )}
              <footer>
                {step > 0 && (
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => move(step - 1)}
                  >
                    Back
                  </button>
                )}
                <button className={theme.button} type="submit" disabled={busy}>
                  {busy
                    ? "Submitting…"
                    : step === 3
                      ? canSubmit
                        ? "Submit registration"
                        : "Finish test"
                      : "Continue →"}
                </button>
              </footer>
            </form>
          )}
        </section>
      </div>
    </main>
  );
}
