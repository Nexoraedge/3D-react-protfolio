import React, { useEffect, useState } from 'react';

const AUDIT_EMAIL_URL =
  'mailto:hardikjain2030@gmail.com?subject=10-Min%20Audit%20%E2%80%94%20Production%20Rescue';
const EMAIL_DIRECT_URL = 'mailto:hardikjain2030@gmail.com';
const X_URL = 'https://x.com/DhoniAi';
const GITHUB_URL = 'https://github.com/Nexoraedge';

const detectIndianVisitor = () => {
  if (typeof window === 'undefined') return false;
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    if (tz === 'Asia/Kolkata' || tz === 'Asia/Calcutta') return true;
    const langs = navigator.languages?.length
      ? navigator.languages
      : [navigator.language || ''];
    return langs.some((lang) => /-IN\b/i.test(lang));
  } catch {
    return false;
  }
};

const getRescueTiers = (isIndia) => [
  {
    title: '48-Hour Blocker Diagnostic',
    price: isIndia ? '₹2,100' : '$20',
    subtitle: '48-hour turnaround · If I can’t pinpoint it, you don’t pay',
    bestFor:
      'Founders who want a low-risk way to diagnose the root cause and get a clear fix plan first.',
    points: [
      'Full written root-cause diagnostic report for your codebase',
      'Pinpoint failing Supabase RLS, auth loops, or webhook errors',
      'Clear step-by-step fix plan (or quick patch for 1 small blocker)',
      'Zero upfront risk — only pay once the problem is clearly diagnosed',
    ],
    featured: false,
  },
  {
    title: '5-Day Production Rescue Sprint',
    price: isIndia ? '₹10,000–₹15,000' : '$120–$180',
    subtitle: '5 business days · If I can’t fix it, you don’t pay',
    bestFor:
      'Founders stuck with Lovable, Bolt.new, Cursor, or Replit builds that need to go live this week.',
    points: [
      'Fix up to 3 critical production blockers in 5 business days',
      'Supabase Row-Level Security (RLS), Auth loops & Edge Functions',
      'Stripe, Razorpay, or PhonePe checkout & webhook database sync',
      'Gemini/OpenAI API timeouts & Vercel production build errors',
    ],
    featured: true,
  },
];

const getSprintSteps = (isIndia) => [
  {
    step: '01',
    title: 'Step 1: 10-Min Audit',
    description:
      'Share your error log, Loom video, or repo. I review your repo/Loom and reply within 4 hours (same day) with a clear fix plan.',
  },
  {
    step: '02',
    title: 'Step 2: Pick Diagnostic or Sprint',
    description: isIndia
      ? 'Start with a ₹2,100 diagnostic to pinpoint the problem, book the ₹10,000–₹15,000 sprint to fix it, or request a custom quote for larger work.'
      : 'Start with a $20 diagnostic to pinpoint the problem, book the $120–$180 sprint to fix it, or request a custom quote for larger work.',
  },
  {
    step: '03',
    title: 'Step 3: Live Verification & Pay',
    description:
      'Test the live checkout, auth, and database on staging or production first. If I can’t fix it, you don’t pay.',
  },
];

