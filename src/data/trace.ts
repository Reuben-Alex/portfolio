// All site content lives here. Every figure comes from the LinkedIn profile, the GitHub
// profile README, a repo README or a Devpost page; nothing is invented. Edit text here,
// not in components.

export type SpanKind = "group" | "role" | "engagement" | "project";

export interface Link {
  label: string;
  href: string;
}

export interface Span {
  id: string;
  title: string;
  kind: SpanKind;
  /** One-line result. Required unless kind is "group". */
  summary?: string;
  /** "YYYY-MM-DD". Roles and projects only. */
  start?: string;
  /** "YYYY-MM-DD", or null for present. */
  end?: string | null;
  description?: string;
  metric?: string;
  stack?: string[];
  links?: Link[];
  pipeline?: string[];
  status?: string;
  /** A YouTube video shown in the span's detail. */
  video?: { id: string; title: string };
  /** A screenshot of the work. Projects only: client work has nothing that can be shown. */
  image?: { srcs: string[]; alt: string };
  children?: Span[];
}

export interface Eval {
  name: string;
  issuer: string;
  href?: string;
  /** The badge image, as issued. */
  badge?: string;
}

const GH = "https://github.com/Reuben-Alex";
const RAW = "https://raw.githubusercontent.com/Reuben-Alex";
const DEVPOST_IMG = "https://d112y698adiu2z.cloudfront.net/photos/production/software_photos";

export const profile = {
  name: "Reuben Alex",
  role: "Associate AI/ML Engineer at 66degrees",
  location: "Bengaluru, India",
  tagline: "I build AI agents that run inside real enterprise systems.",
  /** Short lines the first screen types out, one after another. */
  intro: ["Hi, I'm Reuben Alex", "I build AI agents in production", "I make them show their work"],
  about: [
    "I'm an Associate AI/ML Engineer at 66degrees, a Google Cloud AI Partner of the Year. I work forward-deployed: I work directly with a client's team to find the use case, build the agent on Google ADK, Vertex AI and Gemini Enterprise, and take it into production.",
    "That has meant six client engagements so far, in IT and HR support, manufacturing, contact centres and healthcare. Most of the work is wiring agents into systems a company already runs, such as ServiceNow, SAP SuccessFactors, Genesys and BigQuery, and then measuring what changed.",
  ],
  /** The side-project thesis, from the GitHub profile. */
  thesis: "On the side I build software that has to show its work.",
  /** How each project shows its work. */
  proofs: [
    {
      spanId: "clintrace",
      name: "ClinTrace",
      text: "traces every triage step, and recalibrates from a nurse's override without retraining",
    },
    {
      spanId: "re_entry",
      name: "Re-entry",
      text: "reports a smart-contract bug only after it has exploited it, then proves the fix",
    },
    {
      spanId: "revenant",
      name: "Revenant",
      text: "tests each wildfire season against a chance baseline before it claims anything",
    },
    {
      spanId: "tough_crowd",
      name: "Tough Crowd",
      text: "puts an agent's film in front of three judges who never saw the code",
    },
    {
      spanId: "adk_upgrade_check",
      name: "adk-upgrade-check",
      text: "finds the code a Google ADK upgrade will break, without running it",
    },
  ],
  metrics: [
    { value: "80%", label: "faster IT ticket closure" },
    { value: "~$600K", label: "saved on leases" },
    { value: "−45%", label: "handle time, for 1000+ contact-centre agents" },
    { value: "3rd of 245", label: "final-round submissions, Arize track, Google Cloud Rapid Agent Hackathon" },
  ],
  email: "reubenalexa@gmail.com",
  github: GH,
  linkedin: "https://www.linkedin.com/in/reuben-alex-3968b62a2/",
  devpost: "https://devpost.com/reubenalexa",
};

export const DEFAULT_SPAN_ID = "associate_engineer";

