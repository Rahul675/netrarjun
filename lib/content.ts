/**
 * Single source of truth for all site copy.
 *
 * Everything user-facing lives here as typed data so the site can migrate to a
 * CMS (Sanity) later without touching components — each export below maps
 * cleanly to a future document type. No copy should be hard-coded in JSX.
 */

/* ------------------------------------------------------------------ *
 * Shared types
 * ------------------------------------------------------------------ */

export type NavLink = { label: string; href: string };

export type Metric = {
  /** Numeric portion that animates (count-up). */
  value: number;
  /** Rendered before the number, e.g. a leading symbol. Usually empty. */
  prefix?: string;
  /** Rendered after the number, e.g. "+". */
  suffix?: string;
  label: string;
  detail: string;
};

/** A named relationship (client or partner), with an optional logo. */
export type Org = {
  name: string;
  /** Path in /public/clients. Falls back to the text name if absent/broken. */
  logo?: string;
  url?: string;
};

export type ProductStatus = "in-development";

export type Product = {
  /** Stable slug — also the future route at /products/[slug]. */
  slug: string;
  name: string;
  /** Small-caps status line, e.g. "Construction ERP · For small & growing firms". */
  kind: string;
  status: ProductStatus;
  statusLabel: string;
  /** One-line emphasized hook. */
  hook: string;
  /** Fuller description. */
  summary: string;
  /** Roadmap markers shown as an honest, visible sequence. */
  roadmap: string[];
};

/* ------------------------------------------------------------------ *
 * Brand + navigation
 * ------------------------------------------------------------------ */

export const brand = {
  name: "Netrarjun",
  full: "Netrarjun Infotech",
  /** The etymology that drives the entire site. */
  etymology: {
    netra: "Netra — vision.",
    arjun:
      "Arjun — the archer who sees only the eye of the bird, and nothing else.",
    together: "Focused vision.",
  },
  tagline: "Focused vision. The right technology. Better output.",
};