const PRODUCTION_PROOF = [
  {
    title: 'PropDesk',
    tag: 'thepropdesk.in',
    href: 'https://thepropdesk.in',
    plumbing: 'Supabase Auth, Row-Level Security (RLS), and live PhonePe payment webhooks',
    rest: 'powering a B2B real estate CRM with smart property matching and WhatsApp PDF sharing.',
  },
  {
    title: 'Ayuniv',
    tag: 'ecommerce-psi-mauve-21.vercel.app',
    href: 'https://ecommerce-psi-mauve-21.vercel.app/about',
    plumbing: 'Supabase database, Gemini AI API integration, and Cashfree payment gateway webhooks',
    rest: 'for a full-stack Next.js & TypeScript e-commerce platform.',
  },
  {
    title: 'TypePilot',
    tag: 'gettypepilot.com',
    href: 'https://gettypepilot.com',
    plumbing: 'Supabase Auth/DB, Next.js App Router, and TypeScript API workflows',
    rest: 'behind an AI writing and keyboard assistant.',
  },
  {
    title: 'Tone Genie',
    tag: 'tone-genie.vercel.app',
    href: 'https://tone-genie.vercel.app/',
    plumbing: 'Google Gemini API, Firebase auth/storage, and Chrome Extension messaging',
    rest: 'for real-time AI text enhancement across browser tabs.',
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

const Rescue = ({ onNavigate }) => {
  const [isIndia, setIsIndia] = useState(detectIndianVisitor);

  useEffect(() => {
    document.title =
      '5-Day Production Rescue Sprint | Hardik Jain (Next.js, Supabase & Payments)';
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Stuck on broken Supabase RLS, Stripe/Razorpay webhooks, or AI-generated code? Start with a 48-hour diagnostic or get production-ready in 5 days. If I can’t fix it, you don’t pay.'
      );
    }
  }, []);

  const handleNav = (e, to) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(to);
    }
  };

  const rescueTiers = getRescueTiers(isIndia);
  const sprintSteps = getSprintSteps(isIndia);
  const diagnosticLabel = isIndia ? '₹2,100' : '$20';

  return (
    <div className="min-h-screen bg-[#0F0F0F] text-[#FAFAFA] antialiased selection:bg-[#D4AF37]/20 selection:text-[#FAFAFA]">
      <div className="mx-auto max-w-4xl px-6 py-16">
        {/* Top Bar */}
        <header className="flex items-center justify-between border-b border-[#262626] pb-6">
          <a
            href="/"
            onClick={(e) => handleNav(e, '/')}
            className="text-sm font-semibold tracking-tight text-[#FAFAFA] transition-colors hover:text-[#D4AF37]"
          >
            Hardik Jain
          </a>

          <div className="flex items-center gap-4">
            <a
              href="/agency"
              onClick={(e) => handleNav(e, '/agency')}
              className="hidden text-xs font-medium text-[#A1A1AA] transition-colors hover:text-[#FAFAFA] sm:inline-block"
            >
              For Agencies
            </a>

            <a
              href={AUDIT_EMAIL_URL}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#D4AF37] px-3.5 py-1.5 text-xs font-medium text-[#D4AF37] transition-colors hover:bg-[#D4AF37] hover:text-[#0F0F0F]"
            >
              Book a 10-Min Audit
            </a>
          </div>
        </header>

        <main className="space-y-20 pt-14">
          {/* Hero Section */}
          <section className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#161616] px-3.5 py-1 text-xs font-medium text-[#D4AF37]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />
              Available for 2 Rescue Sprints this week · If I can’t fix it, you
              don’t pay
            </div>

            <h1 className="text-3xl font-semibold leading-tight tracking-tight text-[#FAFAFA] sm:text-5xl sm:leading-[1.12]">
              Your AI-built app is 80% done. I’ll fix the last 20% and get it
              live in 5 days.
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
              I help founders fix broken Supabase auth/RLS, failing
              Stripe/Razorpay/PhonePe webhooks, and Vercel deployment
              blockers—with zero upfront risk. Start with a {diagnosticLabel}{' '}
              48-hour diagnostic or book the full 5-day sprint.
            </p>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
              <a
                href={AUDIT_EMAIL_URL}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#D4AF37] px-5 py-3 text-sm font-semibold text-[#0F0F0F] transition-colors hover:bg-[#c39f2f]"
              >
                Book 10-Min Audit
                <ArrowUpRightIcon />
              </a>

              <a
                href="#proof"
                className="inline-flex items-center justify-center rounded-md border border-[#262626] bg-[#161616] px-5 py-3 text-sm font-medium text-[#FAFAFA] transition-colors hover:border-[#A1A1AA]/50"
              >
                See Production Proof
              </a>
            </div>
          </section>

          {/* Rescue Options */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A1A1AA]">
                Rescue Options
              </h2>

              <div
                role="group"
                aria-label="Currency selector"
                className="inline-flex rounded-md border border-[#262626] bg-[#161616] p-0.5 text-xs"
              >
                <button
                  type="button"
                  onClick={() => setIsIndia(false)}
                  className={`cursor-pointer rounded px-2.5 py-1 font-medium transition-colors ${
                    !isIndia
                      ? 'bg-[#D4AF37] text-[#0F0F0F]'
                      : 'text-[#A1A1AA] hover:text-[#FAFAFA]'
                  }`}
                >
                  USD ($)
                </button>
                <button
                  type="button"
                  onClick={() => setIsIndia(true)}
                  className={`cursor-pointer rounded px-2.5 py-1 font-medium transition-colors ${
                    isIndia
                      ? 'bg-[#D4AF37] text-[#0F0F0F]'
                      : 'text-[#A1A1AA] hover:text-[#FAFAFA]'
                  }`}
                >
                  INR (₹)
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {rescueTiers.map((tier) => (
                <article
                  key={tier.title}
                  className={`flex flex-col justify-between rounded-xl border bg-[#161616] p-7 ${
                    tier.featured ? 'border-[#D4AF37]/50' : 'border-[#262626]'
                  }`}
                >
                  <div className="space-y-5">
                    <div className="space-y-2">
                      <h3 className="text-xl font-semibold tracking-tight text-[#FAFAFA]">
                        {tier.title}
                      </h3>
                      <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                        <span className="text-2xl font-semibold text-[#D4AF37]">
                          {tier.price}
                        </span>
                        <span className="text-xs text-[#A1A1AA]">
                          | {tier.subtitle}
                        </span>
                      </div>
                    </div>

                    <p className="border-t border-[#262626] pt-4 text-sm leading-relaxed text-[#A1A1AA]">
                      <span className="font-medium text-[#FAFAFA]">
                        Best for:{' '}
                      </span>
                      {tier.bestFor}
                    </p>

                    <ul className="space-y-3 pt-1">
                      {tier.points.map((point) => (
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

            <p className="text-xs text-[#A1A1AA]">
              Need a larger rebuild, full-feature build, or ongoing fixes?{' '}
              <a
                href={AUDIT_EMAIL_URL}
                className="font-medium text-[#D4AF37] underline-offset-4 hover:underline"
              >
                Request a customized quote
              </a>{' '}
              based on your scope.
            </p>
          </section>

          {/* How It Works */}
          <section className="space-y-6">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A1A1AA]">
              How the Rescue Works
            </h2>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {sprintSteps.map((item) => (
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

            <p className="text-xs text-[#A1A1AA]">
              Need a larger rebuild, full-feature build, or ongoing fixes?{' '}
              <a
                href={AUDIT_EMAIL_URL}
                className="font-medium text-[#D4AF37] underline-offset-4 hover:underline"
              >
                Request a customized quote
              </a>{' '}
              based on your scope.
            </p>
          </section>

          {/* Production Proof */}
          <section id="proof" className="space-y-6">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A1A1AA]">
              Production Proof
            </h2>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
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
                      <strong className="font-medium text-[#FAFAFA]">
                        {item.plumbing}
                      </strong>{' '}
                      {item.rest}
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
                Stuck on a bug right now?
              </h2>
              <p className="text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                Send me a 60-second Loom or your error screenshot. No sales
                pitch—I’ll tell you straight if it’s a quick fix. If I can’t fix
                it, you don’t pay.
              </p>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center">
                <a
                  href={AUDIT_EMAIL_URL}
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-[#D4AF37] px-5 py-2.5 text-sm font-semibold text-[#0F0F0F] transition-colors hover:bg-[#c39f2f]"
                >
                  Book 10-Min Audit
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
};

export default Rescue;
