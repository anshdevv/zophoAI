import SiteShell from "@/components/site/SiteShell";
import { ButtonLink, Container, Eyebrow } from "@/components/site/ui";

export default function NotFound() {
  return (
    <SiteShell>
      <section className="bg-surface">
        <Container className="pb-28 pt-40">
          <Eyebrow>Page not found</Eyebrow>
          <h1 className="max-w-[720px] text-[clamp(36px,4.6vw,56px)] font-extrabold leading-[1.06] tracking-[-0.035em] text-ink">
            This page doesn&apos;t exist, but your free audit does.
          </h1>
          <p className="mt-5 max-w-[560px] text-lg leading-relaxed text-muted">
            The link may be old or mistyped. Head back home, or tell us about your business and we&apos;ll show you what&apos;s costing you customers.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href="/contact" arrow>
              Get my free audit
            </ButtonLink>
            <ButtonLink href="/" variant="outline">
              Back to home
            </ButtonLink>
          </div>
        </Container>
      </section>
    </SiteShell>
  );
}
