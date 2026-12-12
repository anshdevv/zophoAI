import Image from "next/image";
import { Check, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { ButtonLink, Container } from "./ui";

export function CtaBand({
  title = "Find out what's costing you customers.",
  text = "A free 15-minute walkthrough of your website and enquiry flow. No obligation.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="bg-brand">
      <Container className="flex flex-wrap items-center justify-between gap-9 py-20 md:py-24">
        <div className="min-w-0 flex-[1_1_520px]">
          <h2 className="text-[clamp(30px,3.8vw,50px)] font-extrabold leading-[1.08] tracking-[-0.03em] text-white">{title}</h2>
          <p className="mt-4 max-w-[580px] text-lg leading-relaxed text-white">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/contact" arrow>
            Get my free audit
          </ButtonLink>
          {siteConfig.whatsappLink && (
            <ButtonLink href={siteConfig.whatsappLink} variant="ghost-light" external>
              Message us on WhatsApp
            </ButtonLink>
          )}
        </div>
      </Container>
    </section>
  );
}

/** Small reassurance row under primary CTAs. */
export function RiskReversal({ className = "" }: { className?: string }) {
  const items = ["Free, no obligation", "Reply within one business day", "You keep the findings"];
  return (
    <ul className={`flex flex-wrap gap-x-7 gap-y-3 text-sm font-medium text-muted ${className}`}>
      {items.map((t) => (
        <li key={t} className="flex items-center gap-2">
          <Check size={18} strokeWidth={2.2} className="text-brand" aria-hidden />
          {t}
        </li>
      ))}
    </ul>
  );
}

/** Mock of the audit a prospect receives. Purely illustrative, labelled "Sample". */
export function AuditCard() {
  const findings = [
    { text: "Contact button leads nowhere on mobile", level: "High" },
    { text: "No reply to enquiries after 6 pm", level: "High" },
    { text: "One photo per product, same ads for months", level: "Medium" },
  ];
  return (
    <div className="overflow-hidden rounded-[20px] border border-line bg-white shadow-[0_24px_48px_-24px_rgba(15,23,42,0.18)]">
      <div className="flex items-center justify-between gap-3 border-b border-line px-6 py-5">
        <div>
          <p className="text-[13px] font-semibold text-muted">Website audit</p>
          <p className="mt-0.5 text-base font-bold text-ink">yourbusiness.com</p>
        </div>
        <span className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-bold text-brand-dark">Sample</span>
      </div>
      <div className="px-6 pb-6 pt-5">
        <p className="mb-3 text-xs font-bold tracking-[0.08em] text-red-700">WHAT WE FOUND</p>
        <div className="flex flex-col gap-2.5">
          {findings.map((f) => (
            <div
              key={f.text}
              className={`flex items-center justify-between gap-3 rounded-[10px] px-3.5 py-3 ${f.level === "High" ? "bg-red-50" : "bg-orange-50"}`}
            >
              <span className="text-sm font-medium text-ink">{f.text}</span>
              <span className={`flex-none text-xs font-bold ${f.level === "High" ? "text-red-700" : "text-orange-800"}`}>{f.level}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ChatDemo() {
  const msgs: { me: boolean; text: string }[] = [
    { me: true, text: "Hi, is the 3-bed in Dubai Hills still available?" },
    { me: false, text: "Yes, it is. Are you buying to live in or to invest?" },
    { me: true, text: "To live in. Budget is around 4.5M." },
    { me: false, text: "That fits. I can book a viewing with Sara tomorrow at 11:00 or 17:00. Which suits you?" },
  ];
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-line bg-white p-5 text-[15px] leading-normal">
      {msgs.map((m, i) => (
        <p
          key={i}
          className={
            m.me
              ? "max-w-[80%] self-end rounded-[14px_14px_4px_14px] bg-brand-100 px-3.5 py-2.5 text-ink"
              : "max-w-[80%] self-start rounded-[14px_14px_14px_4px] bg-slate-100 px-3.5 py-2.5 text-ink"
          }
        >
          {m.text}
        </p>
      ))}
      <p className="mt-1 flex items-center gap-2 self-start rounded-lg bg-green-50 px-3 py-1.5 text-[13px] font-semibold text-green-800">
        <ShieldCheck size={15} aria-hidden /> Viewing booked · summary sent to your team
      </p>
    </div>
  );
}

/** "One packshot, a full set". Illustrative stock photos, labelled as examples. */
export function PhotoSet() {
  const scenes = [
    { label: "Studio", src: "/images/shoot-studio.jpg", alt: "Dropper bottle in a stone bowl on wood" },
    { label: "Lifestyle", src: "/images/shoot-lifestyle.jpg", alt: "Dropper bottle resting in sand" },
    { label: "Seasonal", src: "/images/shoot-seasonal.jpg", alt: "Amber dropper bottle among flowers" },
  ];
  return (
    <div className="flex items-stretch gap-3">
      <figure className="relative w-[34%] flex-none overflow-hidden rounded-2xl border border-dashed border-slate-300 bg-white">
        <Image src="/images/shoot-packshot.jpg" alt="Plain product bottle with a blank label" fill sizes="200px" className="object-cover" />
        <figcaption className="absolute inset-x-2 bottom-2 rounded-lg bg-white/90 px-2 py-1 text-center text-[12px] font-bold text-ink">
          Your packshot
        </figcaption>
      </figure>
      <div className="grid flex-1 grid-cols-3 gap-2">
        {scenes.map((t) => (
          <figure key={t.label} className="relative aspect-[3/4] overflow-hidden rounded-xl">
            <Image src={t.src} alt={t.alt} fill sizes="160px" className="object-cover" />
            <figcaption className="absolute inset-x-1.5 bottom-1.5 rounded-md bg-white/90 px-1.5 py-0.5 text-center text-[11px] font-bold text-ink">
              {t.label}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
