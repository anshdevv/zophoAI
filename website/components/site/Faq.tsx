"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";

export default function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState(0);
  const base = useId();

  return (
    <div className="border-t border-line">
      {items.map((item, i) => {
        const isOpen = open === i;
        const id = `${base}-${i}`;
        return (
          <div key={item.q} className="border-b border-line">
            <h3>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? -1 : i)}
                aria-expanded={isOpen}
                aria-controls={id}
                className="flex min-h-[64px] w-full items-center justify-between gap-4 py-5 text-left text-lg font-bold text-ink"
              >
                {item.q}
                <ChevronDown
                  size={22}
                  strokeWidth={2.2}
                  className={`flex-none text-brand transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                  aria-hidden
                />
              </button>
            </h3>
            <div id={id} hidden={!isOpen}>
              <p className="pb-6 pr-10 text-base leading-[1.7] text-muted">{item.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
