"use client";

import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import {
  budgetLabels,
  budgetValues,
  contactFormSchema,
  serviceLabels,
  serviceValues,
  type ContactFormData,
  type ServiceValue,
} from "@/lib/validations";
import { siteConfig } from "@/lib/config";

type Status = "idle" | "loading" | "success" | "error";

const labelClass = "mb-2 block text-[15px] font-semibold text-ink";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-1.5 flex items-center gap-1.5 text-sm font-semibold text-red-700">
      <AlertCircle size={15} aria-hidden />
      {message}
    </p>
  );
}

export default function ContactForm({ defaultService }: { defaultService?: ServiceValue }) {
  const [status, setStatus] = useState<Status>("idle");
  const shownAt = useRef(Date.now());
  const [errorMessage, setErrorMessage] = useState("");
  const [sentTo, setSentTo] = useState<{ name: string; email: string; site: string }>({ name: "", email: "", site: "" });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      website: "",
      phone: "",
      // "" shows the "Choose one" placeholder; zod rejects it with a friendly message
      service: (defaultService ?? "") as ServiceValue,
      budget: "",
      projectDetails: "",
      fax: "",
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    setStatus("loading");
    setErrorMessage("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, elapsedMs: Date.now() - shownAt.current }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.success) throw new Error(json.error || "We couldn't send your request just now.");
      setSentTo({ name: data.name.trim().split(/\s+/)[0], email: data.email.trim(), site: data.website?.trim() || "" });
      setStatus("success");
      reset();
      shownAt.current = Date.now();
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "We couldn't send your request just now.");
    }
  };

  if (status === "success") {
    return (
      <div role="status" className="flex flex-col items-start gap-4 py-6">
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-[14px] bg-green-100 text-green-700">
          <CheckCircle2 size={28} aria-hidden />
        </span>
        <h2 className="text-[28px] font-extrabold tracking-[-0.02em] text-ink">Thanks, {sentTo.name}. Your request is in.</h2>
        <p className="max-w-[520px] text-[17px] leading-relaxed text-muted">
          We&apos;ll review {sentTo.site || "your business"} and email you at{" "}
          <strong className="text-ink">{sentTo.email}</strong> within one business day to book your walkthrough. A confirmation is on its way to your inbox now.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-2 min-h-[48px] rounded-xl border border-slate-300 bg-white px-[22px] text-base font-semibold text-ink transition-colors hover:border-brand hover:bg-brand-50"
        >
          Send another request
        </button>
      </div>
    );
  }

  const describedBy = (name: keyof ContactFormData) => (errors[name] ? `${name}-error` : undefined);

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate aria-label="Free audit request">
      {/* Honeypot: hidden from people and screen readers, bots fill it in. */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="f-fax">Fax</label>
        <input id="f-fax" type="text" tabIndex={-1} autoComplete="off" {...register("fax")} />
      </div>

      <div className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
        <div>
          <label htmlFor="f-name" className={labelClass}>
            Your name <span className="text-red-700">*</span>
          </label>
          <input
            id="f-name"
            className="field"
            type="text"
            autoComplete="name"
            placeholder="Sara Ahmed"
            aria-invalid={!!errors.name}
            aria-describedby={describedBy("name")}
            {...register("name")}
          />
          <FieldError id="name-error" message={errors.name?.message} />
        </div>
        <div>
          <label htmlFor="f-email" className={labelClass}>
            Work email <span className="text-red-700">*</span>
          </label>
          <input
            id="f-email"
            className="field"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="sara@company.com"
            aria-invalid={!!errors.email}
            aria-describedby={describedBy("email")}
            {...register("email")}
          />
          <FieldError id="email-error" message={errors.email?.message} />
        </div>
        <div>
          <label htmlFor="f-company" className={labelClass}>Company</label>
          <input id="f-company" className="field" type="text" autoComplete="organization" placeholder="Company name" {...register("company")} />
          <FieldError id="company-error" message={errors.company?.message} />
        </div>
        <div>
          <label htmlFor="f-website" className={labelClass}>Website</label>
          <input
            id="f-website"
            className="field"
            type="text"
            inputMode="url"
            autoComplete="url"
            placeholder="yourbusiness.com"
            {...register("website")}
          />
          <FieldError id="website-error" message={errors.website?.message} />
        </div>
        <div>
          <label htmlFor="f-service" className={labelClass}>
            What do you need? <span className="text-red-700">*</span>
          </label>
          <select
            id="f-service"
            className="field"
            aria-invalid={!!errors.service}
            aria-describedby={describedBy("service")}
            {...register("service")}
          >
            <option value="">
              Choose one
            </option>
            {serviceValues.map((v) => (
              <option key={v} value={v}>
                {serviceLabels[v]}
              </option>
            ))}
          </select>
          <FieldError id="service-error" message={errors.service?.message} />
        </div>
        <div>
          <label htmlFor="f-budget" className={labelClass}>Budget</label>
          <select id="f-budget" className="field" {...register("budget")}>
            <option value="">Prefer not to say</option>
            {budgetValues.map((v) => (
              <option key={v} value={v}>
                {budgetLabels[v]}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="f-phone" className={labelClass}>
            Phone or WhatsApp <span className="font-normal text-muted">(optional, for a faster reply)</span>
          </label>
          <input
            id="f-phone"
            className="field"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+971 50 123 4567"
            aria-invalid={!!errors.phone}
            aria-describedby={describedBy("phone")}
            {...register("phone")}
          />
          <FieldError id="phone-error" message={errors.phone?.message} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="f-details" className={labelClass}>What&apos;s not working today?</label>
          <textarea
            id="f-details"
            className="field min-h-[140px] resize-y"
            rows={5}
            placeholder="For example: our site gets traffic but few bookings, or we can't keep up with WhatsApp enquiries."
            aria-invalid={!!errors.projectDetails}
            aria-describedby={describedBy("projectDetails")}
            {...register("projectDetails")}
          />
          <FieldError id="projectDetails-error" message={errors.projectDetails?.message} />
        </div>
      </div>

      {status === "error" && (
        <div role="alert" className="mt-6 flex gap-3 rounded-xl bg-red-50 px-4 py-3.5 text-[15px] text-red-800">
          <AlertCircle size={18} className="mt-0.5 flex-none" aria-hidden />
          <p>
            <strong>{errorMessage}</strong> Please try again, or email us at{" "}
            <a href={`mailto:${siteConfig.contactEmail}`} className="font-semibold underline">
              {siteConfig.contactEmail}
            </a>
            {siteConfig.whatsappLink && (
              <>
                {" "}or{" "}
                <a href={siteConfig.whatsappLink} target="_blank" rel="noopener noreferrer" className="font-semibold underline">
                  message us on WhatsApp
                </a>
              </>
            )}
            .
          </p>
        </div>
      )}

      <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
        <button
          type="submit"
          disabled={status === "loading"}
          className="group inline-flex min-h-[52px] items-center gap-2.5 rounded-xl bg-cta px-7 text-base font-bold text-[#111827] transition-colors hover:bg-cta-hover disabled:cursor-wait disabled:opacity-80"
        >
          {status === "loading" ? (
            <>
              <Loader2 size={18} className="animate-spin" aria-hidden /> Sending…
            </>
          ) : (
            <>
              Request my free audit
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-0.5" aria-hidden />
            </>
          )}
        </button>
        <p className="text-sm text-muted">
          No obligation. We never share your details.{" "}
          <a href="/privacy" className="underline hover:text-ink">
            Privacy policy
          </a>
        </p>
      </div>
    </form>
  );
}
