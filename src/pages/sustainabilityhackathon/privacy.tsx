import Head from "next/head";
import Link from "next/link";
import theme from "~/styles/sustainabilityhackathon.module.css";
import css from "~/styles/registration.module.css";

export default function Privacy() {
  return (
    <main className={theme.page}>
      <Head>
        <title>Privacy Policy | Sustainability Hackathon</title>
      </Head>
      <div className={css.layout}>
        <aside>
          <Link href="/sustainabilityhackathon">
            ← Sustainability Hackathon
          </Link>
          <h1>Privacy Policy</h1>
          <p>Sustainability Hackathon registration</p>
        </aside>
        <section>
          <h2>What we collect</h2>
          <p>
            When you register, we collect your name, email address, project
            details, financial estimates and agreement to the participation
            terms and this policy. You can also share your country, project
            website, sustainability goal and challenges.
          </p>
          <p>
            Use estimates for expenses and compensation. Please leave out bank
            details, payment credentials and other people’s personal
            information.
          </p>
          <h2>How we use your answers</h2>
          <p>
            Hackathon administrators use your answers to review your project,
            contact you about participation and prepare for your intake
            interview. We use your cost estimates to agree on a monthly
            sustainability target with you.
          </p>
          <p>
            The website processes your submission through Vercel and Google Apps
            Script. Google Forms stores your response. Submitting this form does
            not publish your financial details on the website.
          </p>
          <h2>Recorded interviews</h2>
          <p>
            Registration includes consent to a recorded intake interview. Before
            you share sensitive details, ask the administrators who will have
            access to the recording and how long it will be kept.
          </p>
          <h2>Questions and requests</h2>
          <p>
            To ask about access, retention, corrections or deletion, contact a
            hackathon administrator privately through{" "}
            <a href="https://discord.gg/vaet8WG6Q6">Gimbalabs Discord</a>. Keep
            your financial details out of public channels.
          </p>
        </section>
      </div>
    </main>
  );
}
