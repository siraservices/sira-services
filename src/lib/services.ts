import {
  Brain,
  ClipboardCheck,
  Cog,
  Eye,
  FileSearch,
  Filter,
  Globe,
  Network,
  PhoneForwarded,
  type LucideIcon,
} from "lucide-react";
import { CONTACT_EMAIL } from "@/lib/seo";

export type FamilySlug = "strategy" | "agents" | "knowledge" | "revenue" | "build";

export interface Family {
  slug: FamilySlug;
  /** Two-digit display number, e.g. "01". */
  number: string;
  title: string;
  description: string;
}

/** The five groups every offer belongs to, in display order. */
export const families: Family[] = [
  {
    slug: "strategy",
    number: "01",
    title: "Strategy and enablement",
    description:
      "Work out where AI pays off, then give your team the skills and the owner to follow through.",
  },
  {
    slug: "agents",
    number: "02",
    title: "Agents",
    description:
      "AI agents that do real work in your systems, run and secured like any other part of the business.",
  },
  {
    slug: "knowledge",
    number: "03",
    title: "Knowledge and models",
    description:
      "Your company's own knowledge and data, turned into something people and AI tools can rely on.",
  },
  {
    slug: "revenue",
    number: "04",
    title: "Revenue",
    description:
      "Find where leads and sales slip away, then put follow-up, outreach and content on a system.",
  },
  {
    slug: "build",
    number: "05",
    title: "Build",
    description:
      "Software, automations and websites built to a clear scope and kept running after launch.",
  },
];

export function getFamily(slug: FamilySlug): Family {
  return families.find((f) => f.slug === slug)!;
}

/**
 * An offer on the 2027 roadmap that is not open yet. Listed on /services
 * without a detail page; move it into `services` once it has a defined scope.
 */
export interface PlannedOffer {
  title: string;
  family: FamilySlug;
  description: string;
}

export const plannedOffers: PlannedOffer[] = [
  {
    title: "Fractional AI Operators",
    family: "strategy",
    description: "Ongoing AI leadership and hands-on build capacity, without a full-time hire.",
  },
  {
    title: "AI Training",
    family: "strategy",
    description: "Role-based sessions that get a team using AI in real work, safely.",
  },
  {
    title: "Personal AI Stack",
    family: "strategy",
    description: "A configured set of AI tools and workflows matched to one person's role.",
  },
  {
    title: "IT for Agents",
    family: "agents",
    description: "Access, secrets and security controls for the agents you already run.",
  },
  {
    title: "Company Brain",
    family: "knowledge",
    description: "A maintained knowledge system your staff and AI tools can both draw on.",
  },
  {
    title: "AI Outbound",
    family: "revenue",
    description:
      "Targeted outbound research and follow-up, with a person reviewing before anything sends.",
  },
  {
    title: "AEO, SEO and Paid Ads",
    family: "revenue",
    description: "Search, AI-answer and paid visibility run as one measured programme.",
  },
  {
    title: "Revenue Pilots",
    family: "revenue",
    description:
      "A time-boxed, paid experiment that tests a new offer or channel before you commit.",
  },
  {
    title: "Content Factory",
    family: "revenue",
    description: "Your expertise turned into approved content on a steady schedule.",
  },
  {
    title: "Software Factory",
    family: "build",
    description: "A repeatable path from a validated request to working software.",
  },
  {
    title: "Reverse Engineering Legacy Tools",
    family: "build",
    description: "Undocumented legacy software mapped, documented and given a safe path forward.",
  },
];

export interface ServiceCard {
  title: string;
  body: string;
}

export interface ServiceProof {
  /** Mono label above the title, e.g. "Related work". */
  label: string;
  title: string;
  href: string;
  cta: string;
  image?: string;
  imageAlt?: string;
}

export interface ServiceSection {
  heading: string;
  body: string[];
}

export interface ServiceFaq {
  q: string;
  a: string;
}

export interface Service {
  slug: string;
  family: FamilySlug;
  /** Two-sentence direct answer under the H1: what this is and who it is for. */
  answer: string;
  /** "Who it is for": situations that make someone buy. */
  audience: string[];
  /** At-a-glance strip. */
  format: string;
  outcome: string;
  /** Shown as the price line. Leave unset until a real price exists. */
  price?: string;
  /** Line beside the price at the foot of the page. Defaults to the scoping promise. */
  priceNote?: string;
  /** Main button when the next step is not a call. The call stays as the second button. */
  cta?: { label: string; href: string };
  /** Deliverable cards. When unset the page lists `features` instead. */
  deliverables?: ServiceCard[];
  /** Offer-specific steps. When unset the page shows the standard four-step process. */
  steps?: ServiceCard[];
  /** A case study or live page that backs the offer up. */
  proof?: ServiceProof;
  icon: LucideIcon;
  title: string;
  /** <title> for the detail page, aligned to the page's primary search keyword. */
  seoTitle: string;
  /** Keyword-led H1 on the detail page (the short `title` stays on cards/nav). */
  h1: string;
  /** Visible FAQ on the detail page, also emitted as FAQPage JSON-LD. */
  faqs: ServiceFaq[];
  /** One-line summary used on the services listing cards. */
  shortDescription: string;
  /** Short mono label shown on the home page tiles. */
  eyebrow: string;
  /** Share image (a real case-study cover). Falls back to the site default. */
  image?: string;
  imageAlt?: string;
  /** SEO meta description for the detail page. */
  metaDescription: string;
  keywords: string[];
  /** Opening paragraph on the detail page. */
  intro: string;
  sections: ServiceSection[];
  features: string[];
}

