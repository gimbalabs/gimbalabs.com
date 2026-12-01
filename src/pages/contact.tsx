import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, MessageSquare } from "lucide-react";
import { SiteLayout } from "~/components/site/SiteLayout";
import { PageHero } from "~/components/site/PageHero";
import { COMMUNITY_LINKS } from "~/data/site-content";

interface FormErrors {
  name?: string;
  email?: string;
  topic?: string;
  message?: string;
}

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("PPBL Developer Sponsorship");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [prepared, setPrepared] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) nextErrors.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (message.trim().length < 15) {
      nextErrors.message =
        "Please include at least 15 characters describing how you want to collaborate.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setPrepared(true);
    }
  };

  return (
    <SiteLayout
      title="Contact Us — Gimbalabs"
      description="Connect with Gimbalabs stewards regarding Plutus PBL, sponsoring developers, Dandelion infrastructure, or consulting."
      activeSection="contact"
    >
      <PageHero
        sideImage="/images/site/open-spaces-call.jpg"
        sideImagePosition="object-[70%_center]"
        title="Contact Us"
        subtitle="Connect with Gimbalabs stewards, educators, and infrastructure maintainers."
        description="Whether you are sponsoring PPBL developers, deploying Dandelion Lite, or proposing a collaborative experiment, start here."
        badgeText="Let's Talk"
        theme="teal"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <section className="bg-transparent py-14 sm:py-20">
        <div className="mx-auto grid max-w-[1320px] gap-8 px-6 sm:gap-10 sm:px-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
          <div className="min-w-0 border border-[#001E64]/14 bg-white/92 p-6 sm:p-10">
            <h2 className="font-display text-2xl font-medium text-[#001E64] sm:text-3xl">
              Send an Inquiry
            </h2>
            <p className="mt-2 text-sm leading-6 text-[#3E4C63]">
              Draft your inquiry below and connect directly with our community channels or
              Sustainability Hackathon intake.
            </p>

            {prepared ? (
              <div
                role="status"
                className="mt-8 border border-[#008578]/40 bg-[#EFECE3]/65 p-6"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#008578]"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-lg font-medium text-[#001E64]">
                      Inquiry Ready for Discord Handoff
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[#3E4C63]">
                      Thanks, <strong>{name}</strong>. Your message regarding{" "}
                      <strong>{topic}</strong> has been validated locally. Please share your
                      note directly in our Discord community or attend Wednesday Open Spaces.
                    </p>
                    <div className="mt-5 flex flex-wrap gap-3">
                      <a
                        href={COMMUNITY_LINKS.discord}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="gl-btn-step inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[#001E64] px-5 text-xs font-medium text-white"
                      >
                        <span>Open Gimbalabs Discord</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                      <button
                        type="button"
                        onClick={() => setPrepared(false)}
                        className="inline-flex min-h-[40px] items-center rounded-full border border-[#001E64]/20 bg-white px-4 text-xs font-medium text-[#001E64]"
                      >
                        Edit Message
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-6">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-[#0F172A]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name or handle"
                    className="mt-1.5 min-h-[42px] w-full border-b border-[#001E64]/20 bg-transparent text-sm text-[#001E64] focus:border-[#001E64] focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-red-600">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-[#0F172A]"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@organization.org"
                    className="mt-1.5 min-h-[42px] w-full border-b border-[#001E64]/20 bg-transparent text-sm text-[#001E64] focus:border-[#001E64] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-red-600">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-topic"
                    className="block text-xs font-medium text-[#0F172A]"
                  >
                    Topic
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="mt-1.5 min-h-[42px] w-full border-b border-[#001E64]/20 bg-white text-sm text-[#001E64] focus:border-[#001E64] focus:outline-none"
                  >
                    <option>PPBL Developer Sponsorship</option>
                    <option>Hire or Collaborate with PPBL Builders</option>
                    <option>Dandelion Node Operator &amp; API Support</option>
                    <option>Consulting &amp; Custom PBL Curriculum</option>
                    <option>Brand Kit &amp; Season 7 Commons</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[#0F172A]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your project, timeline, or question..."
                    className="mt-1.5 w-full border-b border-[#001E64]/20 bg-transparent py-2 text-sm text-[#001E64] focus:border-[#001E64] focus:outline-none"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-red-600">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="gl-btn-step inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#001E64] px-6 text-xs font-medium text-white hover:bg-[#032A79]"
                >
                  Prepare Inquiry
                </button>
              </form>
            )}
          </div>

          <aside className="min-w-0 space-y-6">
            <div className="bg-[#070E2B] p-6 text-white sm:p-8">
              <div className="flex items-center gap-3">
                <MessageSquare className="h-5 w-5 text-[#00DCC8]" aria-hidden="true" />
                <h2 className="font-display text-xl font-medium">Direct Community Channels</h2>
              </div>
              <p className="mt-3 text-sm leading-6 text-[#B8C7E6]">
                Most Gimbalabs conversations happen openly in Discord and our five weekly
                live sessions.
              </p>

              <ul className="mt-6 divide-y divide-[#69C6C7]/20 border-y border-[#69C6C7]/20 text-sm">
                <li>
                  <a
                    href={COMMUNITY_LINKS.discord}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between py-3.5 text-white hover:text-[#00DCC8]"
                  >
                    <span>Gimbalabs Discord</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={COMMUNITY_LINKS.x}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between py-3.5 text-white hover:text-[#00DCC8]"
                  >
                    <span>X / @gimbalabs</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={COMMUNITY_LINKS.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between py-3.5 text-white hover:text-[#00DCC8]"
                  >
                    <span>GitHub Organization</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>

            <div className="border border-[#001E64]/14 bg-white/92 p-8">
              <h3 className="font-display text-lg font-medium text-[#001E64]">
                Sustainability Hackathon Interest
              </h3>
              <p className="mt-2 text-sm leading-6 text-[#3E4C63]">
                Looking to register interest for the Season 7 Enough Sustainability
                Hackathon?
              </p>
              <Link
                href="/sustainability-hackathon-interest"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#001E64] underline-offset-4 hover:underline"
              >
                <span>Open Hackathon Interest Form</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </SiteLayout>
  );
}
