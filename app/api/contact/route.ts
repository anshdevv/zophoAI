import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { contactFormSchema } from "@/lib/validations";
import { generateLeadEmailHtml, generateConfirmationEmailHtml } from "@/lib/email-templates";
import { siteConfig } from "@/lib/config";

function createTransporter() {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT || "587"),
    secure: process.env.SMTP_SECURE === "true",
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
}

const MAX_BODY_BYTES = 10_000;
/** Real people take a few seconds to fill the form; anything faster is a script. */
const MIN_FILL_MS = 3_000;

/**
 * Sliding-window limiter, per server instance. Old entries are pruned and the map is capped,
 * so it can't grow without bound.
 */
function createLimiter(max: number, windowMs: number, cap = 5_000) {
  const hits = new Map<string, number[]>();
  return (key: string): boolean => {
    const now = Date.now();
    if (hits.size > cap) {
      for (const [k, ts] of hits) {
        if (ts.every((t) => now - t >= windowMs)) hits.delete(k);
      }
      if (hits.size > cap) hits.clear();
    }
    const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
    recent.push(now);
    hits.set(key, recent);
    return recent.length > max;
  };
}

/** 5 submissions per IP per 10 minutes. */
const ipLimited = createLimiter(5, 10 * 60 * 1000);
/** At most 2 confirmation emails to the same address per hour, so the form can't be used to flood someone. */
const recipientLimited = createLimiter(2, 60 * 60 * 1000);

const genericError = "We couldn't send your request just now.";
const fail = (error: string, status: number) => NextResponse.json({ success: false, error }, { status });

/** Strip anything that could break out of an email header. */
const headerSafe = (s: string) => s.replace(/[\r\n\t]+/g, " ").trim().slice(0, 150);

/** Only accept posts from this site's own pages. */
function isSameOrigin(request: NextRequest): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true; // some privacy tools strip Origin on same-site requests
  try {
    const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export async function POST(request: NextRequest) {
  try {
    if (!isSameOrigin(request)) return fail("Forbidden.", 403);

    if (!(request.headers.get("content-type") ?? "").toLowerCase().includes("application/json")) {
      return fail("Unsupported request.", 415);
    }

    const declaredLength = Number(request.headers.get("content-length") ?? 0);
    if (declaredLength > MAX_BODY_BYTES) return fail("Request too large.", 413);

    const ip =
      request.headers.get("x-real-ip")?.trim() ||
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "unknown";
    if (ipLimited(ip)) {
      return fail("Too many requests. Please wait a few minutes and try again.", 429);
    }

    const raw = await request.text();
    if (raw.length > MAX_BODY_BYTES) return fail("Request too large.", 413);

    let body: unknown;
    try {
      body = JSON.parse(raw);
    } catch {
      return fail("Invalid request.", 400);
    }

    const result = contactFormSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { success: false, error: "Please check the highlighted fields.", details: result.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const data = result.data;

    // Honeypot filled in, or submitted faster than a person could type: almost certainly a bot.
    // Pretend it worked and send nothing.
    if (data.fax || data.elapsedMs === undefined || data.elapsedMs < MIN_FILL_MS) {
      return NextResponse.json({ success: true }, { status: 200 });
    }

    const receiverEmail = process.env.CONTACT_RECEIVER_EMAIL;
    const companyName = siteConfig.name;
    const fromAddress = process.env.SMTP_USER || "";
    const contactEmail = siteConfig.contactEmail || fromAddress;

    if (!receiverEmail) {
      console.error("CONTACT_RECEIVER_EMAIL is not set");
      return fail(genericError, 500);
    }

    if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
      console.error("SMTP configuration is incomplete");
      return fail(genericError, 500);
    }

    const submittedAt =
      new Date().toLocaleString("en-GB", { timeZone: "UTC", dateStyle: "long", timeStyle: "short" }) + " UTC";

    const transporter = createTransporter();
    const fromField = `${headerSafe(companyName)} <${fromAddress}>`;
    const who = headerSafe(data.company?.trim() || data.name);
    const sendConfirmation = !recipientLimited(data.email.toLowerCase());

    const [leadResult, confirmResult] = await Promise.allSettled([
      transporter.sendMail({
        from: fromField,
        to: receiverEmail,
        subject: `New audit request — ${who}`,
        html: generateLeadEmailHtml({ ...data, submittedAt, companyName }),
        replyTo: data.email,
      }),
      sendConfirmation
        ? transporter.sendMail({
            from: fromField,
            to: data.email,
            replyTo: contactEmail,
            subject: `Your free audit request — ${headerSafe(companyName)}`,
            html: generateConfirmationEmailHtml({
              name: data.name,
              website: data.website,
              service: data.service,
              companyName,
              contactEmail,
              whatsappLink: siteConfig.whatsappLink,
            }),
          })
        : Promise.resolve(null),
    ]);

    if (leadResult.status === "rejected") {
      console.error("Failed to send lead email:", leadResult.reason);
      return fail(genericError, 500);
    }

    if (confirmResult.status === "rejected") {
      console.error("Failed to send confirmation email:", confirmResult.reason);
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error("Contact form error:", error);
    return fail("Something went wrong on our side.", 500);
  }
}