export const services: Service[] = [
  {
    slug: "machine-learning-development",
    family: "knowledge",
    answer:
      "A custom company model is a machine learning or computer vision model trained on your own data to make one defined decision, such as a forecast, a classification or a visual check. It is for businesses where a general AI tool keeps missing the cases that matter most.",
    audience: [
      "A general-purpose AI tool gets your everyday cases right and your costly edge cases wrong.",
      "You have years of historical data and no model learning from it.",
      "A decision made by hand thousands of times a month could be made consistently by a model.",
    ],
    format: "Discovery, build and deployment",
    outcome: "A model running in production",
    proof: {
      label: "Related work",
      title: "AI-generated image detection for insurance claims",
      href: "/case-studies/ai-generated-image-detection-insurance-claims",
      cta: "Read the case study",
      image: "/images/case-studies/ai-generated-image-detection-insurance-claims.jpg",
      imageAlt: "AI-generated image detection: a claim photo scored 87% likely AI-generated",
    },
    icon: Brain,
    title: "Custom Company Models",
    seoTitle: "Custom AI Development & ML Consulting Services",
    h1: "Custom AI development and machine learning consulting",
    faqs: [
      {
        q: "When does custom AI development make sense over an off-the-shelf tool?",
        a: "When accuracy on your specific task drives revenue or cost, and a general tool keeps missing your edge cases. If an off-the-shelf product already does the job well enough, we will tell you to use it.",
      },
      {
        q: "What data do I need to start?",
        a: "Historical examples of the decision you want the model to make, with the outcome attached. We review what you have on the first call and tell you whether it is enough, or what to collect first.",
      },
      {
        q: "How is the model deployed?",
        a: "As an API or a batch pipeline that fits your existing stack, with monitoring for drift so accuracy holds as your data changes.",
      },
      {
        q: "Do you only build, or do you also consult?",
        a: "Both. Some clients want a working model; others want a written assessment of whether ML is worth it for a problem before they invest. Either starts with a free 30-minute call.",
      },
    ],
    eyebrow: "Knowledge and models",
    image: "/images/case-studies/ai-generated-image-detection-insurance-claims.jpg",
    imageAlt: "AI-generated image detection: a claim photo scored 87% likely AI-generated",
    shortDescription:
      "A model built on your data for one defined decision, deployed and monitored in production.",
    metaDescription:
      "Custom AI development and ML consulting: predictive models, classification, recommendations and NLP built on your data and deployed to production.",
    keywords: [
      "custom ai development",
      "custom ai development company",
      "ml consulting services",
      "machine learning consulting",
      "machine learning development",
      "predictive analytics",
    ],
    intro:
      "Off-the-shelf AI solves general problems. Your hardest, most valuable problems are specific to your business — and those need models built on your data, for your goals. We design, train, and deploy custom machine learning models that turn your data into decisions, forecasts, and automation you can rely on in production.",
    sections: [
      {
        heading: "Models Built for Your Data, Not the Average Case",
        body: [
          "General-purpose AI is trained to be adequate at everything and exceptional at nothing in particular. When accuracy on your specific task drives real revenue or cost, that trade-off stops working. A custom model learns the patterns unique to your domain — the vocabulary of your industry, the seasonality of your demand, the edge cases a generic system has never seen.",
          "We start every engagement by understanding the decision the model needs to support and the data available to support it. That framing determines everything downstream: which algorithm fits, how to measure success, and what accuracy is actually worth achieving. The result is a model tuned to the problem that matters, not a demo that impresses in a slide deck and disappoints in production.",
        ],
      },
      {
        heading: "The Full Lifecycle, From Raw Data to Live Predictions",
        body: [
          "A model is only the visible tip of a working ML system. Most of the effort — and most of the risk — lives in the parts nobody sees: data collection and cleaning, feature engineering, rigorous evaluation, and the deployment plumbing that serves predictions reliably. We own that full lifecycle so you get a system that works, not a notebook that has to be rebuilt before it can ship.",
          "That means honest evaluation on held-out data, not cherry-picked examples. It means deployment as an API or batch pipeline that fits your existing stack. And it means monitoring for drift, so the model that performs today keeps performing as your data changes tomorrow. We build for the day after launch, not just launch day.",
        ],
      },
      {
        heading: "Where Custom ML Pays Off",
        body: [
          "Predictive analytics and forecasting turn historical data into forward-looking decisions — demand planning, churn prediction, risk scoring. Classification and regression models automate judgments that currently consume expert time. Recommendation systems surface the right product, content, or action at the right moment. Natural language processing extracts structure and meaning from the unstructured text buried in your business.",
          "The common thread is leverage: a well-built model applies expert-level judgment consistently, at a scale and speed no team can match manually. When the volume is high and accuracy matters, custom machine learning is one of the clearest returns in applied AI.",
        ],
      },
    ],
    features: [
      "Predictive analytics and forecasting",
      "Classification and regression models",
      "Recommendation systems",
      "Natural language processing",
      "Model optimization, tuning, and monitoring",
    ],
  },
  {
    slug: "computer-vision-solutions",
    family: "knowledge",
    answer:
      "SIRA builds computer vision systems that check images and video for small and mid-sized businesses in Charlotte, across North Carolina and remotely across the US. Each one is trained on your own images and sends anything it is unsure about to a person.",
    audience: [
      "People inspect products, photos or footage by eye, and consistency drops over a shift.",
      "Important information arrives as images or video that no system reads.",
      "A general image tool fails on your lighting, angles or defects.",
    ],
    format: "Discovery, build and deployment",
    outcome: "A vision system running in production",
    proof: {
      label: "Related work",
      title: "Real-time computer vision for poker game state",
      href: "/case-studies/real-time-poker-computer-vision",
      cta: "Read the case study",
      image: "/images/case-studies/real-time-poker-computer-vision.jpg",
      imageAlt: "Real-time poker capture pipeline running at 66.95 FPS with 14.4 ms latency",
    },
    icon: Eye,
    title: "Computer Vision Solutions",
    seoTitle: "Computer Vision Development in Charlotte, NC",
    h1: "Computer vision development for small and mid-sized businesses",
    faqs: [
      {
        q: "What kinds of computer vision projects do you take on?",
        a: "Object detection and tracking, image classification, visual quality inspection, document and receipt processing, AI-generated image detection, and real-time video analytics.",
      },
      {
        q: "Do you need my own images to train the model?",
        a: "Yes. Models trained on stock imagery fail on real lighting, angles and defects. We train and evaluate on images from your environment, and help plan collection and labeling if you don't have them yet.",
      },
      {
        q: "Can it run on-site or at the edge?",
        a: "Yes. We deploy to the cloud or to edge hardware on the line or in the warehouse when latency or connectivity rules out a round-trip to the cloud.",
      },
      {
        q: "What happens when the model isn't sure?",
        a: "Every prediction carries a confidence score. High-confidence results flow through automatically and uncertain ones go to a person, so errors are caught where they are most likely.",
      },
    ],
    eyebrow: "Knowledge and models",
    image: "/images/case-studies/real-time-poker-computer-vision.jpg",
    imageAlt: "Real-time poker capture pipeline running at 66.95 FPS with 14.4 ms latency",
    shortDescription:
      "Systems that read images and video, flag what matters and send unsure cases to a person.",
    metaDescription:
      "SIRA builds custom computer vision for small and mid-sized businesses: visual inspection, image checks and live video, from Charlotte, NC.",
    keywords: [
      "computer vision development charlotte nc",
      "computer vision company north carolina",
      "computer vision development services",
      "custom computer vision software development",
      "object detection",
      "visual inspection AI",
      "video analytics",
    ],
    intro:
      "An enormous share of business-critical information arrives as images and video: products on a line, documents in a queue, footage from a camera. Computer vision turns that visual data into structured signals your systems can act on. We build vision systems that detect, classify, and analyze at speeds and consistency no human inspector can sustain.",
    sections: [
      {
        heading: "Seeing What Matters, Reliably",
        body: [
          "Human visual inspection is powerful but fragile. Attention drifts, fatigue sets in, and consistency erodes over the course of a shift. Computer vision systems apply the same standard to the first item and the ten-thousandth. That reliability is the entire point: for quality control, safety monitoring, or high-volume processing, consistency is worth more than occasional brilliance.",
          "We train models on your actual visual data (your products, your defects, your conditions) because a system trained on stock imagery fails the moment it meets your real-world lighting, angles, and edge cases. The goal is a system that holds up on the messy inputs of production, not one that only shines on a clean test set.",
        ],
      },
      {
        heading: "From Detection to Decision",
        body: [
          "Detecting an object or reading a label is only the first step. A useful vision system connects what it sees to a decision: flag this part as defective, route this document to accounts payable, alert an operator to this event. We design the full path from pixels to action, including the confidence thresholds that decide when the system acts automatically and when it escalates to a person.",
          "That confidence-based routing is what makes vision practical at scale. High-certainty cases flow through automatically; ambiguous ones get human review. You capture the labor savings on the easy majority while keeping a safety net exactly where errors are most likely, and you raise the automation threshold as the system earns trust.",
        ],
      },
      {
        heading: "Deployed Where the Work Happens",
        body: [
          "Vision systems often need to run close to the action (on a production line, in a warehouse, at the edge), where latency and connectivity constraints rule out round-trips to the cloud. We deploy on the hardware that fits your environment, from cloud inference to edge devices delivering sub-second results on the factory floor.",
          "Common applications include object detection and tracking, image classification, visual quality inspection, document and receipt processing, and video analytics. Whatever the surface, the discipline is the same: train on real data, wire in human review where it counts, and monitor accuracy over time so performance holds as conditions change.",
        ],
      },
    ],
    features: [
      "Object detection and tracking",
      "Image classification",
      "Visual quality inspection",
      "Document and receipt processing",
      "Video analytics and edge deployment",
    ],
  },
  {
    slug: "ai-process-automation",
    family: "build",
    answer:
      "AI process automation uses AI to read documents and email, extract and check the data, and move it into the systems you already run. It is for teams where repetitive back-office work eats hours every week.",
    audience: [
      "Invoices, forms or emails arrive in many layouts and someone retypes them by hand.",
      "A shared inbox needs a person to read, sort and route every message.",
      "The same report is rebuilt from the same sources every week.",
    ],
    format: "One workflow at a time",
    outcome: "An automation inside your tools",
    proof: {
      label: "Related work",
      title: "AI email classification for an industrial manufacturer",
      href: "/case-studies/ai-email-classification-industrial-manufacturer",
      cta: "Read the case study",
      image: "/images/case-studies/ai-email-classification-industrial-manufacturer.jpg",
      imageAlt: "Inbound emails classified by Claude into 10 business categories with confidence scores",
    },
    icon: Cog,
    title: "AI Process Automation",
    seoTitle: "AI Automation for Small Business in Charlotte, NC",
    h1: "AI automation for small businesses in Charlotte, NC",
    faqs: [
      {
        q: "What is AI document processing?",
        a: "Software that reads invoices, forms, contracts and emails in whatever layout they arrive, extracts the fields you need, and validates them before they reach your ERP, CRM or spreadsheet.",
      },
      {
        q: "How is this different from traditional automation or RPA?",
        a: "Rule-based automation breaks when inputs vary. AI automation handles the ambiguous parts, such as a new invoice layout or an email's intent, and routes anything uncertain to a person.",
      },
      {
        q: "Is AI automation worth it for a small business?",
        a: "It is when a repetitive task eats hours every week, such as data entry, inbox sorting or weekly reports. We start with one workflow, measure the time saved, and expand from there.",
      },
      {
        q: "Which systems can it connect to?",
        a: "Most tools with an API or export, including ERPs, CRMs, ticketing systems, email, Google Workspace and databases.",
      },
      {
        q: "Do you work with businesses in Charlotte?",
        a: "Yes. SIRA is based in the Charlotte, NC area and works with small businesses locally and remotely across the US. You work directly with the engineer who builds it.",
      },
    ],
    eyebrow: "Build",
    image: "/images/case-studies/ai-email-classification-industrial-manufacturer.jpg",
    imageAlt: "Inbound emails classified by Claude into 10 business categories with confidence scores",
    shortDescription:
      "Documents, email and repetitive back-office work handled by AI inside the tools you already use.",
    metaDescription:
      "SIRA builds AI automation for small businesses in Charlotte, NC: email sorting, document processing and data entry, inside the tools you already use.",
    keywords: [
      "ai document processing",
      "business process automation",
      "workflow automation",
      "ai invoice processing",
      "ai data extraction",
      "intelligent document processing",
      "ai automation for small business",
      "ai automation agency charlotte nc",
    ],
    intro:
      "Every business runs on repetitive processes — moving data between systems, extracting fields from documents, generating the same reports every week. Traditional automation handles the rigid parts but breaks on anything that requires judgment. AI process automation closes that gap, handling the ambiguous, unstructured work that used to demand a person.",
    sections: [
      {
        heading: "Automating the Judgment, Not Just the Clicks",
        body: [
          "Rule-based automation is excellent when inputs are perfectly structured and predictable. Real business processes rarely are. Invoices arrive in a hundred layouts, emails vary in wording, forms come in half-completed. The moment a process needs to interpret rather than merely transfer, classic automation stalls and a human has to step back in.",
          "AI-powered automation is built for exactly that ambiguity. It reads a document it has never seen in a new format, understands an email's intent, and decides where a request should go. This is what lets you automate the messy middle of a process — the part that consumed the most human time precisely because it required interpretation.",
        ],
      },
      {
        heading: "Confidence, Validation, and Human Review",
        body: [
          "Automating judgment safely requires knowing when the system is unsure. Every automated decision we build carries a calibrated confidence score, and business rules validate the output before it flows downstream. High-confidence results are processed automatically; anything uncertain routes to a person for a quick check.",
          "This design captures most of the savings immediately while keeping a human safety net where errors are most likely. As the system proves itself on your real workload, you raise the automation threshold and expand its reach — a dial you control, not an all-or-nothing switch you flip and hope for the best.",
        ],
      },
      {
        heading: "Integrated With the Systems You Already Run",
        body: [
          "Automation that lives in a silo just moves the manual work somewhere else. We integrate directly with your existing tools — your ERP, CRM, ticketing system, and databases — so data flows end to end without a person copying it between screens. The automation fits your operation rather than forcing you to rebuild around it.",
          "Typical applications include workflow automation, intelligent document processing, data extraction and validation, automated reporting, and integration between systems that never spoke to each other. The impact is direct: processing time drops from minutes to seconds, error rates fall, and your team shifts from data entry to the higher-value work only people can do.",
        ],
      },
    ],
    features: [
      "Workflow automation",
      "Intelligent document processing",
      "Data extraction and validation",
      "Automated reporting",
      "Integration with existing systems",
    ],
  },
  {
    slug: "ai-agent-orchestration",
    family: "agents",
    answer:
      "A managed agent fleet is a set of AI agents designed, deployed and looked after for you, each with a defined job, limited access and a full activity log. It is for teams that want agents doing real work without building an agent operations function of their own.",
    audience: [
      "You have tried an agent on one task and want it running reliably every day.",
      "Several agents or automations exist and nobody owns their access, cost or failures.",
      "A workflow spans several tools and still needs a person to carry work between them.",
    ],
    format: "Setup, then ongoing management",
    outcome: "Agents you can see and control",
    icon: Network,
    title: "Managed Agent Fleet",
    seoTitle: "AI Agent Development & Orchestration",
    h1: "AI agent development and orchestration",
    faqs: [
      {
        q: "What is an AI agent?",
        a: "A model given a specific job, a set of tools and a defined output, such as triaging a request, researching a lead or drafting a reply. Several agents coordinated by an orchestrator can run a whole workflow.",
      },
      {
        q: "How do you keep agents from doing something wrong?",
        a: "Each agent gets least-privilege access, every step is logged and replayable, and irreversible actions like sending an email or issuing a refund wait for human approval.",
      },
      {
        q: "Where should a business start with agents?",
        a: "With one high-volume workflow that has a clear definition of done. We prove it on real work, then widen the agent's autonomy as it earns trust.",
      },
    ],
    eyebrow: "Agents",
    image: "/images/case-studies/ai-agent-orchestration.jpg",
    imageAlt: "A coordinated set of AI agents handing work between an inbox, a CRM and a human reviewer",
    shortDescription:
      "Your AI agents deployed, monitored and maintained, with clear controls over what each one can do.",
    metaDescription:
      "AI agent development for business: multi-agent systems that run end-to-end workflows with approval gates and logging, integrated with the tools your team uses.",
    keywords: [
      "ai agent development",
      "ai agent orchestration",
      "multi-agent systems",
      "ai integration",
      "ai automation agency",
    ],
    intro:
      "The next step beyond automating single tasks is coordinating many of them. Multi-agent AI systems assign specialized agents to plan, execute, and check work across an entire process — multiplying a small team's capacity. We design, build, and deploy coordinated agent systems that run complex workflows end to end, with the control and observability that make them safe to depend on.",
    sections: [
      {
        heading: "Specialized Agents, Clear Contracts",
        body: [
          "A single model asked to do everything is unpredictable. A system of specialized agents — one to triage, one to research, one to draft, one to review — is far more reliable, because each agent owns a single, well-bounded responsibility. Reliability comes from constraints, not cleverness: every agent has a tight contract defining its inputs, its tools, and the exact shape of its output.",
          "We scope tool access per agent on a least-privilege basis. A research agent reads but never writes; an action agent drafts but never sends without approval. That discipline limits the blast radius when something goes wrong and makes the whole system auditable — you can always see which agent had the authority to act.",
        ],
      },
      {
        heading: "Orchestration and Control",
        body: [
          "Agents rarely coordinate well by talking freely to each other; they loop, drift, and burn budget. We use a central orchestrator that holds the goal, decides which agent runs next, and passes structured state between steps. Every transition is logged, every run is replayable, and hard limits prevent a task from spiraling.",
          "Irreversible actions — sending a customer email, issuing a refund, deleting records — route through approval gates. The agents do the work up to the decision point; a human confirms the step that cannot be undone. As confidence in a path grows, you widen the autonomy; if quality slips, you tighten it. Human-in-the-loop is a dial you control, not a bet you place.",
        ],
      },
      {
        heading: "Enterprise Capacity for Lean Teams",
        body: [
          "The payoff is leverage. A well-built agent system lets a small team operate with the throughput of a much larger one — handling operations, support, and data processing at a scale that would otherwise require significant headcount. The agents work continuously, apply consistent judgment, and hand off to people exactly where human judgment adds the most value.",
          "We deliver multi-agent architecture and deployment, workflow automation powered by coordinated agents, integration with the tools and platforms you already use, and ongoing optimization as your processes evolve. We start small — one reliable workflow — prove the value, and expand from there, so you scale automation on evidence rather than hope.",
        ],
      },
    ],
    features: [
      "Multi-agent system architecture and deployment",
      "Workflow automation with AI-powered agents",
      "Seamless integration with your existing tools and platforms",
      "Custom agent teams for operations, support, and data processing",
      "Ongoing optimization and agent performance monitoring",
    ],
  },
  {
    slug: "websites-and-maintenance",
    family: "build",
    answer:
      "SIRA designs and builds small business websites on Shopify, WordPress or custom Next.js, then keeps them updated on a monthly care plan. It is for owners who want a site that looks like their business and does not need their attention every week.",
    audience: [
      "Your site looks dated or breaks on phones, where most customers arrive.",
      "Menu, price or schedule changes pile up because nobody has time to make them.",
      "A platform or theme update broke something and there is no one to call.",
    ],
    format: "Build, then monthly care plan",
    outcome: "A site that stays current",
    proof: {
      label: "Related work",
      title: "A direct-booking website for a Siesta Key vacation rental",
      href: "/case-studies/jorge-siesta-key-vacation-rental",
      cta: "Read the case study",
      image: "/images/case-studies/jorge-siesta-key.jpg",
      imageAlt: "A direct-booking vacation rental website shown on desktop and phone",
    },
    icon: Globe,
    title: "Websites and Maintenance",
    seoTitle: "Small Business Website Design & Maintenance",
    h1: "Small business website design and maintenance",
    faqs: [
      {
        q: "Which platform should my small business website use?",
        a: "It depends on how you sell. Shopify fits online ordering and products, WordPress fits frequent publishing, and a custom Next.js site fits a fast single-page brand. We recommend one on the first call.",
      },
      {
        q: "What does the monthly care plan include?",
        a: "Content and menu updates, theme and layout fixes, app and plugin updates checked after platform releases, backups before changes, and mobile checks on checkout, speed and links.",
      },
      {
        q: "Do you work with businesses in Charlotte?",
        a: "Yes. SIRA is based in the Charlotte, NC area and works with small businesses locally and remotely across the US.",
      },
    ],
    eyebrow: "Build",
    image: "/images/case-studies/jorge-siesta-key.jpg",
    imageAlt: "A direct-booking vacation rental website shown on desktop and phone",
    shortDescription:
      "Fast, well-built websites for small businesses — Shopify, WordPress or custom Next.js — plus a monthly care plan so they stay that way.",
    metaDescription:
      "Small business website design and maintenance in Charlotte, NC and beyond: Shopify, WordPress and Next.js sites, plus monthly updates and monitoring.",
    keywords: [
      "small business website design",
      "web design charlotte nc",
      "website development",
      "shopify website maintenance",
      "wordpress website rebuild",
      "website maintenance plan",
    ],
    intro:
      "Most small-business websites fail quietly: a stale menu, a broken checkout on phones, a theme update nobody checked. We build sites that look like the business they represent and then keep them running, so the owner can stay in the kitchen, on the job site or with the guests instead of in a site editor.",
    sections: [
      {
        heading: "Built on the Platform That Fits the Business",
        body: [
          "A meal-prep company selling on a weekly cutoff belongs on Shopify. A neighborhood magazine with a growing archive and a staff that publishes daily belongs on WordPress. A vacation rental that wants one fast, beautiful page belongs on a custom Next.js site deployed to Vercel. We have shipped all three, and we choose the platform for the business rather than for ourselves.",
          "Every build starts from the real content: the owner's photos, the actual menu, the honest set of services. The design leans on strong typography, full-bleed photography and a single clear call to action, and it is checked at phone width first, because that is where most customers arrive.",
        ],
      },
      {
        heading: "Maintenance That Keeps the Site Earning",
        body: [
          "The care plan covers the work that otherwise piles up: weekly content and menu updates, announcement and cutoff messaging, theme and layout fixes, app and plugin updates checked after each platform release, backups before anything changes, and a quick turnaround when something breaks. Requests go in by text or email and ship the same week.",
          "For e-commerce stores we also keep an eye on the parts that cost money when they slip: checkout on mobile, page speed, broken links, and the default settings platforms leave behind, such as a store title still reading 'My Store'.",
        ],
      },
      {
        heading: "Where It Overlaps With Our AI Work",
        body: [
          "Because we also build AI automation, a website engagement can grow into more when it makes sense: an inbox triaged automatically, a chat assistant trained on the business's own content, or a dashboard that pulls orders and bookings into one place. None of that is required to start, and most clients begin with a simple build or a care plan.",
        ],
      },
    ],
    features: [
      "Shopify storefront setup, theme work and weekly updates",
      "WordPress rebuilds and editorial sites",
      "Custom Next.js sites on Vercel for one-page brands",
      "Monthly care plan: updates, fixes, backups and monitoring",
      "Mobile-first checks on checkout, speed and links",
    ],
  },
  {
    slug: "ai-audit",
    family: "strategy",
    icon: ClipboardCheck,
    title: "AI Audit",
    seoTitle: "AI Audit for Small & Midsize Businesses",
    h1: "AI audit for small and midsize businesses",
    eyebrow: "Strategy and enablement",
    answer:
      "An AI audit is a fixed-scope review of how your business runs, ending in a ranked list of the places AI will save or earn the most. It is for owners and leaders who know AI matters but are not sure where to start.",
    audience: [
      "Your team is trying AI tools on their own and nobody can say what is working.",
      "You have been quoted for an AI project and want an independent read before you spend.",
      "Manual work is eating hours every week and you want to know which of it AI can take over.",
    ],
    format: "Fixed-scope assessment",
    outcome: "A written, ranked roadmap",
    deliverables: [
      {
        title: "Ranked opportunities",
        body: "Every place AI could help, ordered by expected value and effort.",
      },
      {
        title: "Risk and data review",
        body: "What data each idea needs, and the privacy and accuracy risks to plan for.",
      },
      {
        title: "Build or buy call",
        body: "For each idea, whether an off-the-shelf tool does the job or it needs a custom build.",
      },
      {
        title: "Next steps",
        body: "A first project you could start right away, with scope and success measures.",
      },
    ],
    steps: [
      {
        title: "Listen",
        body: "Short interviews with the people who do the work, and a look at the tools and data they use.",
      },
      {
        title: "Assess",
        body: "Each workflow scored for value, effort and risk, and checked against what tools already exist.",
      },
      {
        title: "Report",
        body: "The written roadmap, walked through on a call, yours to act on with or without SIRA.",
      },
    ],
    proof: {
      label: "Related work",
      title: "AI email classification for an industrial manufacturer",
      href: "/case-studies/ai-email-classification-industrial-manufacturer",
      cta: "Read the case study",
      image: "/images/case-studies/ai-email-classification-industrial-manufacturer.jpg",
      imageAlt: "Inbound emails classified by Claude into 10 business categories with confidence scores",
    },
    faqs: [
      {
        q: "What is an AI audit?",
        a: "A structured review of your workflows, tools and data that ends in a written list of where AI is worth using, in priority order, and where it is not.",
      },
      {
        q: "How much does an AI audit cost?",
        a: "The price depends on how many teams and workflows are in scope, so it is quoted after a free 30-minute call. You get a fixed price before any work starts.",
      },
      {
        q: "What do you need from us to start?",
        a: "Time with the people who do the work, and a screenshare or read access to the tools and documents they use. Nothing has to be installed or integrated.",
      },
      {
        q: "Do we have to hire SIRA to build what you recommend?",
        a: "No. The roadmap is written so any capable team can act on it, including your own. Where an off-the-shelf tool is the right answer, the report says so.",
      },
      {
        q: "Is our data safe during the audit?",
        a: "The audit works from interviews, screenshares and samples you choose to share. It does not need production credentials, and we can sign an NDA before starting.",
      },
    ],
    shortDescription:
      "A ranked list of where AI will save or earn the most in your business, with risks and next steps.",
    metaDescription:
      "AI audit for small and midsize businesses: a fixed-scope review that ranks where AI will save or earn the most, with risks, build-or-buy calls and next steps.",
    keywords: [
      "ai audit",
      "ai audit for small business",
      "ai readiness assessment",
      "ai opportunity assessment",
      "ai consulting for small business",
      "ai roadmap",
    ],
    intro:
      "Most businesses do not have an AI problem. They have a prioritisation problem: a dozen places AI might help, a few vendors pitching tools, and no clear way to tell which idea is worth doing first. An AI audit answers that question in writing.",
    sections: [
      {
        heading: "What the audit looks at",
        body: [
          "The audit follows the work, not the technology. We look at where time goes each week, where errors and delays come from, what data already exists, and which decisions are made the same way over and over. Those are the places AI tends to pay off.",
          "Each candidate is then checked against three questions. Is the data there to support it? Does a tool already exist that does this well enough? And what happens when the AI is wrong? An idea that fails those checks is listed with the reason, so nobody has to rediscover it later.",
        ],
      },
      {
        heading: "An engineer's read, not a sales pitch",
        body: [
          "The audit is led by a licensed Professional Engineer who also builds these systems, so the estimates of effort and risk come from delivery experience. If the right answer is a subscription you can buy this afternoon, or to leave a process alone, that is what the report recommends.",
        ],
      },
    ],
    features: [
      "Interviews with the people who do the work",
      "Workflow, tool and data review",
      "Ranked list of AI opportunities",
      "Build-or-buy recommendation for each",
      "Written roadmap and walkthrough call",
    ],
  },
  {
    slug: "lead-leak-teardown",
    family: "revenue",
    icon: Filter,
    title: "Lead-Leak Teardown",
    seoTitle: "Lead-Leak Teardown: Lead Follow-Up & Sales Funnel Audit",
    h1: "Lead-leak teardown: find where your leads are getting lost",
    eyebrow: "Revenue",
    answer:
      "A lead-leak teardown is a fixed-scope review of what happens to a lead between first contact and a booked job or closed sale. It is for businesses that get enquiries but suspect too many of them go unanswered, get a slow reply or are never followed up.",
    audience: [
      "Calls and form fills come in, and you cannot say how many turned into work.",
      "Leads wait hours or days for a first reply, or get one reply and nothing after.",
      "You are paying for ads or SEO and want to stop losing the leads they produce.",
    ],
    format: "Fixed-scope diagnostic",
    outcome: "A ranked list of leaks to fix",
    deliverables: [
      {
        title: "Lead path map",
        body: "Every way a lead reaches you, and what happens to it at each step.",
      },
      {
        title: "Response check",
        body: "How quickly and how consistently new enquiries get a first reply.",
      },
      {
        title: "Ranked leak list",
        body: "Each place leads drop out, ordered by how much it is likely costing you.",
      },
      {
        title: "Fix plan",
        body: "What to change first, what can be automated, and what needs a person.",
      },
    ],
    steps: [
      {
        title: "Trace",
        body: "We walk the path of a lead through your phone, forms, inbox and CRM with you.",
      },
      {
        title: "Test",
        body: "We check recent enquiries to see how each was handled and where it stopped.",
      },
      {
        title: "Report",
        body: "A written findings report and a call to agree what to fix first.",
      },
    ],
    proof: {
      label: "See the fix in action",
      title: "An AI receptionist that answers the phone and books the job",
      href: "/ai-receptionist",
      cta: "See the AI receptionist",
    },
    faqs: [
      {
        q: "What is a lead leak?",
        a: "Any point where a potential customer contacts you and the conversation stops for a reason other than them saying no: a missed call, a slow reply, a quote that was never chased, a form that went to an unread inbox.",
      },
      {
        q: "What do you need access to?",
        a: "A walkthrough of how leads arrive and who handles them, plus a look at recent enquiries in whatever you use to track them, whether that is a CRM, an inbox or a spreadsheet.",
      },
      {
        q: "How much does a lead-leak teardown cost?",
        a: "It is a fixed-scope engagement quoted after a free 30-minute call, once we know how many lead sources and people are involved.",
      },
      {
        q: "Do you fix the leaks as well?",
        a: "The teardown is the diagnosis. Many of the fixes are things your team can do right away. Where automation makes sense, the Follow-up Department offer covers building and running it.",
      },
    ],
    shortDescription:
      "A fixed-scope review of your funnel that shows where leads are lost and what to fix first.",
    metaDescription:
      "Lead-leak teardown: a fixed-scope review of your lead handling that shows where enquiries are lost to missed calls, slow replies and no follow-up, and what to fix first.",
    keywords: [
      "lead follow up audit",
      "sales funnel audit",
      "lead leakage",
      "lead response time",
      "why am i losing leads",
      "lead management audit",
    ],
    intro:
      "Getting more leads is expensive. Keeping the ones you already get is usually cheaper, and most businesses have never looked closely at where theirs go. The teardown does that looking for you.",
    sections: [
      {
        heading: "Where leads usually go missing",
        body: [
          "Leads are rarely lost in one dramatic place. They go missing in small gaps: a call that rings out after hours, a web form that lands in an inbox nobody checks on weekends, a quote sent with no reminder to chase it, an old enquiry nobody thought to contact again.",
          "The teardown checks each of those gaps against what actually happened to your recent enquiries, so the findings describe your business and not a generic checklist.",
        ],
      },
    ],
    features: [
      "Map of every lead source and handoff",
      "Review of recent enquiries and outcomes",
      "First-response time and consistency check",
      "Ranked list of leaks",
      "Written fix plan and review call",
    ],
  },
  {
    slug: "lead-follow-up-automation",
    family: "revenue",
    icon: PhoneForwarded,
    title: "Follow-up Department",
    seoTitle: "Lead Follow-Up Automation & Lead Reactivation",
    h1: "Lead follow-up automation and dormant lead reactivation",
    eyebrow: "Revenue",
    answer:
      "The Follow-up Department is a done-for-you system that replies to new leads straight away and keeps following up until they book, buy or say no. It is for businesses whose team is too busy doing the work to chase every enquiry, and it also works through old leads that went quiet.",
    audience: [
      "New enquiries wait because everyone is on a job, with a customer or off the clock.",
      "Quotes go out and nobody has time to chase the ones that did not reply.",
      "A list of old leads and past customers sits untouched in your CRM or inbox.",
    ],
    format: "Setup, then ongoing management",
    outcome: "Every lead followed up",
    deliverables: [
      {
        title: "Fast first reply",
        body: "New enquiries are answered when they arrive, including outside working hours.",
      },
      {
        title: "Follow-up sequences",
        body: "Planned follow-ups that continue until the lead books, buys or declines.",
      },
      {
        title: "Old-lead reactivation",
        body: "Dormant leads and past customers contacted again with a reason to reply.",
      },
      {
        title: "Handoff and reporting",
        body: "Ready-to-talk leads passed to your team, with a regular report on what happened.",
      },
    ],
    steps: [
      {
        title: "Map",
        body: "We agree which leads are covered, what gets said, and when a person takes over.",
      },
      {
        title: "Build",
        body: "The follow-up system is set up on your channels and tested on real enquiries.",
      },
      {
        title: "Run",
        body: "It runs day to day while we monitor it, adjust the messaging and report back.",
      },
    ],
    proof: {
      label: "See it in action",
      title: "An AI receptionist that answers the phone and books the job",
      href: "/ai-receptionist",
      cta: "See the AI receptionist",
    },
    faqs: [
      {
        q: "What is lead follow-up automation?",
        a: "Software that replies to a new enquiry as soon as it arrives and continues with planned follow-ups, so no lead depends on someone remembering to chase it.",
      },
      {
        q: "What is lead reactivation?",
        a: "Contacting leads and past customers who went quiet, with a relevant reason to reply. It turns a list you already own into conversations without paying to acquire new leads.",
      },
      {
        q: "Will it sound like a robot to my customers?",
        a: "The messages are written in your business's voice and approved by you before anything is sent. Anything the system is unsure about is passed to a person.",
      },
      {
        q: "Does it replace my sales or office staff?",
        a: "No. It covers the first reply and the chasing, and hands over to your team once a lead is ready to talk or book.",
      },
      {
        q: "How much does it cost?",
        a: "It depends on lead volume and the channels covered, so it is quoted after a free 30-minute call.",
      },
    ],
    shortDescription:
      "Every lead answered and followed up on time, including the old ones that went quiet.",
    metaDescription:
      "Lead follow-up automation and reactivation: new enquiries answered straight away, planned follow-ups until they book, and dormant leads contacted again.",
    keywords: [
      "lead follow up automation",
      "lead reactivation",
      "database reactivation",
      "speed to lead",
      "automated lead follow up",
      "ai lead follow up",
    ],
    intro:
      "Most leads are not lost to a competitor. They are lost to silence: nobody replied quickly, or nobody replied a second time. The Follow-up Department makes the reply and the chasing someone's job, every time.",
    sections: [
      {
        heading: "Why follow-up is the first thing to slip",
        body: [
          "In a small business the people who could follow up are the same people doing the work. When it is busy, chasing a quote from last Tuesday loses to the customer standing in front of you. That is reasonable, and it is also where revenue goes missing.",
          "Handing the first reply and the chasing to a system removes that trade-off. Your team keeps doing the work, and leads still hear back.",
        ],
      },
      {
        heading: "A person stays in control",
        body: [
          "You approve what gets said and to whom before the system goes live. It hands over to a person when a lead asks for one, when it is unsure, or when the lead is ready to book. Leads who say no are left alone.",
        ],
      },
    ],
    features: [
      "Fast first reply to new enquiries",
      "Planned follow-up until a clear yes or no",
      "Reactivation of dormant leads",
      "Handoff to your team when a lead is ready",
      "Monitoring, tuning and regular reporting",
    ],
  },
  {
    slug: "engineering-brain",
    family: "knowledge",
    icon: FileSearch,
    title: "Engineering Brain",
    seoTitle: "AI Product Knowledge Assistant for Technical Sales",
    h1: "Answers to product questions, from your own catalogs",
    eyebrow: "Knowledge and models",
    answer:
      "Engineering Brain is an AI assistant that answers technical questions from your own catalogs and shows the page each answer came from. It is for rep firms and other companies that sell technical products and spend the day looking things up for customers.",
    audience: [
      "A customer asks a product question and someone digs through catalogs and old quotes to answer it.",
      "One person knows the lines best, and everyone else waits for them.",
      "Your team has tried ChatGPT and can't tell which answers to trust.",
    ],
    format: "Free sample, made from your catalog",
    outcome: "A short video of it answering your questions",
    price: "The sample is free",
    priceNote: "Send one catalog and a few questions your customers ask.",
    cta: {
      label: "Send a catalog",
      href: `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Free catalog sample")}`,
    },
    deliverables: [
      {
        title: "A video made from your catalog",
        body: "A short recording of the assistant answering questions about a line you carry.",
      },
      {
        title: "The page behind each answer",
        body: "Each answer shows the page it came from, with the spot marked, so you can check it yourself.",
      },
      {
        title: "\u201cIt's not in there\u201d",
        body: "When the catalog doesn't hold the answer, it says so and shows the closest pages it found.",
      },
      {
        title: "Both numbers when tables disagree",
        body: "If two tables give different values, you see both and where each one is.",
      },
    ],
    steps: [
      {
        title: "Send",
        body: `Email one catalog as a PDF to ${CONTACT_EMAIL}, plus a few questions your customers ask.`,
      },
      {
        title: "Confirm",
        body: "You tell us in writing that we may use it for a sample.",
      },
      {
        title: "Watch",
        body: "In about two days you get the video.",
      },
    ],
    proof: {
      label: "Related work",
      title: "AI email classification for an industrial manufacturer",
      href: "/case-studies/ai-email-classification-industrial-manufacturer",
      cta: "Read the case study",
      image: "/images/case-studies/ai-email-classification-industrial-manufacturer.jpg",
      imageAlt: "Inbound emails classified by Claude into 10 business categories with confidence scores",
    },
    faqs: [
      {
        q: "What does the sample cost?",
        a: "Nothing. You send one catalog and a few questions, and you get a short video back.",
      },
      {
        q: "What happens after the sample?",
        a: "You decide. If you want it for your own team, we work out the scope with you. The price depends on that scope, and you get it in writing before any work starts.",
      },
      {
        q: "We already use ChatGPT. How is this different?",
        a: "This one answers only from your catalogs and shows the page, so your team can check it.",
      },
      {
        q: "Can we send any catalog?",
        a: "Send one you have permission to use, with nothing marked confidential. It reads about 100 pages at most, so for a bigger catalog, send the section your people get asked about most.",
      },
      {
        q: "What happens to our catalog?",
        a: "It is kept in SIRA's Google Drive and its pages are read by Claude, an AI made by Anthropic. We don't show it to other companies, and we delete it if you decide not to go ahead.",
      },
    ],
    shortDescription:
      "Product questions answered from your own catalogs, with the page behind each answer. The sample is free.",
    metaDescription:
      "Send one catalog you carry and get a short video of an AI assistant answering real product questions from it, with the page behind each answer. Free.",
    keywords: [
      "ai product knowledge assistant",
      "ai for technical sales",
      "ai for manufacturers reps",
      "ai catalog search",
      "product catalog question answering",
      "engineering knowledge base ai",
    ],
    intro:
      "It can get an answer wrong. That is why every answer comes with its page, so your team can check it before it goes to a customer. It does not replace an engineer's review of a design.",
    sections: [
      {
        heading: "What happens to the catalog you send",
        body: [
          "We use it to make your sample, and we don't show it to other companies. We keep it in SIRA's Google Drive. Its pages are read by Claude, an AI made by Anthropic.",
          "If you decide not to go ahead, we delete it. Please send a catalog you have permission to use, and nothing marked confidential. Many manufacturers limit business use of their catalogs, which is why we ask you to confirm in writing.",
        ],
      },
      {
        heading: "Who builds it",
        body: [
          "SIRA is run by Julio Aira, a licensed Professional Engineer. The person you talk to is the person who builds it. Engineering Brain is a new offer, and the free sample is what is open now.",
        ],
      },
    ],
    features: [
      "One catalog you choose, up to about 100 pages",
      "A few questions your customers really ask",
      "Every answer checked against the page before we record",
      "Your catalog deleted if you decide not to go ahead",
    ],
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

/** Launched offers in a family, in listing order. */
export function getServicesByFamily(family: FamilySlug): Service[] {
  return services.filter((s) => s.family === family);
}

export function getPlannedByFamily(family: FamilySlug): PlannedOffer[] {
  return plannedOffers.filter((o) => o.family === family);
}
