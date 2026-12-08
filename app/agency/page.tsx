import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "White-Label Agency Partner | Hardik Jain (Next.js, TypeScript & Supabase)",
  description:
    "Silent white-label Next.js, TypeScript, and Supabase engineering partner for UI/UX and branding agencies in the US, UK, UAE, and Australia.",
};

const AGENCY_EMAIL_URL =
  "mailto:hardikjain2030@gmail.com?subject=White-Label%20Agency%20Partnership%20Inquiry";
const EMAIL_DIRECT_URL = "mailto:hardikjain2030@gmail.com";
const X_URL = "https://x.com/DhoniAi";
const GITHUB_URL = "https://github.com/Nexoraedge";

interface Capability {
  readonly title: string;
  readonly price: string;
  readonly subtitle: string;
  readonly bestFor: string;
  readonly points: readonly string[];
  readonly featured?: boolean;
}

interface AgencyStep {
  readonly step: string;
  readonly title: string;
  readonly description: string;
}

interface ProofItem {
  readonly title: string;
  readonly tag: string;
  readonly href: string;
  readonly description: string;
}

const AGENCY_CAPABILITIES: readonly Capability[] = [
  {
    title: "Full-Stack Production Builds",
    price: "Custom / Per-Build",
    subtitle: "2–3 week turnaround",
    bestFor:
      "US, UK, UAE & Australian UI/UX and branding agencies needing a silent backend/full-stack dev.",
    points: [
      "Figma-to-production Next.js, TypeScript & Tailwind CSS web apps",
      "Supabase Auth, Row-Level Security (RLS) & PostgreSQL schemas",
      "Custom client portals, SaaS MVPs & internal AI dashboards",
      "Responsive, fast-loading builds engineered for real traffic",
    ],
    featured: true,
  },
  {
    title: "Automations, Payments & Handoff",
    price: "Dedicated Partner",
    subtitle: "White-label & NDA-ready",
    bestFor:
      "Agencies looking for reliable, repeatable engineering capacity without full-time overhead.",
    points: [
      "Stripe, Razorpay, Cashfree & PhonePe checkout + webhook sync",
      "Zoho Inventory/Books & third-party API / Gemini AI integrations",
      "Clean Git handoff, documented repos & zero client poaching",
      "Clear milestone billing and async Slack/Loom progress updates",
    ],
    featured: false,
  },
];

const AGENCY_STEPS: readonly AgencyStep[] = [
  {
    step: "01",
    title: "Step 1: Figma & Scope Review",
    description:
      "Send your Figma file, Loom walkthrough, or client brief. I reply with a clear build timeline and fixed milestone quote.",
  },
  {
    step: "02",
    title: "Step 2: Silent Async Build",
    description:
      "I build in Next.js, TypeScript, and Supabase behind the scenes—with daily async Loom updates and reliable overlap hours for US, UK, UAE & AU teams.",
  },
  {
    step: "03",
    title: "Step 3: Clean Git Handoff",
    description:
      "Production deployment, clean repository handoff, and zero client poaching. Your agency keeps full ownership of the client.",
  },
];

const PRODUCTION_PROOF: readonly ProofItem[] = [
  {
    title: "PropDesk",
    tag: "thepropdesk.in",
    href: "https://thepropdesk.in",
    description:
      "B2B real estate CRM built with Next.js, Supabase Auth/DB, smart property matching, WhatsApp PDF sharing, and live PhonePe checkout.",
  },
  {
    title: "Ayuniv",
    tag: "AI E-Commerce · Cashfree",
    href: "https://ecommerce-psi-mauve-21.vercel.app/about",
    description:
      "Full-stack wellness e-commerce platform built with Next.js, TypeScript, Supabase, Gemini AI integration, and secure Cashfree payment gateway.",
  },
  {
    title: "Agrawal Properties",
    tag: "agrawalpropertys.com",
    href: "https://agrawalpropertys.com",
    description:
      "Real estate agency platform & custom property management system built with Next.js, TypeScript, Tailwind CSS, and Supabase.",
  },
  {
    title: "Parshwanath Caterers",
    tag: "parshwanathcaterers.in",
    href: "https://parshwanathcaterers.in",
    description:
      "Luxury catering & hospitality web platform with curated multi-cuisine menus, event showcase, and streamlined client inquiry workflows.",
  },
  {
    title: "TypePilot",
    tag: "gettypepilot.com",
    href: "https://gettypepilot.com",
    description:
      "AI writing & keyboard assistant platform built with Next.js, TypeScript, Tailwind CSS, and Supabase.",
  },
  {
    title: "Tone Genie",
    tag: "tone-genie.vercel.app",
    href: "https://tone-genie.vercel.app/",
    description:
      "Published AI-powered browser extension and web app using Google Generative AI and Firebase for real-time text enhancement.",
  },
];

function CheckIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]"
    >
      <path
        d="M16.25 5.625L8.125 13.75L4.375 10"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrowUpRightIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      className="h-4 w-4 shrink-0"
    >
      <path
        d="M5.833 14.167L14.167 5.833M14.167 5.833H7.5M14.167 5.833V12.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function AgencyPage() {
  return (
    <div className="min-h-screen bg-[#0F0F0F] text-[#FAFAFA] antialiased selection:bg-[#D4AF37]/20 selection:text-[#FAFAFA]">
      <div className="mx-auto max-w-4xl px-6 py-16">
        {/* Top Bar */}
        <header className="flex items-center justify-between border-b border-[#262626] pb-6">
          <Link
            href="/"
            className="text-sm font-semibold tracking-tight text-[#FAFAFA] transition-colors hover:text-[#D4AF37]"
          >
            Hardik Jain
          </Link>

          <div className="flex items-center gap-4">
            <Link
              href="/rescue"
              className="hidden text-xs font-medium text-[#A1A1AA] transition-colors hover:text-[#FAFAFA] sm:inline-block"
            >
              5-Day Rescue Sprint
            </Link>

            <a
              href={AGENCY_EMAIL_URL}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#D4AF37] px-3.5 py-1.5 text-xs font-medium text-[#D4AF37] transition-colors hover:bg-[#D4AF37] hover:text-[#0F0F0F]"
            >
              Discuss a Build
            </a>
          </div>
        </header>

        <main className="space-y-20 pt-14">
          {/* Hero Section */}
          <section className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#161616] px-3.5 py-1 text-xs font-medium text-[#D4AF37]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />
              White-Label Engineering Partner · 2–3 Week Turnaround
            </div>

            <h1 className="text-3xl font-semibold leading-tight tracking-tight text-[#FAFAFA] sm:text-5xl sm:leading-[1.12]">
              Your silent Next.js &amp; Supabase engineering partner behind the
              scenes.
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
              I partner with US, UK, UAE, and Australian UI/UX and branding
              agencies to turn Figma designs into production Next.js,
              TypeScript, and Supabase web apps—with clean Git handoff and zero
              client poaching.
            </p>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
              <a
                href={AGENCY_EMAIL_URL}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#D4AF37] px-5 py-3 text-sm font-semibold text-[#0F0F0F] transition-colors hover:bg-[#c39f2f]"
              >
                Send Figma / Project Brief
                <ArrowUpRightIcon />
              </a>

              <a
                href="#proof"
                className="inline-flex items-center justify-center rounded-md border border-[#262626] bg-[#161616] px-5 py-3 text-sm font-medium text-[#FAFAFA] transition-colors hover:border-[#A1A1AA]/50"
              >
                See Live Client Work
              </a>
            </div>
          </section>

          {/* Capabilities */}
          <section className="space-y-6">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {AGENCY_CAPABILITIES.map((cap) => (
                <article
                  key={cap.title}
                  className={`flex flex-col justify-between rounded-xl border bg-[#161616] p-7 ${
                    cap.featured ? "border-[#D4AF37]/50" : "border-[#262626]"
                  }`}
                >
                  <div className="space-y-5">
                    <div className="space-y-2">
                      <h2 className="text-xl font-semibold tracking-tight text-[#FAFAFA]">
                        {cap.title}
                      </h2>
                      <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                        <span className="text-2xl font-semibold text-[#D4AF37]">
                          {cap.price}
                        </span>
                        <span className="text-xs text-[#A1A1AA]">
                          | {cap.subtitle}
                        </span>
                      </div>
                    </div>

                    <p className="border-t border-[#262626] pt-4 text-sm leading-relaxed text-[#A1A1AA]">
                      <span className="font-medium text-[#FAFAFA]">
                        Best for:{" "}
                      </span>
                      {cap.bestFor}
                    </p>

                    <ul className="space-y-3 pt-1">
                      {cap.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[#FAFAFA]/90"
                        >
                          <CheckIcon />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* How Collaboration Works */}
          <section className="space-y-6">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A1A1AA]">
              How Agency Collaboration Works
            </h2>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {AGENCY_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-xl border border-[#262626] bg-[#161616] p-6"
                >
                  <span className="inline-block font-mono text-xs font-medium text-[#D4AF37]">
                    {item.step}
                  </span>
                  <h3 className="mt-3 text-base font-semibold text-[#FAFAFA]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Production Proof */}
          <section id="proof" className="space-y-6">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A1A1AA]">
              Production Proof
            </h2>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {PRODUCTION_PROOF.map((item) => (
                <a
                  key={item.title}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-xl border border-[#262626] bg-[#161616] p-6 transition-colors hover:border-[#D4AF37]/60"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-semibold text-[#FAFAFA] transition-colors group-hover:text-[#D4AF37]">
                        {item.title}
                      </h3>
                      <span className="text-[#D4AF37] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        <ArrowUpRightIcon />
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-xs text-[#D4AF37]">
                      {item.tag}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                      {item.description}
                    </p>
                  </div>
                </a>
              ))}
            </div>

            <div>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#A1A1AA] transition-colors hover:text-[#D4AF37]"
              >
                View code &amp; repositories on GitHub →
              </a>
            </div>
          </section>

          {/* Bottom CTA Box */}
          <section className="rounded-xl border border-[#262626] bg-[#161616] p-8 sm:p-10">
            <div className="max-w-2xl space-y-4">
              <h2 className="text-2xl font-semibold tracking-tight text-[#FAFAFA]">
                Have a client build coming up?
              </h2>
              <p className="text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                Send your Figma link or scope summary. I’ll give you a straight
                timeline, architecture plan, and milestone quote within 24
                hours.
              </p>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center">
                <a
                  href={AGENCY_EMAIL_URL}
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-[#D4AF37] px-5 py-2.5 text-sm font-semibold text-[#0F0F0F] transition-colors hover:bg-[#c39f2f]"
                >
                  Send Project Brief
                  <ArrowUpRightIcon />
                </a>

                <a
                  href={X_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-md border border-[#262626] bg-[#0F0F0F] px-5 py-2.5 text-sm font-medium text-[#FAFAFA] transition-colors hover:border-[#D4AF37]/60 hover:text-[#D4AF37]"
                >
                  DM on X (@DhoniAi)
                  <ArrowUpRightIcon />
                </a>

                <a
                  href={EMAIL_DIRECT_URL}
                  className="inline-flex items-center justify-center rounded-md border border-[#262626] bg-[#0F0F0F] px-5 py-2.5 text-sm font-medium text-[#A1A1AA] transition-colors hover:border-[#D4AF37]/60 hover:text-[#FAFAFA]"
                >
                  hardikjain2030@gmail.com
                </a>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
