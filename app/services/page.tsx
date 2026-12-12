import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SiteShell from "@/components/site/SiteShell";
import { ButtonLink, CheckList, Container, PageHero, SectionTitle } from "@/components/site/ui";
import { CtaBand } from "@/components/site/blocks";
import { pilotPriceLabel, services, squadPriceLabel } from "@/lib/content";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Website revamps, web and mobile apps, AI agents for WhatsApp, workflow automation, dashboards and AI product photoshoots. Fixed-price pilots for companies in the UAE, UK and beyond.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Services"
        title="Everything it takes to win and keep customers online."
        intro="Six services, one senior team. Start with what costs you most, prove it with a pilot, then add the rest."
      >
        <nav aria-label="Services on this page" className="mt-9 flex flex-wrap gap-2.5">
          {services.map((s) => (
            <a
              key={s.slug}
              href={`#${s.slug}`}
              className="inline-flex min-h-[44px] items-center rounded-full border border-slate-300 bg-white px-[18px] text-[15px] font-semibold text-ink transition-colors hover:border-brand-300 hover:bg-brand-50"
            >
              {s.title.replace(" and platform revamps", " revamps").replace(" and chatbots", "")}
            </a>
          ))}
        </nav>
      </PageHero>

      {services.map((s, i) => (
        <section key={s.slug} id={s.slug} className={cn("border-b border-line", i % 2 === 1 && "bg-surface")}>
          <Container className="flex flex-wrap gap-12 py-20 md:py-[88px]">
            <div className="min-w-0 flex-[1_1_480px]">
              <div className="flex items-center gap-4">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand">
                  <s.icon size={24} strokeWidth={1.8} aria-hidden />
                </span>
                <span className="text-[15px] font-extrabold text-brand">{s.number}</span>
              </div>
              <h2 className="mt-5 text-[clamp(28px,3vw,38px)] font-extrabold leading-[1.15] tracking-[-0.025em] text-ink">{s.title}</h2>
              <p className="mt-4 text-[17px] leading-[1.7] text-muted">{s.long}</p>
              <p className="mt-5 text-[17px] font-semibold leading-relaxed text-ink">{s.outcome}</p>
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
                <p className="inline-flex rounded-[10px] bg-brand-50 px-3.5 py-2.5 text-[15px] font-semibold text-brand-dark">
                  Typical pilot: {s.pilot}
                </p>
                <Link
                  href={`/contact?service=${s.slug}`}
                  className="inline-flex min-h-[44px] items-center gap-2 font-bold text-brand hover:text-brand-dark"
                >
                  Get a free audit for this <ArrowRight size={18} aria-hidden />
                </Link>
              </div>
            </div>
            <div className="min-w-0 flex-[1_1_400px] self-start overflow-hidden rounded-2xl border border-line bg-white">
              <div className="relative aspect-[16/9]">
                <Image src={s.image.src} alt={s.image.alt} fill sizes="(max-width: 768px) 100vw, 520px" className="object-cover" />
              </div>
              <div className="p-7">
                <p className="mb-[18px] text-[13px] font-bold tracking-[0.08em] text-muted">WHAT YOU GET</p>
                <CheckList items={s.includes} />
              </div>
            </div>
          </Container>
        </section>
      ))}

      {/* Engagement models */}
      <section className="bg-navy">
        <Container className="py-24 md:py-[104px]">
          <SectionTitle
            dark
            eyebrow="How to start"
            title="Three ways to work with us."
            intro="Every price fixed and agreed in writing first. No hourly billing."
            className="mb-12"
          />
          <div className="grid items-stretch gap-5 [grid-template-columns:repeat(auto-fit,minmax(280px,1fr))]">
            <Plan
              name="Free audit"
              price="Free"
              text="A 15-minute walkthrough of what's costing you customers. You keep the findings."
              cta="Request an audit"
            />
            <Plan
              featured
              name="Pilot"
              price={pilotPriceLabel()}
              text="Two to three weeks, one deliverable, one fixed price."
              cta="Start with a pilot"
            />
            <Plan
              name="Dedicated squad"
              price={squadPriceLabel()}
              suffix={squadPriceLabel() !== "Monthly" ? " / month" : ""}
              text="A senior team shipping weekly, with one point of contact."
              cta="Talk to us"
            />
          </div>
        </Container>
      </section>

      <CtaBand
        title="Not sure which service you need?"
        text="Start with the free audit. We'll tell you what to fix first."
      />
    </SiteShell>
  );
}

function Plan({
  name,
  price,
  suffix = "",
  text,
  cta,
  featured = false,
}: {
  name: string;
  price: string;
  suffix?: string;
  text: string;
  cta: string;
  featured?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-[18px] rounded-[18px] p-8",
        featured ? "border-2 border-brand-400 bg-navy-deep" : "border border-navy-line bg-navy-card"
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <p className="text-[15px] font-bold text-brand-300">{name}</p>
        {featured && (
          <span className="rounded-full bg-brand-300 px-2.5 py-1 text-xs font-bold text-ink">Recommended start</span>
        )}
      </div>
      <p className="text-[38px] font-extrabold leading-tight tracking-[-0.03em] text-white">
        {price}
        {suffix && <span className="text-lg font-semibold text-slate-300">{suffix}</span>}
      </p>
      <p className="text-base leading-[1.65] text-slate-300">{text}</p>
      <div className="mt-auto pt-2">
        <ButtonLink href="/contact" variant={featured ? "primary" : "ghost-light"} className="w-full">
          {cta}
        </ButtonLink>
      </div>
    </div>
  );
}
