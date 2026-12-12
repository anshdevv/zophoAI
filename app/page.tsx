import Image from "next/image";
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
          <div className="min-w-0 flex-[1_1_480px]">
            <p className="mb-5 inline-flex items-center rounded-full border border-brand-200 bg-brand-50 px-3.5 py-1.5 text-sm font-semibold text-brand-dark">
              AI and software studio for the UAE, UK and beyond
            </p>
            <h1 className="text-[clamp(40px,5.6vw,68px)] font-extrabold leading-[1.04] tracking-[-0.035em] text-ink">
              More customers from the traffic you already have.
            </h1>
            <p className="mt-6 max-w-[520px] text-[19px] leading-relaxed text-muted">
              We find where your website, WhatsApp and ads lose buyers, then build the fix.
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

          <div className="relative w-full min-w-0 max-w-[560px] flex-[1_1_420px] sm:pb-20">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] shadow-[0_30px_60px_-30px_rgba(15,23,42,0.35)]">
              <Image
                src="/images/hero-checkout.jpg"
                alt="Customer paying at a shop counter while the owner uses a tablet"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 560px"
                className="object-cover object-[70%_center]"
              />
            </div>
            <div className="relative z-10 mx-4 -mt-20 sm:absolute sm:-bottom-2 sm:left-[-28px] sm:mx-0 sm:mt-0 sm:w-[340px]">
              <AuditCard />
            </div>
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
          <SectionTitle eyebrow="Where sales go missing" title="Lost customers leave without a trace." />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {leaks.map((l, i) => (
              <div key={l.title} className="overflow-hidden rounded-2xl border border-line bg-white">
                <div className="relative aspect-[16/10]">
                  <Image src={l.image.src} alt={l.image.alt} fill sizes="(max-width: 768px) 100vw, 400px" className="object-cover" />
                  <span className="absolute left-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white text-sm font-extrabold text-red-700 shadow">
                    {i + 1}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-ink">{l.title}</h3>
                  <p className="mt-2 text-[15px] leading-[1.6] text-muted">{l.text}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 rounded-2xl bg-brand-50 px-7 py-6">
            <p className="flex-[1_1_420px] text-[17px] font-semibold text-ink">Not sure which one is hurting you? The free audit tells you.</p>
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
                className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white transition duration-150 hover:-translate-y-0.5 hover:border-brand-300"
              >
                <div className="relative aspect-[16/9] overflow-hidden">
                  <Image
                    src={s.image.src}
                    alt={s.image.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 400px"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <span className="absolute bottom-3 left-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-brand shadow">
                    <s.icon size={20} strokeWidth={1.8} aria-hidden />
                  </span>
                </div>
                <div className="flex flex-1 flex-col gap-2 p-6">
                  <span className="text-xl font-bold text-ink">{s.title}</span>
                  <span className="text-[15px] leading-[1.6] text-muted">{s.short}</span>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-bold text-brand">
                    Learn more <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" aria-hidden />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Process */}
      <section className="bg-navy">
        <Container className="py-24 md:py-[104px]">
          <SectionTitle dark eyebrow="How we work" title="Start free. Pay once you've seen the value." className="mb-14" />
          <ol className="grid gap-5 [grid-template-columns:repeat(auto-fit,minmax(280px,1fr))]">
            {process.map((p) => (
              <li key={p.step} className="rounded-2xl border border-navy-line bg-navy-card p-8">
                <p className="text-[44px] font-extrabold tracking-[-0.03em] text-brand-400">{p.step}</p>
                <h3 className="mb-2.5 mt-5 text-[22px] font-bold text-white">{p.title}</h3>
                <p className="text-base leading-[1.6] text-slate-300">{p.text}</p>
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
          <SectionTitle eyebrow="AI that does real work" title="Built into the channels your customers use." className="mb-12" />
          <div className="flex flex-wrap gap-5">
            <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-5 rounded-[20px] border border-line bg-surface p-7">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-lg font-bold text-ink">Buyer agent on WhatsApp</h3>
                <span className="rounded-full border border-line bg-white px-2.5 py-1 text-xs font-bold text-muted">Example</span>
              </div>
              <ChatDemo />
              <p className="text-[15px] leading-relaxed text-muted">Answers, qualifies and books in English or Arabic. At 3 am as well as 3 pm.</p>
            </div>
            <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-5 rounded-[20px] border border-line bg-surface p-7">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-lg font-bold text-ink">AI product photoshoot</h3>
                <span className="rounded-full border border-line bg-white px-2.5 py-1 text-xs font-bold text-muted">Illustrative</span>
              </div>
              <PhotoSet />
              <p className="text-[15px] leading-relaxed text-muted">New scenes every month from photos you already have. No studio needed.</p>
            </div>
          </div>
        </Container>
      </section>

      {/* Why us */}
      <section className="border-y border-line bg-surface">
        <Container className="flex flex-wrap items-center gap-12 py-24 md:py-[104px]">
          <div className="min-w-0 flex-[1_1_420px]">
            <SectionTitle eyebrow={`Why ${siteConfig.name}`} title="Low-risk by design." />
            <div className="mt-8 grid gap-x-6 gap-y-7 sm:grid-cols-2">
              {reasons.map((r) => (
                <div key={r.title}>
                  <h3 className="text-lg font-bold text-ink">{r.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-[1.6] text-muted">{r.text}</p>
                </div>
              ))}
            </div>
            <div className="mt-9">
              <ButtonLink href="/about" variant="outline">
                How we operate
              </ButtonLink>
            </div>
          </div>
          <div className="relative aspect-[4/3] min-w-0 flex-[1_1_420px] overflow-hidden rounded-[24px]">
            <Image
              src="/images/team.jpg"
              alt="Three people laughing together while working on laptops"
              fill
              sizes="(max-width: 768px) 100vw, 560px"
              className="object-cover"
            />
          </div>
        </Container>
      </section>

      {/* Industries */}
      <section>
        <Container className="py-24 md:py-[104px]">
          <SectionTitle eyebrow="Who we work with" title="We know where each industry loses customers." className="mb-12" />
          <div className="grid gap-5 [grid-template-columns:repeat(auto-fit,minmax(250px,1fr))]">
            {industries.map((ind) => (
              <div key={ind.title} className="group relative aspect-[4/5] overflow-hidden rounded-2xl">
                <Image
                  src={ind.image.src}
                  alt={ind.image.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 300px"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h3 className="text-[21px] font-bold text-white">{ind.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-[1.5] text-slate-200">{ind.text}</p>
                </div>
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
              </Link>
              .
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
