// All site content lives here. Every figure comes from the LinkedIn profile, the GitHub
// profile README, a repo README or a Devpost page; nothing is invented. Edit text here,
// not in components.

export type SpanKind = "group" | "role" | "engagement" | "project";

export interface Link {
  label: string;
  href: string;
}

/** How a span looks as a screen in the gallery. */
export type Panel =
  | { type: "metric"; big: string; caption: string; tone: "signal" | "bone" | "ink" }
  | { type: "image"; srcs: string[]; alt: string }
  | { type: "terminal"; lines: string[] };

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
  caveat?: string;
  /** A YouTube video shown in the span's detail. */
  video?: { id: string; title: string };
  panel?: Panel;
  children?: Span[];
}

export interface Eval {
  name: string;
  issuer: string;
  href?: string;
}

export interface Result {
  spanId: string;
  name: string;
  claim: string;
  /** pass: held up. mixed: partly. miss: did not, and says so. */
  verdict: "pass" | "mixed" | "miss";
  label: string;
}

const GH = "https://github.com/Reuben-Alex";
const RAW = "https://raw.githubusercontent.com/Reuben-Alex";
const DEVPOST_IMG = "https://d112y698adiu2z.cloudfront.net/photos/production/software_photos";
const yt = (id: string) => [
  `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`,
  `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
];

export const profile = {
  name: "Reuben Alex",
  role: "Associate AI/ML Engineer at 66degrees",
  location: "Bengaluru, India",
  tagline: "I build AI agents that run inside real enterprise systems.",
  /** The side-project thesis, from the GitHub profile. */
  thesis: "On the side I build agents that have to show their work.",
  proofs: [
    { text: "traces", spanId: "clintrace" },
    { text: "a working exploit", spanId: "re_entry" },
    { text: "a nurse's override", spanId: "clintrace" },
    { text: "judges who never saw the code", spanId: "tough_crowd" },
  ],
  about:
    "I work forward-deployed with enterprise clients at 66degrees, a Google Cloud AI Partner of the Year, taking agents built on Google ADK, Vertex AI and Gemini from discovery into production.",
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
      panel: { type: "metric", big: "1y 8m", caption: "Internship Trainee, Mu Sigma", tone: "ink" },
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
          panel: { type: "metric", big: "+30%", caption: "tower space utilisation, with SAM2", tone: "bone" },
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
          panel: {
            type: "metric",
            big: "6",
            caption: "client engagements, from discovery to production",
            tone: "signal",
          },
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
              panel: { type: "metric", big: "−80%", caption: "manual IT ticket closure time", tone: "ink" },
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
              panel: { type: "metric", big: "~$600K", caption: "saved, with 800+ leases tracked", tone: "bone" },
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
              panel: { type: "metric", big: "−45%", caption: "handle time, for 1000+ agents", tone: "signal" },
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
              panel: { type: "metric", big: "30+", caption: "call intents, healthcare voice bot", tone: "ink" },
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
          panel: {
            type: "image",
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
          metric: "5 of 13 targets exploited by the agent",
          stack: ["NVIDIA Nemotron", "Nebius Token Factory", "Tavily", "Anvil", "Solidity", "Python"],
          pipeline: ["find", "prove", "fix", "verify"],
          caveat:
            "The misses are published: two wins needed a hand-written fallback and six targets had no working exploit in the benchmark pass. All 13 control contracts correctly came back clean.",
          video: { id: "LTIwdPee_do", title: "Re-entry hackathon video" },
          panel: {
            type: "image",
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
          id: "keyring",
          title: "KeyRing",
          kind: "project",
          summary: "A 60-second, scoped key for every agent task",
          start: "2026-10-27",
          end: "2026-10-27",
          description:
            "Agents often hold long-lived, broadly scoped credentials, so one prompt injection has the reach of the whole credential. KeyRing mints 60-second scoped tokens from YAML-declared policies, and logs every mint, verify, revoke and denial to a tamper-evident audit log. Because one YAML line can widen hundreds of agents' access, every scope-widening merge is blocked until it is proven safe. Built solo on GitLab Duo flows.",
          metric: "60-second scoped credentials",
          stack: ["GitLab Duo flows", "CI/CD", "YAML policies"],
          pipeline: ["mint", "use", "review", "drill"],
          video: { id: "4wwa72Qe9cY", title: "KeyRing hackathon video" },
          panel: { type: "image", srcs: yt("4wwa72Qe9cY"), alt: "KeyRing demo video still" },
          links: [{ label: "Devpost", href: "https://devpost.com/software/keyring-x3h8r9" }],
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
          caveat:
            "Each spring is tested against a chance baseline. 2025 cleared it by a thin margin that depends on how cloud is handled, and spring 2026 showed nothing. The app says so.",
          panel: {
            type: "image",
            srcs: [`${RAW}/Revenant/main/docs/img/rising.jpg`],
            alt: "The graveyard at night: grave G-10 rises 16 days after its snow left",
          },
          links: [{ label: "GitHub", href: `${GH}/Revenant` }],
        },
        {
          id: "trellis",
          title: "Trellis",
          kind: "project",
          summary: "Statement of Work to a deployable Google Cloud repo",
          start: "2026-11-10",
          end: "2026-11-16",
          description:
            "An interactive CLI that reads a client Statement of Work, works out which building blocks it implies, interviews you about the gaps and flags what will not work for that client. It then generates a client repo from reusable, official assets, and merges later documents in without discarding the team's changes.",
          metric: "254 passing tests",
          stack: ["Python", "Gemini", "Terraform", "Google Cloud"],
          pipeline: ["ingest", "assess", "scaffold", "update"],
          status: "alpha · private repo",
          panel: {
            type: "terminal",
            lines: [
              'trellis> /ingest "SOW v3.pdf"',
              "R-002  search documents in SharePoint Online",
              "R-003  all data must remain in the EU",
              "",
              "trellis> /assess",
              "! blocker  m365-ingestion-needs-entra-wif",
              "",
              "trellis> /scaffold ./acme-assistant",
              "✓ branches: main, trellis/baseline",
            ],
          },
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
          metric: "1 win, 1 loss after two of five planned trials",
          stack: ["Claude Code plugin", "HyperFrames", "LLM-as-judge", "Node 22", "Zero dependencies"],
          pipeline: ["brief", "shot list", "build", "blind panel", "deliver"],
          status: "early",
          caveat:
            "Does it work? Not yet, on the evidence so far. The two blind comparisons split, the win does not count as transfer, and no judge has yet said a film reaches the bar.",
          panel: {
            type: "image",
            srcs: [`${RAW}/tough-crowd/main/docs/assets/frame-sheet.jpg`],
            alt: "Frame sheet from a 15-second product film directed by a coding agent",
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
          panel: {
            type: "image",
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

/** Outcomes as the projects themselves report them, misses included. */
export const results: Result[] = [
  {
    spanId: "clintrace",
    name: "ClinTrace",
    claim: "3rd of 245 final-round submissions, Arize track, Google Cloud Rapid Agent Hackathon",
    verdict: "pass",
    label: "placed",
  },
  {
    spanId: "adk_upgrade_check",
    name: "adk-upgrade-check",
    claim: "All 6 error-level rules reproduced on the google-adk releases either side of the change",
    verdict: "pass",
    label: "verified",
  },
  {
    spanId: "revenant",
    name: "Revenant, spring 2024",
    claim: "14 of 24 burn scars rose (58%), against a chance bar of 36.9%",
    verdict: "pass",
    label: "beat chance",
  },
  {
    spanId: "re_entry",
    name: "Re-entry",
    claim: "5 of 13 targets exploited by the agent, 13 of 13 safe controls clean",
    verdict: "mixed",
    label: "partial",
  },
  {
    spanId: "revenant",
    name: "Revenant, spring 2026",
    claim: "2 of 24 scars rose (8%), under the 16.9% bar. \"I do not cry wolf.\"",
    verdict: "miss",
    label: "quiet year",
  },
  {
    spanId: "tough_crowd",
    name: "Tough Crowd",
    claim: "1 blind comparison won and 1 lost, after two of five planned trials",
    verdict: "miss",
    label: "not yet",
  },
];

const CREDLY = "https://www.credly.com/badges";
export const evals: Eval[] = [
  { name: "Professional Machine Learning Engineer", issuer: "Google Cloud", href: `${CREDLY}/50b48f39-d11d-4cdf-a907-ebb38c4df6eb` },
  { name: "Generative AI Leader", issuer: "Google Cloud", href: `${CREDLY}/9524e71a-3eb0-45bb-94fe-4d5b0f2380b4` },
  { name: "Gemini Enterprise Forward Deployed Engineer", issuer: "Google Cloud", href: `${CREDLY}/f758dcfc-3962-4990-86f0-9a2ee2c824e4` },
  { name: "Partner Specialist: Gemini Enterprise Agent Development and Deployment", issuer: "Google Cloud Partner" },
  { name: "Build and Deploy ML Solutions on Vertex AI", issuer: "Skill badge", href: `${CREDLY}/02bf0a72-3575-4f49-b827-c6b5f0ae9dd5` },
  { name: "Orchestrate LLM Solutions with LangChain", issuer: "Skill badge", href: `${CREDLY}/cc7166d0-9670-416f-afd6-da14b866afab` },
  { name: "Prepare Data for ML APIs on Google Cloud", issuer: "Skill badge", href: `${CREDLY}/f49b0324-9120-409e-b141-feab9e06df38` },
  { name: "Text Prompt Engineering Techniques", issuer: "Skill badge", href: `${CREDLY}/f424625b-9bf5-4829-a920-0c316d03c6ad` },
];

/** What the work above is built with, grouped the way a trace groups attributes. */
export const stack: { name: string; items: string[] }[] = [
  { name: "agents", items: ["Google ADK", "Vertex AI Agent Engine", "Gemini Enterprise", "LangChain", "MCP", "Claude Code plugins", "GitLab Duo flows"] },
  { name: "genai", items: ["Gemini", "RAG", "NL-to-SQL", "OCR", "Dialogflow CX", "NVIDIA Nemotron"] },
  { name: "evals_and_tracing", items: ["Arize Phoenix", "OpenTelemetry", "LLM-as-judge", "Blind panels", "Chance baselines", "Static analysis"] },
  { name: "vision_and_data", items: ["SAM2", "BigQuery", "SQL", "NASA FIRMS", "Time-series forecasting"] },
  { name: "cloud", items: ["Vertex AI", "Cloud Run", "Terraform", "GitHub Actions", "Genesys"] },
  { name: "languages", items: ["Python", "TypeScript", "SQL", "Solidity"] },
];

/** Earlier and smaller work, kept as a plain index. */
export const archive: { name: string; note: string; year: string; href: string }[] = [
  {
    name: "TFT Stock",
    note: "Temporal Fusion Transformer forecasts and signals for NSE and BSE stocks",
    year: "2026",
    href: `${GH}/TFT-stock`,
  },
  { name: "Nvidia Stock Prediction", note: "Jupyter notebook", year: "2024", href: `${GH}/Nvidia-Stock-Prediction` },
  { name: "Bank Customer Classification", note: "Jupyter notebook", year: "2024", href: `${GH}/Bank-Customer-Classification` },
  { name: "Drug Classification", note: "Jupyter notebook", year: "2024", href: `${GH}/Drug-Classification-model` },
];
