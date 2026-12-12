// Program copy from the handoff; headings include the latest editorial revisions.
export type ContentBlock =
  | { type: "heading"; id?: string; level: number; text: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] };

export type HackathonSection = {
  id: string;
  title: string;
  blocks: ContentBlock[];
};

export const hackathonSections: HackathonSection[] = [
  {
    id: "home",
    title: "Sustainability Hackathon",
    blocks: [
      {
        type: "paragraph",
        text: "An initiative by Gimbalabs",
      },
      {
        type: "heading",
        level: 2,
        text: "What if your project can pay for itself?",
      },
      {
        type: "paragraph",
        text: "A six-month experiment in making your work financially sustainable.",
      },
      {
        type: "paragraph",
        text: "Bring an existing activity. Explore ways to sustain it. Experiment, adapt, and learn alongside others.",
      },
      {
        type: "paragraph",
        text: "January — June · Up to 30 active teams",
      },
      {
        type: "paragraph",
        text: "**Register to participate →**",
      },
    ],
  },
  {
    id: "overview",
    title: "Overview",
    blocks: [
      {
        type: "heading",
        level: 2,
        text: "A different kind of hackathon.",
      },
      {
        type: "paragraph",
        text: "Starting something is one challenge. Finding a way to sustain it is another.",
      },
      {
        type: "paragraph",
        text: "Many worthwhile businesses, projects, and activities rely on personal savings, irregular income, voluntary work, or temporary funding to keep going.",
      },
      {
        type: "paragraph",
        text: "What would it take for them to continue?",
      },
      {
        type: "paragraph",
        text: "The Sustainability Hackathon is a six-month initiative dedicated to exploring that question through real-world experimentation.",
      },
      {
        type: "paragraph",
        text: "Participants define their own financial sustainability goals, experiment with ways to achieve them, and document what they learn along the way.",
      },
      {
        type: "paragraph",
        text: "There is no prescribed business model, methodology, or set of tools.",
      },
      {
        type: "paragraph",
        text: "**Your activity, goals, and experiments.**",
      },
    ],
  },
  {
    id: "minimum-viable-sustainability",
    title: "Minimum Viable Sustainability",
    blocks: [
      {
        type: "heading",
        level: 2,
        text: "How much is enough?",
      },
      {
        type: "paragraph",
        text: "Sustainability means different things to different people.",
      },
      {
        type: "paragraph",
        text: "For one person, it might mean covering the cost of running a product. For another, it might mean paying for equipment, supporting a team, or earning enough to dedicate more time to their work.",
      },
      {
        type: "paragraph",
        text: "We call this Minimum Viable Sustainability.",
      },
      {
        type: "heading",
        level: 3,
        text: "Understand your costs.",
      },
      {
        type: "paragraph",
        text: "What does your activity need to continue?",
      },
      {
        type: "paragraph",
        text: "Consider your operating expenses, resources, time, and personal income requirements.",
      },
      {
        type: "heading",
        level: 3,
        text: "Find what can sustain them.",
      },
      {
        type: "paragraph",
        text: "What repeatable sources of income or financial support could meet those needs?",
      },
      {
        type: "paragraph",
        text: "Customers, subscriptions, services, sales, supporters, or something entirely different.",
      },
      {
        type: "heading",
        level: 3,
        text: "Define your goal.",
      },
      {
        type: "paragraph",
        text: "Establish a measurable financial sustainability target based on the needs of your activity, in consultation with the hackathon administrators.",
      },
      {
        type: "paragraph",
        text: "The objective is not necessarily to maximize revenue or grow as quickly as possible.",
      },
      {
        type: "paragraph",
        text: "It is to find a financially viable way to continue doing what you do.",
      },
    ],
  },
  {
    id: "who-is-it-for",
    title: "Who is it for?",
    blocks: [
      {
        type: "heading",
        level: 2,
        text: "Bring what you already do.",
      },
      {
        type: "paragraph",
        text: "You don't need to start something new.",
      },
      {
        type: "paragraph",
        text: "The hackathon is designed for people who have an existing activity and want to find a way to make it financially sustainable.",
      },
      {
        type: "list",
        items: [
          "Small businesses",
          "Independent software products",
          "Open-source projects",
          "Photography and creative practices",
          "Online stores",
          "Consulting services",
          "Educational initiatives",
          "Community projects",
          "Other income-generating activities",
        ],
      },
      {
        type: "paragraph",
        text: "You can participate individually or as a team.",
      },
      {
        type: "paragraph",
        text: "What matters is your willingness to experiment, learn, and work towards financial sustainability.",
      },
    ],
  },
  {
    id: "how-it-works",
    title: "How it works",
    blocks: [
      {
        type: "heading",
        level: 2,
        text: "Define. Experiment. Learn. Adapt.",
      },
      {
        type: "heading",
        level: 3,
        text: "01 — Define your goal",
      },
      {
        type: "paragraph",
        text: "Understand your financial needs and establish a measurable sustainability target through an intake interview.",
      },
      {
        type: "heading",
        level: 3,
        text: "02 — Experiment",
      },
      {
        type: "paragraph",
        text: "Explore ways to generate repeatable income or financial support. Test your assumptions in the real world.",
      },
      {
        type: "heading",
        level: 3,
        text: "03 — Learn together",
      },
      {
        type: "paragraph",
        text: "Meet every two weeks. Everyone must join Discord for quick conversations and [r/SustainabilityHacking] for in-depth discussions you can revisit.",
      },
      {
        type: "heading",
        level: 3,
        text: "04 — Document",
      },
      {
        type: "paragraph",
        text: "Share your experiments, accomplishments, setbacks, and lessons through monthly blog posts and social media updates.",
      },
      {
        type: "heading",
        level: 3,
        text: "05 — Adapt",
      },
      {
        type: "paragraph",
        text: "Build on what works. Reconsider what doesn't. Change direction when necessary.",
      },
      {
        type: "heading",
        level: 3,
        text: "06 — Demonstrate sustainability",
      },
      {
        type: "paragraph",
        text: "Meet your agreed financial sustainability target for two consecutive months, then submit your final summary report, evidence, and final blog post for review.",
      },
      {
        type: "paragraph",
        text: "**Progress doesn't have to follow a straight line.**",
      },
    ],
  },
  {
    id: "timeline",
    title: "Timeline",
    blocks: [
      {
        type: "heading",
        level: 2,
        text: "From January to June",
      },
      {
        type: "paragraph",
        text: "There is no single path to sustainability. Each participant follows their own journey, supported by a shared rhythm of experimentation, documentation, and learning.",
      },
      {
        type: "heading",
        level: 3,
        text: "Getting started",
      },
      {
        type: "list",
        items: [
          "Registration",
          "Intake interview",
          "Sustainability goal-setting",
          "Join Discord and r/SustainabilityHacking",
        ],
      },
      {
        type: "heading",
        level: 3,
        text: "Throughout the hackathon",
      },
      {
        type: "list",
        items: [
          "Ongoing experiments",
          "Biweekly cohort meetings",
          "Monthly blog posts",
          "Monthly social media updates (tag @gimbalabs on X)",
          "Ongoing discussions on Discord and Reddit",
          "After two consecutive months at your target, submit your final report, evidence, and final blog post for review",
        ],
      },
      {
        type: "heading",
        level: 3,
        text: "Closing the cohort",
      },
      {
        type: "list",
        items: [
          "Reflection on experiments and outcomes",
          "Collective learning and discussion",
        ],
      },
      {
        type: "paragraph",
        text: "The hackathon lasts six months. The goal is for your work to continue beyond it.",
      },
    ],
  },
  {
    id: "build-in-public",
    title: "Build in Public",
    blocks: [
      {
        type: "heading",
        level: 2,
        text: "Share the process, not just the outcome.",
      },
      {
        type: "paragraph",
        text: "Every experiment creates knowledge.",
      },
      {
        type: "paragraph",
        text: "An approach that works can inspire someone else. An approach that fails can help others avoid the same mistakes.",
      },
      {
        type: "paragraph",
        text: "Every month, all participants share a blog post and a corresponding social media update. Tag @gimbalabs when posting on X.",
      },
      {
        type: "heading",
        level: 3,
        text: "What should you share?",
      },
      {
        type: "list",
        items: [
          "What experiments did you conduct?",
          "What did you do this month?",
          "What accomplishments did you achieve?",
          "What challenges or setbacks did you encounter?",
          "What did you learn?",
          "What are you going to do next?",
        ],
      },
      {
        type: "paragraph",
        text: "Write in your own style. You can end your post with a credit like the one in the example below.",
      },
      {
        type: "paragraph",
        text: "Publish your blog post on any publicly accessible website where readers can access it without a paywall.",
      },
      {
        type: "paragraph",
        text: "Your financial details do not need to be made public. Financial information required for intake and verification is shared privately with the hackathon administrators.",
      },
    ],
  },
  {
    id: "monthly-example",
    title: "An example of building in public",
    blocks: [
      {
        type: "paragraph",
        text: "The following is a fictional example of a participant's monthly update.",
      },
      {
        type: "heading",
        level: 2,
        text: "Can occasional bookings become repeatable income?",
      },
      {
        type: "paragraph",
        text: "**Activity:** Independent photography business",
      },
      {
        type: "paragraph",
        text: "**Month:** February",
      },
      {
        type: "heading",
        level: 3,
        text: "The experiment",
      },
      {
        type: "paragraph",
        text: "Our photography business relies on occasional bookings, making it difficult to predict our income.",
      },
      {
        type: "paragraph",
        text: "This month, we wanted to find out whether local businesses would be interested in recurring photography services.",
      },
      {
        type: "heading",
        level: 3,
        text: "What we did",
      },
      {
        type: "paragraph",
        text: "We created two photography packages and approached 15 local businesses.",
      },
      {
        type: "paragraph",
        text: "Five responded, three agreed to a conversation, and two signed up for a trial.",
      },
      {
        type: "heading",
        level: 3,
        text: "Accomplishments",
      },
      {
        type: "paragraph",
        text: "We found businesses willing to try our recurring service and established our first ongoing customer relationships.",
      },
      {
        type: "heading",
        level: 3,
        text: "Challenges and setbacks",
      },
      {
        type: "paragraph",
        text: "Our packages required more editing time than expected.",
      },
      {
        type: "paragraph",
        text: "Some customers also needed photography less frequently than we had initially assumed.",
      },
      {
        type: "paragraph",
        text: "Our original pricing and delivery model were not sustainable.",
      },
      {
        type: "heading",
        level: 3,
        text: "What we learned",
      },
      {
        type: "paragraph",
        text: "Generating repeatable income is only part of the challenge.",
      },
      {
        type: "paragraph",
        text: "We also need to understand how much time and effort it takes to deliver the service.",
      },
      {
        type: "heading",
        level: 3,
        text: "What's next?",
      },
      {
        type: "paragraph",
        text: "Next month, we will simplify our packages, revisit our pricing, and explore whether quarterly services better suit some customers.",
      },
      {
        type: "paragraph",
        text: "We haven't reached our sustainability goal yet, but we have a clearer idea of what to try next.",
      },
      {
        type: "paragraph",
        text: "Submitted for the Sustainability Hackathon 2027 by Gimbalabs.",
      },
      {
        type: "heading",
        level: 2,
        text: "Corresponding post on X",
      },
      {
        type: "paragraph",
        text: "Can occasional photography bookings become repeatable income?",
      },
      {
        type: "paragraph",
        text: "This month: 15 businesses approached, 2 trials, and a pricing setback.",
      },
      {
        type: "paragraph",
        text: "Next: simpler packages and a better delivery model.",
      },
      {
        type: "paragraph",
        text: "Read our experiment: [blog link]",
      },
      {
        type: "paragraph",
        text: "@gimbalabs #SustainabilityHackathon",
      },
    ],
  },
  {
    id: "rules",
    title: "Rules of participation",
    blocks: [
      {
        type: "heading",
        level: 2,
        text: "01. Bring an existing activity.",
      },
      {
        type: "paragraph",
        text: "Participants must bring an existing business, project, service, or other activity they want to make financially sustainable.",
      },
      {
        type: "heading",
        level: 2,
        text: "02. Complete intake and join both communities.",
      },
      {
        type: "paragraph",
        text: "Every participating project must complete the intake process and establish an agreed financial sustainability target with the hackathon administrators. Every participant must join both Discord and [r/SustainabilityHacking]. See the [community FAQ] for the invite.",
      },
      {
        type: "heading",
        level: 2,
        text: "03. Choose your own approach.",
      },
      {
        type: "paragraph",
        text: "Participants are free to choose their business models, tools, platforms, and methods.",
      },
      {
        type: "heading",
        level: 2,
        text: "04. Multiple projects are welcome.",
      },
      {
        type: "paragraph",
        text: "A participant may enter up to three projects. Each project must complete its own intake process and meet the applicable program requirements.",
      },
      {
        type: "heading",
        level: 2,
        text: "05. Adapt when necessary.",
      },
      {
        type: "paragraph",
        text: "You can change pricing, adjust subscriptions, or switch from wildlife to wedding photography without a new intake interview.",
      },
      {
        type: "paragraph",
        text: "A pivot means changing your core business, such as moving from photography to selling software. A pivot requires a new intake interview. You must meet the new target for two consecutive months after that interview.",
      },
      {
        type: "heading",
        level: 2,
        text: "06. Stay connected.",
      },
      {
        type: "paragraph",
        text: "Cohort meetings take place once every two weeks.",
      },
      {
        type: "paragraph",
        text: "Participants must attend at least two meetings during the hackathon.",
      },
      {
        type: "paragraph",
        text: "All participants must join Discord for quick messages and Reddit for longer discussions, decisions, and feedback the cohort can refer back to.",
      },
      {
        type: "heading",
        level: 2,
        text: "07. Document your progress.",
      },
      {
        type: "paragraph",
        text: "Every participant must publish a monthly blog post and a corresponding social media update throughout the hackathon, even if they haven’t reached their goal. Posts on X must tag @gimbalabs.",
      },
      {
        type: "paragraph",
        text: "Blog posts must be publicly accessible without a paywall.",
      },
      {
        type: "heading",
        level: 2,
        text: "08. Demonstrate financial sustainability.",
      },
      {
        type: "paragraph",
        text: "To qualify for a reward, participants must meet their agreed financial sustainability target for two consecutive months.",
      },
      {
        type: "paragraph",
        text: "Submit your supporting evidence privately to the hackathon administrators with your final report.",
      },
      {
        type: "heading",
        level: 2,
        text: "09. Submit a final report if you reach your goal.",
      },
      {
        type: "paragraph",
        text: "Only teams that meet their agreed sustainability target for two consecutive months must submit a final summary report. Include your full set of supporting evidence and your final blog post. We’ll share the report format later in the hackathon.",
      },
      {
        type: "heading",
        level: 2,
        text: "10. Verification and approval.",
      },
      {
        type: "paragraph",
        text: "The hackathon administrators review the summary report, evidence, and final blog post against the program requirements and approve or decline the submission.",
      },
      {
        type: "paragraph",
        text: "Final approval is subject to their review.",
      },
      {
        type: "paragraph",
        text: "**Read the official program rules on GitHub →**",
      },
    ],
  },
  {
    id: "rewards",
    title: "Rewards",
    blocks: [
      {
        type: "heading",
        level: 2,
        text: "Make it sustainable.",
      },
      {
        type: "paragraph",
        text: "Participants who successfully demonstrate financial sustainability and satisfy the program requirements are eligible for a reward of:",
      },
      {
        type: "paragraph",
        text: "**2,000 ADA**",
      },
      {
        type: "heading",
        level: 3,
        text: "Qualification",
      },
      {
        type: "list",
        items: [
          "Meet your agreed sustainability target for two consecutive months.",
          "Fulfill the applicable participation and documentation requirements.",
          "Submit your final summary report, all supporting evidence, and your final blog post for verification.",
        ],
      },
      {
        type: "paragraph",
        text: "Supporting evidence may include receipts, payment records, customer acquisition information, product or service details, and an account of how the activity reached its sustainability goal.",
      },
      {
        type: "paragraph",
        text: "The hackathon administrators review the complete submission and determine whether the requirements have been satisfied.",
      },
      {
        type: "paragraph",
        text: "Financial evidence is submitted privately.",
      },
      {
        type: "paragraph",
        text: "Rewards are issued following successful verification, while funds last.",
      },
      {
        type: "paragraph",
        text: "Participation does not guarantee a reward.",
      },
    ],
  },
  {
    id: "sponsors",
    title: "Sponsors",
    blocks: [
      {
        type: "heading",
        level: 2,
        text: "Help sustainable work continue.",
      },
      {
        type: "paragraph",
        text: "Independent businesses, creators, and projects need more than opportunities to get started.",
      },
      {
        type: "paragraph",
        text: "They need opportunities to experiment, learn, adapt, and find ways to sustain themselves.",
      },
      {
        type: "paragraph",
        text: "The Sustainability Hackathon brings together people exploring these challenges across different activities and industries.",
      },
      {
        type: "paragraph",
        text: "By supporting the initiative, sponsors help create an environment for real-world experimentation, sustainable economic activity, and shared learning.",
      },
      {
        type: "paragraph",
        text: "The knowledge generated through the hackathon becomes a resource for others facing similar challenges.",
      },
      {
        type: "paragraph",
        text: "**Interested in supporting the initiative?**",
      },
      {
        type: "paragraph",
        text: "Become a sponsor →",
      },
    ],
  },
  {
    id: "faq",
    title: "Frequently Asked Questions",
    blocks: [
      {
        type: "heading",
        level: 3,
        text: "Do I need to start a new business?",
      },
      {
        type: "paragraph",
        text: "No. Bring an existing business, project, service, or activity you want to make financially sustainable.",
      },
      {
        type: "heading",
        level: 3,
        text: "Do I need technical skills?",
      },
      {
        type: "paragraph",
        text: "No. The hackathon is open to a broad range of activities and industries.",
      },
      {
        type: "heading",
        level: 3,
        text: "Can I participate individually?",
      },
      {
        type: "paragraph",
        text: "Yes. You can participate individually or as a team.",
      },
      {
        type: "heading",
        level: 3,
        text: "Can I bring more than one project?",
      },
      {
        type: "paragraph",
        text: "Yes. Participants may currently enter up to three projects. Each project must meet the applicable program requirements.",
      },
      {
        type: "heading",
        level: 3,
        text: "Does everyone have the same sustainability target?",
      },
      {
        type: "paragraph",
        text: "No. Your sustainability target is based on the needs of your activity and is agreed upon during the intake process.",
      },
      {
        type: "heading",
        level: 3,
        text: "Do I need to follow a particular business framework?",
      },
      {
        type: "paragraph",
        text: "No. You are free to choose your own methods, tools, and approaches.",
      },
      {
        type: "heading",
        level: 3,
        text: "Can I change my business direction?",
      },
      {
        type: "paragraph",
        text: "Yes. Changing subscription plans or moving from wildlife to wedding photography is fine. A pivot means changing the core business, such as leaving photography to sell software. You’ll need a new intake interview and must meet your new target for two consecutive months. Previous months don’t count toward the new target.",
      },
      {
        type: "heading",
        level: 3,
        id: "community-faq",
        text: "Where do I join the hackathon communities?",
      },
      {
        type: "paragraph",
        text: "Every participant must join both [Discord] for quick conversations and [r/SustainabilityHacking] for questions, decisions, and discussions worth revisiting.",
      },
      {
        type: "heading",
        level: 3,
        text: "How often do participants meet?",
      },
      {
        type: "paragraph",
        text: "Cohort meetings take place once every two weeks. Participants must attend at least two meetings during the hackathon.",
      },
      {
        type: "heading",
        level: 3,
        text: "Where should I publish my monthly blog posts?",
      },
      {
        type: "paragraph",
        text: "You can publish on any publicly accessible website, provided the content can be accessed without a paywall.",
      },
      {
        type: "heading",
        level: 3,
        text: "Do I need to publish my financial information?",
      },
      {
        type: "paragraph",
        text: "No. Your financial information is shared privately with the hackathon administrators as part of the intake and verification processes.",
      },
      {
        type: "paragraph",
        text: "Public documentation focuses on your experiments, experiences, progress, and lessons.",
      },
      {
        type: "heading",
        level: 3,
        text: "What happens if I don't reach my sustainability goal?",
      },
      {
        type: "paragraph",
        text: "Experimentation does not guarantee success.",
      },
      {
        type: "paragraph",
        text: "Keep publishing your monthly blog posts and social media updates. If you don’t meet your target for two consecutive months, you don’t need to submit a final report or verification evidence.",
      },
      {
        type: "heading",
        level: 3,
        text: "How do I qualify for a reward?",
      },
      {
        type: "paragraph",
        text: "Meet your agreed sustainability target for two consecutive months, fulfill the participation requirements, and submit your final summary report, supporting evidence, and final blog post for administrator review.",
      },
      {
        type: "heading",
        level: 3,
        text: "What evidence do I need to provide?",
      },
      {
        type: "paragraph",
        text: "Only teams that meet their target for two consecutive months need to submit verification evidence. Send administrators a final summary report, your final blog post, and all supporting evidence. Share financial records privately. Evidence may include receipts, transaction records, customer acquisition information, product or service details, and documentation of how you achieved your sustainability target.",
      },
      {
        type: "paragraph",
        text: "The administrators review each submission and determine whether the requirements have been met.",
      },
      {
        type: "heading",
        level: 3,
        text: "When are rewards issued?",
      },
      {
        type: "paragraph",
        text: "Rewards are issued following successful verification, while funds last.",
      },
      {
        type: "heading",
        level: 3,
        text: "Is a reward guaranteed?",
      },
      {
        type: "paragraph",
        text: "No. Rewards are subject to successful verification, fulfillment of program requirements, and the availability of funds.",
      },
      {
        type: "heading",
        level: 3,
        text: "How many teams can participate?",
      },
      {
        type: "paragraph",
        text: "The cohort supports up to 30 active teams.",
      },
      {
        type: "heading",
        level: 3,
        text: "Where can I find the official rules?",
      },
      {
        type: "paragraph",
        text: "The [official GitHub repository] serves as the source of truth for the hackathon's rules and program documentation.",
      },
    ],
  },
  {
    id: "registration",
    title: "Registration",
    blocks: [
      {
        type: "heading",
        level: 2,
        text: "What would you like to sustain?",
      },
      {
        type: "paragraph",
        text: "Bring your activity, your questions, and your willingness to experiment.",
      },
      {
        type: "heading",
        level: 3,
        text: "Step 01 — Tell us about your activity.",
      },
      {
        type: "paragraph",
        text: "Complete the registration form with your contact information, project name, description, expenses, and financial sustainability needs.",
      },
      {
        type: "heading",
        level: 3,
        text: "Step 02 — Define your goal.",
      },
      {
        type: "paragraph",
        text: "Participate in an intake interview with the hackathon administrators to establish your sustainability target.",
      },
      {
        type: "heading",
        level: 3,
        text: "Step 03 — Join the cohort.",
      },
      {
        type: "paragraph",
        text: "Once approved, every participant must join Discord and [r/SustainabilityHacking]. Find the invite in the [community FAQ].",
      },
      {
        type: "paragraph",
        text: "**Register to participate →**",
      },
      {
        type: "paragraph",
        text: "Up to 30 active teams.",
      },
    ],
  },
  {
    id: "source-of-truth",
    title: "Source of Truth",
    blocks: [
      {
        type: "heading",
        level: 2,
        text: "Program rules and documentation",
      },
      {
        type: "paragraph",
        text: "Our official GitHub repository contains the program rules, requirements, and supporting documentation.",
      },
      {
        type: "paragraph",
        text: "As the program evolves, the repository serves as the authoritative source of information.",
      },
      {
        type: "paragraph",
        text: "**Explore the GitHub repository ↗**",
      },
    ],
  },
];
