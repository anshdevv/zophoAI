import { siteConfig, splitBrandName } from "@/lib/config";
import { cn } from "@/lib/utils";

const [main, accent] = splitBrandName(siteConfig.name);

/** Text logo: company name from .env, with a trailing "AI" (or last word) in blue. */
export default function Wordmark({ dark = false, className }: { dark?: boolean; className?: string }) {
  return (
    <span className={cn("text-[22px] font-extrabold tracking-[-0.02em]", dark ? "text-white" : "text-ink", className)}>
      {main}
      {accent && <span className={dark ? "text-brand-400" : "text-brand"}>{accent}</span>}
    </span>
  );
}
