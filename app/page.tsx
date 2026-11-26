import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SiteShell from "@/components/site/SiteShell";
import { ButtonLink, Container, Eyebrow, SectionTitle } from "@/components/site/ui";
import { AuditCard, ChatDemo, CtaBand, PhotoSet, RiskReversal } from "@/components/site/blocks";
import Faq from "@/components/site/Faq";
import { siteConfig } from "@/lib/config";
import { faqs, industries, leaks, process, reasons, services } from "@/lib/content";

export default function Home() {
  return (
    <SiteShell>
      {/* Hero */}
      <section className="border-b border-line bg-surface">
        <Container className="flex flex-wrap items-center gap-14 pb-20 pt-32 md:pb-24 md:pt-40">
          <div className="min-w-0 flex-[1_1_520px]">
            <p className="mb-5 inline-flex items-center rounded-full border border-brand-200 bg-brand-50 px-3.5 py-1.5 text-sm font-semibold text-brand-dark">
              AI and software studio for the UAE, UK and beyond
            </p>
            <h1 className="text-[clamp(40px,5.6vw,68px)] font-extrabold leading-[1.04] tracking-[-0.035em] text-ink">
              More customers from the traffic you already have.
            </h1>
            <p className="mt-6 max-w-[580px] text-[19px] leading-relaxed text-muted">
              We find where your website, WhatsApp and ads are losing buyers, then rebuild the systems behind them: websites, apps, AI agents and automation, built by one senior team.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="/contact" arrow>
                Get my free website audit
              </ButtonLink>
              <ButtonLink href="/services" variant="outline">
                See what we build
              </ButtonLink>
            </div>
            <RiskReversal className="mt-8" />
          </div>
          <div className="w-full min-w-0 max-w-[480px] flex-[1_1_400px]">
            <AuditCard />
          </div>
        </Container>
      </section>

      {/* Industries strip */}
      <section aria-label="Industries we serve" className="border-b border-line">
        <Container className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 py-7">
          <p className="text-sm font-semibold text-muted">Built for teams in</p>
          <div className="flex flex-wrap gap-x-10 gap-y-3 text-base font-bold text-slate-700">
            <span>E-commerce</span>
            <span>Clinics</span>
            <span>Real estate</span>
            <span>Restaurants</span>
            <span>Professional services</span>
          </div>
        </Container>
      </section>

      {/* The problem */}
      <section>
        <Container className="py-24 md:py-[104px]">
          <SectionTitle
            eyebrow="Where sales go missing"
            title="Most lost customers leave without a trace."
            intro="They don't complain. They just buy somewhere else. These are the three leaks we find most often, and the audit shows you which ones are costing you."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {leaks.map((l, i) => (
              <div key={l.title} className="rounded-2xl border border-line bg-white p-7">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-red-50 text-sm font-extrabold text-red-700">
                  {i + 1}
                </span>
                <h3 className="mt-5 text-xl font-bold text-ink">{l.title}</h3>
                <p className="mt-3 text-[15px] leading-[1.65] text-muted">{l.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 rounded-2xl bg-brand-50 px-7 py-6">
            <p className="flex-[1_1_420px] text-[17px] font-semibold text-ink">
              Not sure which one is hurting you? That&apos;s exactly what the free audit is for.
            </p>
            <Link href="/contact" className="inline-flex min-h-[44px] items-center gap-2 font-bold text-brand hover:text-brand-dark">
              Request your audit <ArrowRight size={18} aria-hidden />
            </Link>
          </div>
        </Container>
      </section>

      {/* Services */}
      <section className="border-t border-line bg-surface">
        <Container className="py-24 md:py-[104px]">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <SectionTitle eyebrow="What we build" title="Complete systems, not quick fixes." className="max-w-[640px]" />
            <Link href="/services" className="inline-flex min-h-[44px] items-center gap-2 text-base font-bold text-brand hover:text-brand-dark">
              All services <ArrowRight size={18} aria-hidden />
            </Link>
          </div>
          <div className="grid gap-5 [grid-template-columns:repeat(auto-fit,minmax(300px,1fr))]">
            {services.map((s) => (
              <Link
                key={s.slug}
                href={`/services#${s.slug}`}
                className="group flex flex-col gap-4 rounded-2xl border border-line bg-white p-7 transition duration-150 hover:-translate-y-0.5 hover:border-brand-300"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand">
                  <s.icon size={24} strokeWidth={1.8} aria-hidden />
                </span>
                <span className="text-xl font-bold text-ink">{s.title}</span>
                <span className="text-[15px] leading-[1.65] text-muted">{s.short}</span>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-1 text-sm font-bold text-brand">
                  Learn more <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" aria-hidden />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Process */}
      <section className="bg-navy">
        <Container className="py-24 md:py-[104px]">
          <SectionTitle
            dark
            eyebrow="How we work"
            title="Start free. Pay only once you've seen the value."
            intro="Every engagement follows the same three steps, so you never commit to more than you've already seen working."
            className="mb-14"
          />
          <ol className="grid gap-5 [grid-template-columns:repeat(auto-fit,minmax(280px,1fr))]">
            {process.map((p) => (
              <li key={p.step} className="rounded-2xl border border-navy-line bg-navy-card p-8">
                <p className="text-[44px] font-extrabold tracking-[-0.03em] text-brand-400">{p.step}</p>
                <h3 className="mb-2.5 mt-5 text-[22px] font-bold text-white">{p.title}</h3>
                <p className="text-base leading-[1.65] text-slate-300">{p.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-12">
            <ButtonLink href="/contact" arrow>
              Start with a free audit
            </ButtonLink>
          </div>
        </Container>
      </section>

      {/* AI showcase */}
      <section>
        <Container className="py-24 md:py-[104px]">
          <SectionTitle
            eyebrow="AI that does real work"
            title="Built into the channels your customers already use."
            className="mb-12"
          />
          <div className="flex flex-wrap gap-5">
            <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-5 rounded-[20px] border border-line bg-surface p-7">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-lg font-bold text-ink">Buyer agent on WhatsApp</h3>
                <span className="rounded-full border border-line bg-white px-2.5 py-1 text-xs font-bold text-muted">Example</span>
              </div>
              <ChatDemo />
              <p className="text-[15px] leading-relaxed text-muted">
                Answers in seconds, qualifies the buyer and books the viewing in English or Arabic, then hands your team a summary. At 3 am as well as 3 pm.
              </p>
            </div>
            <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-5 rounded-[20px] border border-line bg-surface p-7">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-lg font-bold text-ink">AI product photoshoot</h3>
                <span className="rounded-full border border-line bg-white px-2.5 py-1 text-xs font-bold text-muted">From one packshot</span>
              </div>
              <PhotoSet />
              <p className="text-[15px] leading-relaxed text-muted">
                New scenes, angles and seasonal sets every month from the photos you already have, sized for every placement. No studio, no models, no waiting.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Why us */}
      <section className="border-y border-line bg-surface">
        <Container className="flex flex-wrap gap-12 py-24 md:py-[104px]">
          <div className="min-w-0 flex-[1_1_340px]">
            <SectionTitle
              eyebrow={`Why ${siteConfig.name}`}
              title="Working with us is low-risk by design."
              intro="Most agencies ask you to commit before you've seen anything. We do the opposite."
            />
            <div className="mt-8">
              <ButtonLink href="/about" variant="outline">
                How we operate
              </ButtonLink>
            </div>
          </div>
          <div className="grid min-w-0 flex-[2_1_560px] gap-5 sm:grid-cols-2">
            {reasons.map((r) => (
              <div key={r.title} className="rounded-2xl border border-line bg-white p-7">
                <h3 className="text-lg font-bold text-ink">{r.title}</h3>
                <p className="mt-2.5 text-[15px] leading-[1.65] text-muted">{r.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Industries */}
      <section>
        <Container className="py-24 md:py-[104px]">
          <SectionTitle eyebrow="Who we work with" title="We know where each industry loses customers." className="mb-12" />
          <div className="grid gap-5 [grid-template-columns:repeat(auto-fit,minmax(250px,1fr))]">
            {industries.map((ind) => (
              <div key={ind.title} className="rounded-2xl border border-line bg-white p-7">
                <h3 className="mb-2.5 text-[19px] font-bold text-ink">{ind.title}</h3>
                <p className="text-[15px] leading-[1.65] text-muted">{ind.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section className="border-t border-line bg-surface">
        <Container className="flex flex-wrap gap-12 py-24 md:py-[104px]">
          <div className="min-w-0 flex-[1_1_320px]">
            <Eyebrow>Questions</Eyebrow>
            <h2 className="text-[clamp(30px,3.6vw,46px)] font-extrabold leading-[1.1] tracking-[-0.03em] text-ink">
              Before you get in touch.
            </h2>
            <p className="mt-5 text-[17px] leading-relaxed text-muted">
              Anything else?{" "}
              <Link href="/contact" className="font-bold text-brand hover:text-brand-dark">
                Send us a message
              </Link>{" "}
              and we&apos;ll answer it directly.
            </p>
          </div>
          <div className="min-w-0 flex-[2_1_560px]">
            <Faq items={faqs} />
          </div>
        </Container>
      </section>

      <CtaBand />
    </SiteShell>
  );
}