export const career: Span = {
  id: "career",
  title: "Career",
  kind: "group",
  children: [
    {
      id: "mu_sigma_trainee",
      title: "Internship Trainee, Mu Sigma",
      kind: "role",
      summary: "Internship Trainee at Mu Sigma",
      start: "2023-01-01",
      end: "2024-09-01",
      description: "Internship Trainee at Mu Sigma.",
    },
    {
      id: "66degrees",
      title: "66degrees",
      kind: "group",
      children: [
        {
          id: "intern_sam2",
          title: "AI/ML Intern, 66degrees",
          kind: "role",
          summary: "Tower space utilisation up 30%",
          start: "2024-09-01",
          end: "2025-06-01",
          description:
            "Built a computer vision pipeline on Meta's SAM2 that segments antennas, RRUs, cabling and mounts from tower site imagery, and maps how much tower space is in use so equipment can be planned better.",
          metric: "30% better tower space utilisation",
          stack: ["SAM2", "Computer vision", "Python"],
        },
        {
          id: "associate_engineer",
          title: "Associate AI/ML Engineer, 66degrees",
          kind: "role",
          summary: "Multi-agent systems in production, across 6 client engagements",
          start: "2025-06-01",
          end: null,
          description:
            "I design and deploy multi-agent systems on Google ADK, Vertex AI and Gemini Enterprise for enterprise clients, and work directly with client teams on requirements, demos and rollout. Four of the six engagements are shown here. 66degrees is a Google Cloud AI Partner of the Year.",
          metric: "6 client engagements",
          stack: ["Google ADK", "Vertex AI", "Gemini Enterprise", "RAG", "NL-to-SQL", "OCR", "BigQuery", "Python"],
          children: [
            {
              id: "it_hr_multi_agent",
              title: "IT and HR multi-agent assistant",
              kind: "engagement",
              summary: "Manual IT ticket closure time down 80%",
              description:
                "A multi-agent system on Google ADK, integrated with ServiceNow and SAP SuccessFactors, so employees can raise IT tickets and ask HR benefits questions in one conversation.",
              metric: "80% less manual ticket closure time",
              stack: ["Google ADK", "ServiceNow", "SAP SuccessFactors"],
            },
            {
              id: "lease_agent",
              title: "Lease and pricing agent, manufacturing",
              kind: "engagement",
              summary: "800+ leases tracked, close to $600,000 saved",
              description:
                "A unified agent on Gemini Enterprise for a manufacturing client. It flags upcoming lease expirations so the client avoids premium re-leasing costs, and uses purchase order data to inform sale pricing.",
              metric: "Close to $600,000 saved",
              stack: ["Gemini Enterprise"],
            },
            {
              id: "contact_centre_dashboard",
              title: "Contact Centre Intelligence dashboard",
              kind: "engagement",
              summary: "Handle time down 45%, used by 1000+ agents",
              description:
                "A Contact Centre Intelligence dashboard embedded in Genesys that gives support agents real-time predictive insights and KPIs.",
              metric: "45% lower handle time",
              stack: ["Genesys", "Predictive insights"],
            },
            {
              id: "healthcare_voice_bot",
              title: "Healthcare voice bot, proof of value",
              kind: "engagement",
              summary: "Inbound patient calls across 30+ intents",
              description:
                "A proof-of-value voice bot on Dialogflow CX for a healthcare company. It handles inbound patient calls and answers questions about payment statements and refunds.",
              metric: "30+ call intents",
              stack: ["Dialogflow CX"],
            },
          ],
        },
      ],
    },
    {
      id: "side_projects",
      title: "Side projects",
      kind: "group",
      children: [
        {
          id: "clintrace",
          title: "ClinTrace",
          kind: "project",
          summary: "ED triage agent · 3rd of 245, Arize track",
          start: "2026-06-08",
          end: "2026-06-09",
          description:
            "An emergency department triage agent, built solo. It turns free-text nursing intake into an ESI level, red-flag alerts and a routing order, and traces every step in Arize Phoenix. Nurses approve or override each decision, and those overrides recalibrate clinically similar future cases without retraining the model. Deployed on Vertex AI Agent Engine and validated on real CDC emergency department data.",
          metric:
            "3rd of 245 final-round submissions in the Arize track of the Google Cloud Rapid Agent Hackathon",
          stack: ["Google ADK", "Vertex AI Agent Engine", "Gemini", "Arize Phoenix", "Cloud Run", "BigQuery"],
          pipeline: ["parse", "assess", "route", "feedback", "audit"],
          video: { id: "hKs4fqzKKHw", title: "ClinTrace hackathon video" },
          image: {
            srcs: [`${DEVPOST_IMG}/004/744/276/datas/original.png`],
            alt: "ClinTrace triage audit report: mission checklist and recommended actions",
          },
          links: [
            { label: "GitHub", href: `${GH}/ClinTrace` },
            { label: "Devpost", href: "https://devpost.com/software/clintrace" },
          ],
        },
        {
          id: "re_entry",
          title: "Re-entry",
          kind: "project",
          summary: "Proves smart-contract bugs by exploiting them, then verifies the fix",
          start: "2026-10-16",
          end: "2026-10-23",
          description:
            "An agent that compiles a contract into a local sandbox, writes an exploit from scratch, runs it, and feeds the real revert reason into the next attempt. It reports a bug only once the exploit has worked, then patches the contract and replays the same exploit to confirm the fix holds. Everything runs on toy contracts in an isolated local chain. Built for the Nebius x NVIDIA Global AI Hackathon.",
          metric: "5 of 13 targets exploited by the agent, 13 of 13 safe controls clean",
          stack: ["NVIDIA Nemotron", "Nebius Token Factory", "Tavily", "Anvil", "Solidity", "Python"],
          pipeline: ["find", "prove", "fix", "verify"],
          video: { id: "LTIwdPee_do", title: "Re-entry hackathon video" },
          image: {
            srcs: [`${DEVPOST_IMG}/005/719/423/datas/original.png`],
            alt: "Re-entry: find, prove, fix, verify, shown across the demo",
          },
          links: [
            { label: "GitHub", href: `${GH}/re-entry` },
            { label: "Live demo", href: "https://re-entry-258166629293.us-central1.run.app/" },
            { label: "Devpost", href: "https://devpost.com/software/re-entry-h7ba93" },
          ],
        },
        {
          id: "revenant",
          title: "Revenant",
          kind: "project",
          summary: "Early-warning map for wildfires that survive the winter",
          start: "2026-11-02",
          end: "2026-11-20",
          description:
            "A map of \"zombie\" wildfires across northeast British Columbia and northern Alberta: fires that smoulder under the snow and flare up in spring on last year's burn scar. A spring hotspot counts as a revenant if it lies within about 1 km of the scar and appears within 50 days of the snow leaving it. It is dressed as a graveyard where every burn scar is a grave and every spooky element is a data rule. The rule follows Scholten et al. (Nature, 2021).",
          metric: "14 of 24 scars rose in spring 2024, against a chance bar of 36.9%",
          stack: ["NASA FIRMS", "VIIRS", "NBAC", "React", "TypeScript", "Python", "Kiro"],
          status: "Kiroween 2026 entry",
          image: {
            srcs: [`${RAW}/Revenant/main/docs/img/rising.jpg`],
            alt: "The graveyard at night: grave G-10 rises 16 days after its snow left",
          },
          links: [{ label: "GitHub", href: `${GH}/Revenant` }],
        },
        {
          id: "tough_crowd",
          title: "Tough Crowd",
          kind: "project",
          summary: "The agent directs the film. Three blind judges decide what gets reshot",
          start: "2026-11-20",
          end: "2026-11-20",
          description:
            "A Claude Code plugin. It makes a coding agent direct a product film shot by shot on HyperFrames, then puts the film in front of three judges who have never seen the code, the conversation or each other. Any shot two of them reject goes back to be fixed, and the tool checks that the delivered file is the one the panel saw.",
          metric: "Three blind judges review every film",
          stack: ["Claude Code plugin", "HyperFrames", "LLM-as-judge", "Node 22", "Zero dependencies"],
          pipeline: ["brief", "shot list", "build", "blind panel", "deliver"],
          status: "early",
          image: {
            srcs: [`${RAW}/tough-crowd/main/docs/assets/demo.gif`],
            alt: "A 15-second product film directed by a coding agent",
          },
          links: [{ label: "GitHub", href: `${GH}/tough-crowd` }],
        },
        {
          id: "adk_upgrade_check",
          title: "adk-upgrade-check",
          kind: "project",
          summary: "Finds the code a Google ADK upgrade will break, before you upgrade",
          start: "2026-11-25",
          end: "2026-11-25",
          description:
            "google-adk ships breaking changes in minor releases, and some are not labelled as breaking. This tool reads your project, works out which ADK version you are on, and points to the exact lines the target release breaks, with the upstream change and the fix. It is static and offline: it parses code with LibCST and never runs it. With --fix it rewrites the mechanical cases.",
          metric: "6 of 6 error-level rules reproduced on real releases",
          stack: ["Python", "LibCST", "Static analysis", "SARIF", "GitHub Actions"],
          pipeline: ["detect version", "run rules", "report", "fix"],
          status: "now building · v0.2.1 on PyPI",
          image: {
            srcs: [`${RAW}/adk-upgrade-check/main/docs/social-preview.png`],
            alt: "adk-upgrade-check reporting breaking changes in a demo ADK project",
          },
          links: [
            { label: "GitHub", href: `${GH}/adk-upgrade-check` },
            { label: "PyPI", href: "https://pypi.org/project/adk-upgrade-check/" },
          ],
        },
      ],
    },
  ],
};

