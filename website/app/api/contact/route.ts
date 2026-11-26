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

/** Light per-instance rate limit: 5 submissions per IP per 10 minutes. */
const hits = new Map<string, number[]>();
function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60 * 1000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

export async function POST(request: NextRequest) {
  try {
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    if (rateLimited(ip)) {
      return NextResponse.json(
        { success: false, error: "Too many requests. Please wait a few minutes and try again." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const result = contactFormSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { success: false, error: "Please check the highlighted fields.", details: result.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const data = result.data;

    // Honeypot filled in: almost certainly a bot. Pretend it worked, send nothing.
    if (data.fax) {
      return NextResponse.json({ success: true }, { status: 200 });
    }

    const receiverEmail = process.env.CONTACT_RECEIVER_EMAIL;
    const companyName = siteConfig.name;
    const fromAddress = process.env.SMTP_USER || "";
    const contactEmail = siteConfig.contactEmail || fromAddress;

    if (!receiverEmail) {
      console.error("CONTACT_RECEIVER_EMAIL is not set");
      return NextResponse.json({ success: false, error: "We couldn't send your request just now." }, { status: 500 });
    }

    if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
      console.error("SMTP configuration is incomplete");
      return NextResponse.json({ success: false, error: "We couldn't send your request just now." }, { status: 500 });
    }

    const submittedAt =
      new Date().toLocaleString("en-GB", { timeZone: "UTC", dateStyle: "long", timeStyle: "short" }) + " UTC";

    const transporter = createTransporter();
    const fromField = `${companyName} <${fromAddress}>`;
    const who = data.company?.trim() || data.name;

    const [leadResult, confirmResult] = await Promise.allSettled([
      transporter.sendMail({
        from: fromField,
        to: receiverEmail,
        subject: `New audit request — ${who}`,
        html: generateLeadEmailHtml({ ...data, submittedAt, companyName }),
        replyTo: data.email,
      }),
      transporter.sendMail({
        from: fromField,
        to: data.email,
        replyTo: contactEmail,
        subject: `Your free audit request — ${companyName}`,
        html: generateConfirmationEmailHtml({
          name: data.name,
          website: data.website,
          service: data.service,
          companyName,
          contactEmail,
          whatsappLink: siteConfig.whatsappLink,
        }),
      }),
    ]);

    if (leadResult.status === "rejected") {
      console.error("Failed to send lead email:", leadResult.reason);
      return NextResponse.json(
        { success: false, error: "We couldn't send your request just now." },
        { status: 500 }
      );
    }

    if (confirmResult.status === "rejected") {
      console.error("Failed to send confirmation email:", confirmResult.reason);
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { success: false, error: "Something went wrong on our side." },
      { status: 500 }
    );
  }
}
