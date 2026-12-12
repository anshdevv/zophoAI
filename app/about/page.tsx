import type { Metadata } from "next";
import Image from "next/image";
import SiteShell from "@/components/site/SiteShell";
import { ButtonLink, Container, Eyebrow, PageHero, SectionTitle } from "@/components/site/ui";
import { CtaBand } from "@/components/site/blocks";
import { siteConfig } from "@/lib/config";
import { hours } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description: `${siteConfig.name} is a founder-led AI and software studio. Fixed prices, senior people on your work, and everything we build is yours.`,
  alternates: { canonical: "/about" },
};

const principles = [
  {
    title: "Show the problem before the pitch",
    text: "Every conversation starts with evidence from your own site. No evidence, no pitch.",
  },
  {
    title: "Fixed scope and price to start",
    text: "One deliverable, one price, agreed in writing first.",
  },
  {
    title: "Senior people on your work",
    text: "The person you meet is the person who builds.",
  },
  {
    title: "Built to be handed over",
    text: "You own the code, accounts and docs. Ready to move in-house any time.",
  },
];

export default function AboutPage() {
  const initials = siteConfig.founderName
    .split(/\s+/)
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  const zones = hours.map((h, i) => (i === 0 ? { ...h, city: siteConfig.location } : h));

  return (
    <SiteShell>
      <PageHero
        eyebrow="About"
        title="A small senior team that builds what it sells."
        intro={`${siteConfig.name} is a founder-led AI and software studio. We build websites, systems and AI that bring in revenue.`}
      />

      {/* Founder */}
      <section>
        <Container className="flex flex-wrap gap-14 py-24 md:py-[104px]">
          <div className="min-w-0 flex-[1_1_520px]">
            <Eyebrow>Why we started</Eyebrow>
            <h2 className="text-[clamp(30px,3.4vw,42px)] font-extrabold leading-[1.12] tracking-[-0.03em] text-ink">
              Most businesses don&apos;t need more software. They need the right system, built properly.
            </h2>
            <p className="mt-6 text-[17px] leading-[1.75] text-muted">
              {siteConfig.founderName} kept seeing sites that didn&apos;t convert and AI projects stuck at the demo stage. So we work the other way round: find where customers are lost, build the fix, and stay accountable for the result.
            </p>
            <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-[20px]">
              <Image
                src="/images/team.jpg"
                alt="Three people laughing together while working on laptops"
                fill
                sizes="(max-width: 768px) 100vw, 640px"
                className="object-cover"
              />
            </div>
          </div>

          <figure className="min-w-0 flex-[1_1_360px] self-start rounded-[20px] border border-line bg-surface p-8">
            <blockquote className="text-xl font-semibold leading-[1.55] text-ink">
              &ldquo;If I can&apos;t show you what&apos;s costing you customers, I shouldn&apos;t ask for your budget. That&apos;s why we start with a free audit.&rdquo;
            </blockquote>
            <figcaption className="mt-7 flex items-center gap-4 border-t border-line pt-6">
              <span
                aria-hidden
                className="inline-flex h-12 w-12 flex-none items-center justify-center rounded-xl bg-brand text-base font-extrabold text-white"
              >
                {initials}
              </span>
              <span>
                <span className="block text-base font-bold text-ink">{siteConfig.founderName}</span>
                <span className="block text-[15px] text-muted">{siteConfig.founderTitle}</span>
              </span>
            </figcaption>
          </figure>
        </Container>
      </section>

      {/* Principles */}
      <section className="border-y border-line bg-surface">
        <Container className="py-24 md:py-[104px]">
          <SectionTitle eyebrow="How we operate" title="Four rules we don't bend." className="mb-12" />
          <div className="grid gap-5 [grid-template-columns:repeat(auto-fit,minmax(260px,1fr))]">
            {principles.map((p, i) => (
              <div key={p.title} className="rounded-2xl border border-line bg-white p-8">
                <p className="text-[15px] font-extrabold text-brand">0{i + 1}</p>
                <h3 className="mb-2.5 mt-3.5 text-[21px] font-bold leading-snug text-ink">{p.title}</h3>
                <p className="text-base leading-[1.65] text-muted">{p.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Time zones */}
      <section className="relative isolate overflow-hidden bg-navy">
        <Image src="/images/dubai.jpg" alt="" fill sizes="100vw" className="-z-10 object-cover opacity-50" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-navy/60 via-navy/75 to-navy/95" aria-hidden />
        <Container className="py-24 md:py-[104px]">
          <SectionTitle
            dark
            eyebrow="Working together"
            title="Our day overlaps yours."
            intro={`Based in ${siteConfig.location}, covering the full UAE day and the UK morning.`}
            className="mb-12"
          />
          <div className="grid gap-5 [grid-template-columns:repeat(auto-fit,minmax(240px,1fr))]">
            {zones.map((z) => (
              <div key={z.zone} className="rounded-2xl border border-navy-line bg-navy-card p-7">
                <p className="text-[15px] font-bold text-brand-300">{z.city}</p>
                <p className="mt-1.5 text-[13px] text-slate-400">{z.zone}</p>
                <p className="mt-[18px] text-[30px] font-extrabold tracking-[-0.02em] text-white">{z.time}</p>
              </div>
            ))}
          </div>
          <p className="mt-5 text-sm text-slate-400">London times shown for UK winter (GMT). During UK summer time the overlap is 06:00 – 15:00.</p>
          <div className="mt-10">
            <ButtonLink href="/contact" arrow>
              Book your free audit
            </ButtonLink>
          </div>
        </Container>
      </section>

      <CtaBand title="Let's see if we're a fit." text="The free audit is the quickest way to find out." />
    </SiteShell>
  );
}