export const nav: NavLink[] = [
  { label: "Infor LN", href: "#infor-ln" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Products", href: "#products" },
  { label: "Proof", href: "#proof" },
  { label: "Company", href: "#company" },
];

export const primaryCta = { label: "Book a discovery call", href: "#contact" };

/* ------------------------------------------------------------------ *
 * 1 — Hero
 * ------------------------------------------------------------------ */

export const hero = {
  eyebrow: "Netrarjun Infotech",
  /**
   * Two balanced statements built from the Netra (vision) + Arjun (focus)
   * idea. The second line renders as the navy accent — the resolved target.
   */
  headline: ["Focused Vision.", "Precise Execution."],
  subhead:
    "In business, distractions cost time and capital. Netrarjun brings absolute, unwavering focus to your operations — we cut through the noise to see exactly what your business needs, then modernize it with precise technology so you scale faster and produce more.",
  /** Punchy closer that sits between the subhead and the call to action. */
  punchline: "Surgical modernization. No bloat, no guesswork.",
  cta: primaryCta,
  scrollHint: "Where the focus begins",
};

/* ------------------------------------------------------------------ *
 * 2 — Infor LN: the pinnacle
 * ------------------------------------------------------------------ */

export const inforLn = {
  index: "01",
  eyebrow: "Enterprise ERP",
  title: "Infor LN, implemented end to end. Built for complexity.",
  lede: "Our flagship work: full Infor LN ERP deployment for asset-heavy, high-stakes operations. From discovery and process design through data migration, integration, and go-live — we own the entire lifecycle and hand over a stable production system you can scale on.",
  industries: [
    {
      name: "Construction",
      note: "Project-driven costing, procurement, and subcontract control across long-running sites.",
    },
    {
      name: "Real Estate",
      note: "Development, leasing, and facilities operations unified on a single financial backbone.",
    },
    {
      name: "Manufacturing",
      note: "Make-to-order and mixed-mode production planning, shop floor, and quality — engineered for throughput.",
    },
    {
      name: "Heavy Engineering",
      note: "Engineer-to-order projects, long lead times, and multi-level bills of material, handled end to end.",
    },
  ],
  /**
   * The implementation lifecycle, in order. Rendered as a phased 01–05
   * timeline (not a bulleted list) so the layout enacts the sequence.
   * Keep these as terse stage labels — do not pad into sentences.
   */
  lifecycle: [
    "Process design & fit-gap analysis",
    "Configuration & extension",
    "Data migration & reconciliation",
    "Integration with existing systems",
    "Cutover, go-live & hypercare",
  ],
  /** Deeper services page — see `inforLnPage` below. */
  servicesHref: "/services/infor-ln",
  servicesLink: "Inside an Infor LN engagement",
};

/* ------------------------------------------------------------------ *
 * 2a — Infor LN engagement page (/services/infor-ln)
 *
 * The deeper, expanded version of the homepage lifecycle. Credibility here
 * comes entirely from demonstrated command of the work: no client logos, no
 * named end customers, no invented metrics or timelines.
 * ------------------------------------------------------------------ */

export type PhaseDetail = {
  number: string;
  title: string;
  /** What we do — plain body. */
  whatWeDo: string;
  /** The risk — the honest, knowing part, given a distinct treatment. */
  risk: string;
  /** How we de-risk it — plain body. */
  deRisk: string;
};

export const inforLnPage = {
  eyebrow: "Enterprise ERP · Infor LN",
  headline: "How we run an Infor LN implementation.",
  standfirst:
    "A full Infor LN deployment is won or lost in the details between discovery and a stable production system. Most implementations don't fail loudly — they drift: scope creep, dirty data, a finance team that quietly distrusts the numbers on go-live day. Here is how we own the path end to end, and where we've learned the real risks live.",
  phases: [
    {
      number: "01",
      title: "Process design & fit-gap analysis",
      whatWeDo:
        "We start by mapping how the business actually runs — not how the org chart says it runs — and measure that against standard Infor LN capability. Every gap becomes a deliberate decision: change the process, configure, or extend.",
      risk: "Teams over-customize early to preserve old habits, and every customization becomes a cost that compounds at every future upgrade.",
      deRisk:
        "We default to standard Infor LN and justify every deviation in writing. Customization is a decision with a reason, never a reflex.",
    },
    {
      number: "02",
      title: "Configuration & extension",
      whatWeDo:
        "We configure Infor LN to the agreed process design, and build extensions only where the business genuinely needs something the standard product doesn't do.",
      risk: "Configuration done in isolation from the people who'll use it produces a system that's technically correct and operationally rejected.",
      deRisk:
        "We configure against real business scenarios and validate with the people who run those processes daily, before anything is locked.",
    },
    {
      number: "03",
      title: "Data migration & reconciliation",
      whatWeDo:
        "We move legacy master and transactional data into Infor LN in staged cycles, with reconciliation and sign-off at each pass.",
      risk: "This is the phase that silently sinks go-lives. Legacy data is always dirtier than anyone admits; a migration that passes in test can still hand finance numbers they won't trust on day one.",
      deRisk:
        "The business validates its own data through repeated migration cycles and signs off before cutover — never after. Trust in the numbers is earned before go-live, not hoped for after.",
    },
    {
      number: "04",
      title: "Integration with existing systems",
      whatWeDo:
        "We connect Infor LN to the surrounding systems the business can't or won't replace — finance, CRM, shop-floor, third-party tools — so data moves cleanly across the estate.",
      risk: "Integrations treated as an afterthought become the fragile seams that break in production and erode confidence in the whole system.",
      deRisk:
        "Integrations are designed alongside the core, tested against real volumes, and built to fail safely and visibly rather than silently.",
    },
    {
      number: "05",
      title: "Cutover, go-live & hypercare",
      whatWeDo:
        "We plan and execute the switch to production, then stay through hypercare — the critical weeks where the business stabilizes on the new system.",
      risk: "Teams that disappear at go-live leave the client alone at the exact moment the system meets reality and the questions start.",
      deRisk:
        "A controlled, rehearsed cutover and a defined hypercare period with us present and accountable. We hand over a steady production system, not a login.",
    },
  ] as PhaseDetail[],
  endToEnd: {
    label: "What end to end means",
    statement:
      "Some firms hand over a configuration and walk away. We hold a single line of accountability from discovery through to a production system the business runs on with confidence. End to end is not a list of phases — it's who owns the outcome when something goes wrong. We do.",
  },
  rightSized: {
    label: "Right-sized, honestly",
    statement:
      "Full Infor LN is the right answer for organizations with the scale and complexity to carry it. It is not the right answer for everyone. Where it isn't, we say so — and point to custom development or our products instead. We'd rather scope you correctly than sell you more than you need.",
  },
  cta: {
    primary: { label: "Book a discovery call", href: "/#contact" },
    secondary: { label: "Back to overview", href: "/" },
  },
};

/* ------------------------------------------------------------------ *
 * 3 — The cascade: same expertise, right-sized
 * ------------------------------------------------------------------ */

export const cascade = {
  index: "02",
  eyebrow: "Right-sized fit",
  title: "The same expertise, right-sized for you.",
  lede: "Not every business needs — or should pay for — a full enterprise ERP. The discipline behind an Infor LN program is the same discipline we bring to a focused, modern build scoped to exactly what you run.",
};

export const customDev = {
  title: "Custom Product Development",
  summary:
    "When enterprise ERP is more than the business needs, we build the system it does need — cloud-ready, on a modern stack, shaped to your processes rather than a vendor's template.",
  points: [
    {
      title: "Built to your process",
      note: "Software that fits how the business already works — not a workflow you have to adopt.",
    },
    {
      title: "A modern stack, chosen to last",
      note: "Current, well-supported technology selected for longevity, not novelty.",
    },
    {
      title: "Scoped to outcome",
      note: "We build the part that moves a number and stop where the value does.",
    },
  ],
};

export const products: Product[] = [
  {
    slug: "netram",
    name: "Netram",
    kind: "Construction ERP · For small & growing firms",
    status: "in-development",
    statusLabel: "In active development",
    hook: "Construction ERP for firms not ready for a big-system rollout.",
    summary:
      "A cloud-native ERP built for construction — project management, purchase, warehousing, service, CRM, sales, and invoicing in one system. The discipline of an enterprise rollout, productized so a growing firm can actually adopt it.",
    roadmap: [
      "Core: projects, purchase, inventory",
      "Service, CRM, sales & invoicing",
      "Early-access pilots",
    ],
  },
  {
    slug: "build-brain",
    name: "Build Brain",
    kind: "AI estimation · Powers Netram",
    status: "in-development",
    statusLabel: "In active development",
    hook: "Estimates that learn from every project you've done.",
    summary:
      "An AI/ML estimation engine that learns from your past projects to generate accurate cost estimates for your next bid — so estimating gets sharper with every job. Build Brain also powers estimation inside Netram.",
    roadmap: [
      "Historical project data modeling",
      "AI-assisted estimate generation",
      "Early-access pilots",
    ],
  },
];

export const productsSection = {
  index: "03",
  eyebrow: "Products",
  title: "Two products, in active development.",
  lede: "We invest in our own platforms — and we're honest about where they stand. Both are in active development, with a clear roadmap. Register for early access and we'll bring you in as pilots open.",
};

/* ------------------------------------------------------------------ *
 * 4 — Proof
 * ------------------------------------------------------------------ */

export const proof = {
  index: "04",
  eyebrow: "Evidence",
  title: "Work that holds up under scrutiny.",
  lede: "Specific engagements, described precisely — and anonymized at the end-customer level. The detail is the credibility.",
  engagements: [
    {
      headline: "Enterprise Infor LN rollout, multi-entity manufacturer",
      note: "Led an Infor LN implementation across a multi-entity manufacturing operation — process design through go-live and stabilization.",
    },
    {
      headline: "Implementations that actually land",
      note: "We don't just know Infor LN — we deliver it. Repeated production go-lives, taken through the messy final stretch to a stable, working system.",
    },
    {
      headline: "Go-lives across four industries",
      note: "Production go-lives spanning construction, real estate, manufacturing, and heavy engineering.",
    },
  ],
};

/**
 * Named clients / channel partner. Intentionally NOT rendered in the Proof
 * section (Proof describes anonymized work). Kept here for a future
 * relationships / logo treatment elsewhere on the site.
 */
export const relationships = {
  clients: {
    label: "Clients",
    items: [
      { name: "Blue Chip Computer Consultants", logo: "/clients/blue-chip.png" },
      { name: "Unify Systems Inc.", logo: "/clients/unify-systems.png" },
    ] as Org[],
  },
  partner: {
    label: "Channel partner",
    items: [{ name: "SimplifyDS" }] as Org[],
  },
};

/* ------------------------------------------------------------------ *
 * 5 — Who we are
 * ------------------------------------------------------------------ */

export const company = {
  index: "05",
  eyebrow: "Who we are",
  title: "A firm built around one discipline: focus.",
  lede: "Netrarjun Infotech implements enterprise ERP and builds custom software for mid-market Indian companies in construction, real estate, manufacturing, and heavy engineering. Depth in Infor LN, a delivery team that has taken systems through to go-live, and a habit of scoping to what the business actually needs — that's the firm.",
  metrics: [
    {
      value: 12,
      suffix: "+",
      label: "ERP go-lives",
      detail: "Production Infor LN implementations taken live and stabilized.",
    },
    {
      value: 4,
      label: "Core industries",
      detail: "Construction, real estate, manufacturing, heavy engineering.",
    },
    {
      value: 2,
      label: "Products in build",
      detail: "Netram and Build Brain, developed as our own IP.",
    },
  ] as Metric[],
  // The name / origin passage — a distinct, reflective beat. "Netra" and
  // "Arjun" are italicized in the component; nothing else.
  statement:
    "The name carries the idea. Netra means vision. Arjun is the archer who, asked what he saw, answered only: the eye of the bird. Not the tree, not the sky — the target. That is how we work: see the business problem clearly, ignore the noise, and hit exactly what needs to be solved.",
};

/* ------------------------------------------------------------------ *
 * 6 — Contact
 * ------------------------------------------------------------------ */

export const contact = {
  index: "06",
  eyebrow: "Start here",
  title: "Tell us what your business has to do better.",
  lede: "A discovery call is a focused conversation about your operations and where technology can lift output. No deck, no obligation — we will tell you plainly whether we are the right fit.",
  cta: primaryCta,
  email: "info@netrarjun.com",
  phone: "+91 77992 22248",
  phoneHref: "tel:+917799222248",
  address: [
    "D. No. 8-24, Rangulameda",
    "A.M.A.L. College Junction, Kothuru",
    "Anakapalle, Visakhapatnam",
    "Andhra Pradesh, India — 531001",
  ],
  earlyAccess: {
    title: "Early access to our products",
    note: "Register to be notified as Netram and Build Brain open pilot access. We will only contact you about these products.",
  },
};

export const footer = {
  rights: "Netrarjun Infotech",
  note: "Enterprise ERP implementation and custom software for construction, real estate, manufacturing, and heavy engineering.",
  /** Architected future routes — present in the information architecture. */
  routes: [
    { label: "Infor LN services", href: "/services/infor-ln" },
    { label: "Netram", href: "/products/netram" },
    { label: "Build Brain", href: "/products/build-brain" },
  ],
};
