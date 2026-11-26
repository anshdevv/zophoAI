"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Container } from "@/components/site/ui";
import Wordmark from "@/components/site/Wordmark";

const links = [
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on navigation and on Escape
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b bg-white/95 backdrop-blur-md backdrop-saturate-150 transition-shadow",
        scrolled || open ? "border-line shadow-[0_1px_12px_rgba(15,23,42,0.06)]" : "border-transparent"
      )}
    >
      <Container className="flex h-[72px] items-center justify-between gap-6">
        <Link href="/" aria-label="Home" className="rounded-md">
          <Wordmark />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-9 text-[15px] font-medium md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? "page" : undefined}
              className={cn(
                "rounded-md transition-colors",
                isActive(l.href) ? "font-bold text-brand" : "text-slate-700 hover:text-brand"
              )}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/contact"
          className="hidden min-h-[44px] items-center rounded-[10px] bg-cta px-5 text-[15px] font-bold text-[#111827] transition-colors hover:bg-cta-hover md:inline-flex"
        >
          Get a free audit
        </Link>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] border border-line text-ink md:hidden"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </Container>

      {open && (
        <div id="mobile-menu" className="border-t border-line bg-white md:hidden">
          <Container className="flex flex-col pb-5 pt-2">
            <nav aria-label="Mobile" className="flex flex-col">
              {[{ label: "Home", href: "/" }, ...links].map((l) => {
                const active = l.href === "/" ? pathname === "/" : isActive(l.href);
                return (
                  <Link
                    key={l.href}
                    href={l.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "border-b border-slate-100 py-3.5 text-[17px]",
                      active ? "font-bold text-brand" : "font-semibold text-slate-700"
                    )}
                  >
                    {l.label}
                  </Link>
                );
              })}
            </nav>
            <Link
              href="/contact"
              className="mt-4 flex min-h-[48px] items-center justify-center rounded-[10px] bg-cta text-base font-bold text-[#111827]"
            >
              Get a free website audit
            </Link>
          </Container>
        </div>
      )}
    </header>
  );
}
