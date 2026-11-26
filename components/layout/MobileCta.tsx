"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/config";

/** Sticky bottom bar on phones, shown once the visitor scrolls past the hero. Hidden on the contact page. */
export default function MobileCta() {
  const pathname = usePathname();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 560);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (pathname.startsWith("/contact")) return null;

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 px-4 pb-[max(12px,env(safe-area-inset-bottom))] pt-3 backdrop-blur-md transition-transform duration-200 md:hidden ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
      aria-hidden={!show}
    >
      <div className="flex gap-2.5">
        <Link
          href="/contact"
          tabIndex={show ? 0 : -1}
          className="flex min-h-[48px] flex-1 items-center justify-center rounded-xl bg-cta text-base font-bold text-[#111827]"
        >
          Get a free audit
        </Link>
        {siteConfig.whatsappLink && (
          <a
            href={siteConfig.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={show ? 0 : -1}
            aria-label="Message us on WhatsApp"
            className="flex min-h-[48px] w-14 items-center justify-center rounded-xl border border-line text-ink"
          >
            <MessageCircle size={22} />
          </a>
        )}
      </div>
    </div>
  );
}
