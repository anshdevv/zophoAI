import { Check, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { ButtonLink, Container } from "./ui";

export function CtaBand({
  title = "Find out what's costing you customers.",
  text = "Get a free audit of your website and enquiry flow. We'll walk you through it in 15 minutes. No obligation, and you keep the findings either way.",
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
  const fixes = ["A rebuilt, faster website", "An AI agent on WhatsApp, 24/7", "A monthly product photo pipeline"];
  return (
    <div className="overflow-hidden rounded-[20px] border border-line bg-white shadow-[0_24px_48px_-24px_rgba(15,23,42,0.18)]">
      <div className="flex items-center justify-between gap-3 border-b border-line px-6 py-5">
        <div>
          <p className="text-[13px] font-semibold text-muted">Website audit</p>
          <p className="mt-0.5 text-base font-bold text-ink">yourbusiness.com</p>
        </div>
        <span className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-bold text-brand-dark">Sample</span>
      </div>
      <div className="px-6 pb-2 pt-5">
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
      <div className="px-6 pb-6 pt-4">
        <p className="mb-3 text-xs font-bold tracking-[0.08em] text-brand-dark">WHAT WE&apos;D BUILD</p>
        <div className="flex flex-col gap-2.5 text-sm font-medium text-ink">
          {fixes.map((f, i) => (
            <div key={f} className="flex items-center gap-2.5">
              <span className="inline-flex h-6 w-6 flex-none items-center justify-center rounded-md bg-brand-50 text-xs font-extrabold text-brand">
                {i + 1}
              </span>
              {f}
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

/** "One packshot, a full set": coloured tiles standing in for generated scenes. No stock imagery. */
export function PhotoSet() {
  const tiles = [
    { label: "Studio", ratio: "1:1", cls: "bg-slate-100 text-slate-700" },
    { label: "Lifestyle", ratio: "4:5", cls: "bg-amber-50 text-amber-900" },
    { label: "Seasonal", ratio: "4:5", cls: "bg-rose-50 text-rose-900" },
    { label: "Ad", ratio: "1:1", cls: "bg-brand-50 text-brand-dark" },
    { label: "Story", ratio: "9:16", cls: "bg-emerald-50 text-emerald-900" },
    { label: "Banner", ratio: "16:9", cls: "bg-violet-50 text-violet-900" },
  ];
  return (
    <div className="flex items-stretch gap-3">
      <div className="flex w-[34%] flex-none flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-slate-300 bg-white p-3 text-center">
        <span className="h-14 w-10 rounded-md bg-gradient-to-b from-slate-300 to-slate-400" aria-hidden />
        <span className="text-[13px] font-semibold text-muted">Your packshot</span>
      </div>
      <div className="grid flex-1 grid-cols-3 gap-2">
        {tiles.map((t) => (
          <div key={t.label} className={`flex aspect-square flex-col items-start justify-end rounded-xl p-2.5 ${t.cls}`}>
            <span className="text-[13px] font-bold leading-tight">{t.label}</span>
            <span className="text-[11px] font-semibold opacity-70">{t.ratio}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
