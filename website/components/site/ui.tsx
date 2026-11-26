import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { cn } from "@/lib/utils";

export function Container({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-[1200px] px-6", className)}>{children}</div>;
}

export function Eyebrow({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <p className={cn("mb-3 text-sm font-bold uppercase tracking-[0.08em]", dark ? "text-blue-300" : "text-brand")}>
      {children}
    </p>
  );
}

export function SectionTitle({
  eyebrow,
  title,
  intro,
  dark = false,
  className,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("max-w-[680px]", className)}>
      <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
      <h2
        className={cn(
          "text-[clamp(30px,3.6vw,46px)] font-extrabold leading-[1.1] tracking-[-0.03em]",
          dark ? "text-white" : "text-ink"
        )}
      >
        {title}
      </h2>
      {intro && (
        <p className={cn("mt-5 text-[17px] leading-relaxed", dark ? "text-slate-300" : "text-muted")}>{intro}</p>
      )}
    </div>
  );
}

type ButtonVariant = "primary" | "outline" | "ghost-light";

const buttonStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-cta text-[#111827] hover:bg-cta-hover focus-visible:outline-cta",
  outline:
    "border border-slate-300 bg-white text-ink hover:border-brand hover:bg-brand-50 hover:text-brand-dark focus-visible:outline-brand",
  "ghost-light":
    "border border-white/70 text-white hover:bg-white/10 focus-visible:outline-white",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  arrow = false,
  className,
  external = false,
}: {
  href: string;
  children: React.ReactNode;
  variant?: ButtonVariant;
  arrow?: boolean;
  className?: string;
  external?: boolean;
}) {
  const classes = cn(
    "group inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-xl px-6 text-base font-bold transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2",
    buttonStyles[variant],
    className
  );
  const inner = (
    <>
      {children}
      {arrow && <ArrowRight size={18} strokeWidth={2.2} className="transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden />}
    </>
  );
  if (external) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer">
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {inner}
    </Link>
  );
}

export function CheckList({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn("flex flex-col gap-3.5", className)}>
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-base leading-normal text-ink">
          <Check size={20} strokeWidth={2.2} className="mt-0.5 flex-none text-brand" aria-hidden />
          {item}
        </li>
      ))}
    </ul>
  );
}

export function PageHero({ eyebrow, title, intro, children }: { eyebrow: string; title: React.ReactNode; intro: React.ReactNode; children?: React.ReactNode }) {
  return (
    <section className="border-b border-line bg-surface">
      <Container className="pb-16 pt-32 md:pb-[72px] md:pt-40">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="max-w-[880px] text-[clamp(38px,5vw,62px)] font-extrabold leading-[1.05] tracking-[-0.035em] text-ink">
          {title}
        </h1>
        <p className="mt-6 max-w-[640px] text-[19px] leading-relaxed text-muted">{intro}</p>
        {children}
      </Container>
    </section>
  );
}
