import { budgetLabels, serviceLabels, type BudgetValue, type ContactFormData, type ServiceValue } from "./validations";

/** Everything a visitor types is escaped before it goes into an email. */
function esc(value: string | undefined | null): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function siteHref(site: string): string {
  const s = site.trim();
  if (!s) return "";
  return /^https?:\/\//i.test(s) ? s : `https://${s}`;
}

/*
 * Gmail-safe markup: tables, bgcolor attributes, inline styles, no CSS shorthands
 * that Gmail strips. Colours match the website.
 */
const FONT = "font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;";

function shell(title: string, inner: string, footer: string): string {
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title></head>
<body style="margin:0;padding:0;background-color:#F1F5F9;" bgcolor="#F1F5F9">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#F1F5F9" style="background-color:#F1F5F9;">
<tr><td align="center" style="padding:32px 16px;">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;">
${inner}
<tr><td style="padding:24px 8px 0;${FONT}font-size:12px;line-height:1.6;color:#64748B;text-align:center;">${footer}</td></tr>
</table>
</td></tr></table>
</body></html>`;
}

function row(label: string, valueHtml: string): string {
  return `<tr><td style="padding:0 0 18px;">
<p style="margin:0 0 6px;${FONT}font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#64748B;">${label}</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td bgcolor="#F8FAFC" style="background-color:#F8FAFC;border:1px solid #E2E8F0;border-radius:8px;padding:12px 14px;${FONT}font-size:15px;line-height:1.6;color:#0F172A;">${valueHtml}</td></tr></table>
</td></tr>`;
}

interface LeadEmailData extends ContactFormData {
  submittedAt: string;
  companyName: string;
}

export function generateLeadEmailHtml(data: LeadEmailData): string {
  const service = serviceLabels[data.service as ServiceValue] ?? data.service;
  const budget = data.budget ? budgetLabels[data.budget as BudgetValue] ?? data.budget : "Not given";
  const who = data.company?.trim() || data.name;
  const phoneDigits = (data.phone ?? "").replace(/\D/g, "");
  const site = data.website?.trim() ?? "";

  const rows = [
    row("Name", esc(data.name)),
    row("Email", `<a href="mailto:${esc(data.email)}" style="color:#1D4ED8;text-decoration:none;">${esc(data.email)}</a>`),
    data.company ? row("Company", esc(data.company)) : "",
    site ? row("Website", `<a href="${esc(siteHref(site))}" style="color:#1D4ED8;text-decoration:none;">${esc(site)}</a>`) : "",
    data.phone
      ? row("Phone / WhatsApp", `${esc(data.phone)} &nbsp;·&nbsp; <a href="https://wa.me/${phoneDigits}" style="color:#1D4ED8;text-decoration:none;">Open WhatsApp</a>`)
      : "",
    row("Needs", `<b>${esc(service)}</b>`),
    row("Budget", esc(budget)),
    data.projectDetails ? row("What's not working", esc(data.projectDetails).replace(/\n/g, "<br>")) : "",
  ].join("");

  const inner = `
<tr><td bgcolor="#2563EB" style="background-color:#2563EB;border-radius:14px 14px 0 0;padding:28px 32px;">
<p style="margin:0 0 6px;${FONT}font-size:12px;font-weight:700;letter-spacing:0.08em;color:#FFFFFF;"><font color="#FFFFFF">NEW AUDIT REQUEST</font></p>
<p style="margin:0;${FONT}font-size:24px;font-weight:800;line-height:1.25;color:#FFFFFF;"><font color="#FFFFFF">${esc(who)} wants a free audit</font></p>
<p style="margin:8px 0 0;${FONT}font-size:14px;color:#FFFFFF;"><font color="#FFFFFF">${esc(data.submittedAt)}</font></p>
</td></tr>
<tr><td bgcolor="#FFFFFF" style="background-color:#FFFFFF;border:1px solid #E2E8F0;border-top:0;border-radius:0 0 14px 14px;padding:28px 32px 12px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${rows}
<tr><td style="padding:6px 0 20px;">
<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td bgcolor="#EA580C" style="background-color:#EA580C;border-radius:10px;">
<a href="mailto:${esc(data.email)}?subject=${encodeURIComponent(`Your free audit from ${data.companyName}`)}" style="display:inline-block;padding:13px 24px;${FONT}font-size:15px;font-weight:700;color:#111827;text-decoration:none;"><font color="#111827">Reply to ${esc(data.name.split(" ")[0])}</font></a>
</td></tr></table>
</td></tr>
</table>
</td></tr>`;

  return shell(`New audit request — ${who}`, inner, `${esc(data.companyName)} · website lead notification`);
}

export function generateConfirmationEmailHtml(data: {
  name: string;
  website?: string;
  service: string;
  companyName: string;
  contactEmail: string;
  whatsappLink?: string;
}): string {
  const first = data.name.trim().split(/\s+/)[0] || "there";
  const service = serviceLabels[data.service as ServiceValue] ?? data.service;
  const target = data.website?.trim() ? esc(data.website.trim()) : "your business";

  const step = (n: number, title: string, text: string) => `
<tr><td style="padding:0 0 16px;">
<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
<td width="36" valign="top"><table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td width="28" height="28" align="center" bgcolor="#EFF6FF" style="background-color:#EFF6FF;border-radius:7px;${FONT}font-size:13px;font-weight:800;color:#2563EB;">${n}</td></tr></table></td>
<td valign="top" style="${FONT}"><p style="margin:2px 0 2px;font-size:15px;font-weight:700;color:#0F172A;">${title}</p><p style="margin:0;font-size:14px;line-height:1.6;color:#475569;">${text}</p></td>
</tr></table>
</td></tr>`;

  const whatsapp = data.whatsappLink
    ? ` or <a href="${esc(data.whatsappLink)}" style="color:#1D4ED8;text-decoration:none;">message us on WhatsApp</a>`
    : "";

  const inner = `
<tr><td bgcolor="#0F172A" style="background-color:#0F172A;border-radius:14px 14px 0 0;padding:32px;">
<p style="margin:0 0 18px;${FONT}font-size:20px;font-weight:800;color:#FFFFFF;"><font color="#FFFFFF">${esc(data.companyName)}</font></p>
<p style="margin:0;${FONT}font-size:26px;font-weight:800;line-height:1.25;color:#FFFFFF;"><font color="#FFFFFF">Thanks, ${esc(first)}. Your audit request is in.</font></p>
<p style="margin:10px 0 0;${FONT}font-size:15px;line-height:1.6;color:#CBD5E1;"><font color="#CBD5E1">We'll review ${target} and get back to you within one business day.</font></p>
</td></tr>
<tr><td bgcolor="#FFFFFF" style="background-color:#FFFFFF;border:1px solid #E2E8F0;border-top:0;border-radius:0 0 14px 14px;padding:28px 32px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
<tr><td style="padding:0 0 22px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td bgcolor="#EFF6FF" style="background-color:#EFF6FF;border-radius:10px;padding:14px 16px;${FONT}font-size:14px;color:#1D4ED8;"><b>You asked about:</b> ${esc(service)}</td></tr></table></td></tr>
<tr><td style="padding:0 0 14px;${FONT}font-size:12px;font-weight:700;letter-spacing:0.08em;color:#64748B;">WHAT HAPPENS NEXT</td></tr>
${step(1, "We review your business", "We go through your website, ads and enquiry flow the way a customer would.")}
${step(2, "You get a 15-minute walkthrough", "We show you what we found, ranked by how much it's likely costing you.")}
${step(3, "You decide", "If something is worth fixing, we propose a fixed-price pilot. If not, you keep the findings.")}
<tr><td style="padding:8px 0 0;${FONT}font-size:14px;line-height:1.6;color:#475569;">Want to add anything? Just reply to this email${whatsapp}.</td></tr>
</table>
</td></tr>`;

  return shell(
    `Your free audit request — ${data.companyName}`,
    inner,
    `© ${new Date().getFullYear()} ${esc(data.companyName)} · ${esc(data.contactEmail)}<br>You're getting this because you requested an audit on our website.`,
  );
}
