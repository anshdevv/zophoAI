import type { Metadata } from "next";
import { CalendarDays, Mail, MessageCircle } from "lucide-react";
import SiteShell from "@/components/site/SiteShell";
import { Container, Eyebrow } from "@/components/site/ui";
import ContactForm from "@/components/sections/Contact";
import { siteConfig } from "@/lib/config";
import { isServiceValue } from "@/lib/validations";

export const metadata: Metadata = {
  title: "Get a free website audit",
  description:
    "Tell us about your business and get a free audit of your website and enquiry flow within one business day. No obligation.",
  alternates: { canonical: "/contact" },
};

const steps = [
  {
    title: "We review your business",
    text: "Within one business day we go through your website, ads and enquiry flow the way a customer would.",
  },
  {
    title: "You get a 15-minute walkthrough",
    text: "We show you what we found, ranked by how much it's likely costing you.",
  },
  {
    title: "You decide",
    text: "If something is worth fixing, we propose a fixed-price pilot. If not, you keep the findings.",
  },
];

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const service = isServiceValue(params.service) ? params.service : undefined;

  return (
    <SiteShell>
      <section className="bg-surface">
        <Container className="pb-24 pt-32 md:pb-[104px] md:pt-40">
          <div className="mb-12 max-w-[760px]">
            <Eyebrow>Free website audit</Eyebrow>
            <h1 className="text-[clamp(38px,5vw,60px)] font-extrabold leading-[1.05] tracking-[-0.035em] text-ink">
              See exactly what&apos;s costing you customers.
            </h1>
            <p className="mt-5 text-[19px] leading-relaxed text-muted">
              Tell us a little about your business. Within one business day you&apos;ll get a clear, ranked list of what to fix first, whether or not you work with us.
            </p>
          </div>

          <div className="flex flex-wrap items-start gap-8">
            <div className="relative min-w-0 flex-[2_1_560px] rounded-[20px] border border-line bg-white p-6 sm:p-10">
              <ContactForm defaultService={service} />
            </div>

            <aside className="flex min-w-0 flex-[1_1_320px] flex-col gap-5">
              <div className="rounded-[20px] border border-line bg-white p-8">
                <h2 className="mb-[22px] text-xl font-extrabold text-ink">What happens next</h2>
                <ol className="flex flex-col gap-5">
                  {steps.map((s, i) => (
                    <li key={s.title} className="flex gap-4">
                      <span className="inline-flex h-8 w-8 flex-none items-center justify-center rounded-lg bg-brand-50 text-sm font-extrabold text-brand">
                        {i + 1}
                      </span>
                      <div>
                        <p className="text-base font-bold text-ink">{s.title}</p>
                        <p className="mt-1 text-[15px] leading-relaxed text-muted">{s.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="flex flex-col gap-4 rounded-[20px] bg-navy p-8 text-[15px] text-slate-300">
                <h2 className="text-xl font-extrabold text-white">Prefer to talk directly?</h2>
                <a href={`mailto:${siteConfig.contactEmail}`} className="flex items-center gap-3 font-semibold text-white hover:text-brand-300">
                  <Mail size={18} className="text-brand-400" aria-hidden />
                  {siteConfig.contactEmail}
                </a>
                {siteConfig.whatsappLink && (
                  <a
                    href={siteConfig.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 font-semibold text-white hover:text-brand-300"
                  >
                    <MessageCircle size={18} className="text-brand-400" aria-hidden />
                    WhatsApp {siteConfig.whatsappDisplay}
                  </a>
                )}
                {siteConfig.bookingUrl && (
                  <a
                    href={siteConfig.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 font-semibold text-white hover:text-brand-300"
                  >
                    <CalendarDays size={18} className="text-brand-400" aria-hidden />
                    Book a 15-minute call
                  </a>
                )}
                <p className="text-slate-400">
                  You&apos;ll speak with {siteConfig.founderName}, our founder. Based in {siteConfig.location}, replying during UAE and UK business hours.
                </p>
              </div>
            </aside>
          </div>
        </Container>
      </section>
    </SiteShell>
  );
}