const CREDLY = "https://www.credly.com/badges";
const BADGE = "https://images.credly.com/size/110x110/images";
export const evals: Eval[] = [
  { name: "Professional Machine Learning Engineer", issuer: "Google Cloud", href: `${CREDLY}/50b48f39-d11d-4cdf-a907-ebb38c4df6eb`, badge: `${BADGE}/05e71e7e-92a1-4821-8530-4176b2e3c4b4/image.png` },
  { name: "Claude Certified Developer - Professional", issuer: "Anthropic", href: `${CREDLY}/fab3e426-54e7-4560-9617-dc0fabd3ef84`, badge: `${BADGE}/85a28eb6-654c-4b2a-8940-e4b2ce807ff8/blob` },
  { name: "Claude Certified Developer - Foundations", issuer: "Anthropic", href: `${CREDLY}/73f46b30-1aba-46d6-9a8a-3a9c1cf7f84d`, badge: `${BADGE}/f101c6ac-8a2d-4220-b381-70e3e6c364e3/blob` },
  { name: "Generative AI Leader", issuer: "Google Cloud", href: `${CREDLY}/9524e71a-3eb0-45bb-94fe-4d5b0f2380b4`, badge: `${BADGE}/ec23e41a-0f32-4a98-9c00-28925621b281/blob` },
  { name: "Gemini Enterprise Forward Deployed Engineer", issuer: "Google Cloud", href: `${CREDLY}/f758dcfc-3962-4990-86f0-9a2ee2c824e4`, badge: `${BADGE}/6cd4257b-08f6-4d82-9f62-150796775d9e/blob` },
  { name: "Partner Specialist: Gemini Enterprise Agent Development and Deployment", issuer: "Google Cloud Partner" },
  { name: "Build and Deploy ML Solutions on Vertex AI", issuer: "Skill badge", href: `${CREDLY}/02bf0a72-3575-4f49-b827-c6b5f0ae9dd5`, badge: `${BADGE}/f4c342c9-af98-4352-b54a-a8a166ee8f68/image.png` },
  { name: "Orchestrate LLM Solutions with LangChain", issuer: "Skill badge", href: `${CREDLY}/cc7166d0-9670-416f-afd6-da14b866afab`, badge: `${BADGE}/008980dd-0667-46df-85e1-4f8e2d2c9428/image.png` },
  { name: "Prepare Data for ML APIs on Google Cloud", issuer: "Skill badge", href: `${CREDLY}/f49b0324-9120-409e-b141-feab9e06df38`, badge: `${BADGE}/68756311-9319-4eeb-a2b7-76defc8dd8a2/image.png` },
  { name: "Text Prompt Engineering Techniques", issuer: "Skill badge", href: `${CREDLY}/f424625b-9bf5-4829-a920-0c316d03c6ad`, badge: `${BADGE}/50f95389-785b-48aa-b16b-ebab1bcce020/image.png` },
];

/** What the work above is built with, grouped the way a trace groups attributes. */
export const stack: { name: string; items: string[] }[] = [
  { name: "Agents", items: ["Google ADK", "Vertex AI Agent Engine", "Gemini Enterprise", "LangChain", "MCP", "Claude Code plugins"] },
  { name: "Generative AI", items: ["Gemini", "Claude API", "RAG", "NL-to-SQL", "OCR", "Dialogflow CX", "NVIDIA Nemotron"] },
  { name: "Evals and tracing", items: ["Arize Phoenix", "OpenTelemetry", "LLM-as-judge", "Blind panels", "Chance baselines", "Static analysis"] },
  { name: "Vision and data", items: ["SAM2", "BigQuery", "SQL", "NASA FIRMS", "VIIRS"] },
  { name: "Cloud", items: ["Vertex AI", "Cloud Run", "GitHub Actions", "Genesys"] },
  { name: "Languages", items: ["Python", "TypeScript", "SQL", "Solidity"] },
];
