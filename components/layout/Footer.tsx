import Link from "next/link";
import { Linkedin, Instagram, Twitter } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { services } from "@/lib/content";
import { Container } from "@/components/site/ui";
import Wordmark from "@/components/site/Wordmark";

const socials = [
  { label: "LinkedIn", href: siteConfig.socials.linkedin, icon: Linkedin },
  { label: "Instagram", href: siteConfig.socials.instagram, icon: Instagram },
  { label: "X", href: siteConfig.socials.x, icon: Twitter },
].filter((s) => s.href);

const linkClass = "text-slate-300 transition-colors hover:text-white";

export default function Footer() {
  return (
    <footer className="bg-navy">
      <Container className="pb-8 pt-[72px]">
        <div className="flex flex-wrap justify-between gap-12">
          <div className="max-w-[360px] flex-[1_1_280px]">
            <Link href="/" aria-label="Home">
              <Wordmark dark />
            </Link>
            <p className="mt-4 text-[15px] leading-[1.7] text-slate-400">
              An AI and software studio. We design, build and run websites, apps and AI systems for growing companies in the UAE, UK and beyond.
            </p>
            {socials.length > 0 && (
              <div className="mt-6 flex gap-3">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-navy-line text-slate-300 transition-colors hover:border-brand-400 hover:text-white"
                  >
                    <s.icon size={17} />
                  </a>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-[0_1_200px] flex-col gap-3 text-[15px]">
            <p className="mb-1 text-[13px] font-bold tracking-[0.08em] text-white">SERVICES</p>
            {services.map((s) => (
              <Link key={s.slug} href={`/services#${s.slug}`} className={linkClass}>
                {s.title.replace(" and platform revamps", " revamps").replace(" and chatbots", "")}
              </Link>
            ))}
          </div>

          <div className="flex flex-[0_1_140px] flex-col gap-3 text-[15px]">
            <p className="mb-1 text-[13px] font-bold tracking-[0.08em] text-white">COMPANY</p>
            <Link href="/about" className={linkClass}>About</Link>
            <Link href="/contact" className={linkClass}>Contact</Link>
            <Link href="/privacy" className={linkClass}>Privacy policy</Link>
            <Link href="/terms" className={linkClass}>Terms</Link>
          </div>

          <div className="flex flex-[0_1_240px] flex-col gap-3 text-[15px] text-slate-300">
            <p className="mb-1 text-[13px] font-bold tracking-[0.08em] text-white">CONTACT</p>
            <a href={`mailto:${siteConfig.contactEmail}`} className={linkClass}>
              {siteConfig.contactEmail}
            </a>
            {siteConfig.whatsappLink && (
              <a href={siteConfig.whatsappLink} target="_blank" rel="noopener noreferrer" className={linkClass}>
                WhatsApp {siteConfig.whatsappDisplay}
              </a>
            )}
            <span className="text-slate-400">Based in {siteConfig.location}. Working UAE and UK hours.</span>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap justify-between gap-4 border-t border-navy-line pt-6 text-[13px] text-slate-400">
          <span>
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </span>
          <span>Serving the UAE, UK and beyond</span>
        </div>
      </Container>
    </footer>
  );
}
