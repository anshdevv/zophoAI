import {
  LayoutTemplate,
  Smartphone,
  MessagesSquare,
  Workflow,
  BarChart3,
  Camera,
  type LucideIcon,
} from "lucide-react";
import type { ServiceValue } from "./validations";
import { siteConfig } from "./config";

/** Photo with the alt text a screen reader announces. Files live in /public/images. */
export type Photo = { src: string; alt: string };

export type Service = {
  slug: ServiceValue;
  number: string;
  title: string;
  short: string;
  long: string;
  outcome: string;
  pilot: string;
  includes: string[];
  icon: LucideIcon;
  image: Photo;
};

export const services: Service[] = [
  {
    slug: "website-revamp",
    number: "01",
    title: "Website and platform revamps",
    short: "Slow or dated sites rebuilt around how your customers buy.",
    long: "Patching a slow, dated site costs more than rebuilding it. We redesign it around how your customers decide, then keep it fast.",
    outcome: "Visits that turn into enquiries and bookings.",
    pilot: "A rebuilt homepage and main conversion page",
    includes: [
      "Customer-journey audit and new structure",
      "Responsive design and build",
      "Speed, SEO and analytics done properly",
      "Booking, payments, CRM and WhatsApp connected",
    ],
    icon: LayoutTemplate,
    image: { src: "/images/svc-website.jpg", alt: "Desk with a monitor and tablet showing landing page designs" },
  },
  {
    slug: "apps",
    number: "02",
    title: "Web and mobile apps",
    short: "Customer apps, booking portals and internal tools.",
    long: "Apps and portals built to production standard, with sign-in, payments, admin and monitoring done properly.",
    outcome: "Software people use, that doesn't fall over at launch.",
    pilot: "A working prototype of your core flow",
    includes: [
      "Scoping and a clickable prototype",
      "iOS, Android and web from one codebase",
      "Admin dashboards and role-based access",
      "App store release and updates",
    ],
    icon: Smartphone,
    image: { src: "/images/svc-apps.jpg", alt: "Woman checking an app on her phone at a desk with a laptop" },
  },
  {
    slug: "ai-agents",
    number: "03",
    title: "AI agents and chatbots",
    short: "Agents that answer, qualify and book on WhatsApp and your site, 24/7.",
    long: "Agents trained on your products, prices and policies that answer, qualify and book on WhatsApp, Instagram and your website.",
    outcome: "Every enquiry answered in seconds, day or night.",
    pilot: "One agent live on one channel",
    includes: [
      "English and Arabic conversations",
      "Lead qualification and handover",
      "Bookings straight into your calendar or CRM",
      "Weekly quality report",
    ],
    icon: MessagesSquare,
    image: { src: "/images/svc-agents.jpg", alt: "Chat message bubbles on a screen" },
  },
  {
    slug: "automation",
    number: "04",
    title: "Workflow automation",
    short: "Your CRM, inbox and sheets connected, so busywork runs itself.",
    long: "We find where your team copies, pastes and chases, then connect your tools so that work happens on its own.",
    outcome: "Hours back every week, and no leads lost between tools.",
    pilot: "One workflow automated end to end",
    includes: [
      "Process mapping with your team",
      "CRM, inbox, sheets and accounting connected",
      "AI steps that read documents and draft replies",
      "Alerts, so nothing fails silently",
    ],
    icon: Workflow,
    image: { src: "/images/svc-automation.jpg", alt: "Hands working on a laptop with a phone beside it" },
  },
  {
    slug: "data-dashboards",
    number: "05",
    title: "Data and dashboards",
    short: "One live view of sales, leads and operations.",
    long: "Your numbers sit in ad accounts, spreadsheets, your store and your CRM. We bring them into one live view everyone trusts.",
    outcome: "Decisions made on numbers everyone agrees on.",
    pilot: "One live dashboard for your key numbers",
    includes: [
      "Pipelines from the tools you already use",
      "Sales, marketing and operations dashboards",
      "A clear definition for every metric",
      "Scheduled reports to your inbox",
    ],
    icon: BarChart3,
    image: { src: "/images/svc-data.jpg", alt: "Analytics dashboard with charts on a screen" },
  },
  {
    slug: "ai-photoshoots",
    number: "06",
    title: "AI product photoshoots",
    short: "Fresh, on-brand product images from the photos you already have.",
    long: "Lifestyle, seasonal and campaign images made from your existing product photos, so your ads never run stale.",
    outcome: "New creative every month, no studio needed.",
    pilot: "A full image set for one product line",
    includes: [
      "Scenes matched to your brand",
      "Sizes for ads, listings and social",
      "Monthly batches for testing",
      "Every image reviewed by a person",
    ],
    icon: Camera,
    image: { src: "/images/svc-photo.jpg", alt: "Small product bottle on driftwood under studio lighting" },
  },
];

export const leaks: { title: string; text: string; image: Photo }[] = [
  {
    title: "A site that looks fine but doesn't sell",
    text: "Slow pages, no clear next step. Visitors leave and you pay to bring them back.",
    image: { src: "/images/leak-website.jpg", alt: "Laptop and monitor on a bright desk" },
  },
  {
    title: "Enquiries that wait until morning",
    text: "A buyer who messages at 10 pm books with whoever answers first.",
    image: { src: "/images/leak-night-message.jpg", alt: "Person typing a message on a phone in the dark" },
  },
  {
    title: "Ads with the same tired images",
    text: "Stale creative pushes ad costs up. Few brands can afford a new shoot every month.",
    image: { src: "/images/leak-stale-ads.jpg", alt: "Plain cosmetic pump bottle on an orange background" },
  },
];

export const process = [
  {
    step: "01",
    title: "Free audit",
    text: "We review your site, ads and enquiry flow, then walk you through it in 15 minutes.",
  },
  {
    step: "02",
    title: "Fixed-price pilot",
    text: "Two to three weeks, one deliverable, one agreed price.",
  },
  {
    step: "03",
    title: "Dedicated squad",
    text: "A small senior team that ships every week and reports in plain language.",
  },
];

export const reasons = [
  {
    title: "Fixed price up front",
    text: "No hourly billing. Deliverable and price agreed in writing first.",
  },
  {
    title: "Talk to the founder",
    text: `${siteConfig.founderName} runs your audit and builds your project.`,
  },
  {
    title: "You own everything",
    text: "Code, designs, accounts and data are yours from day one.",
  },
  {
    title: "Hours that match yours",
    text: "We cover the full UAE working day and the UK morning.",
  },
];

export const industries: { title: string; text: string; image: Photo }[] = [
  {
    title: "E-commerce",
    text: "More ad creative, faster checkouts, assistants that sell.",
    image: { src: "/images/ind-ecommerce.jpg", alt: "Shop owner checking an order on her phone beside parcels" },
  },
  {
    title: "Clinics",
    text: "Booking at midnight, in your patients' languages.",
    image: { src: "/images/ind-clinic.jpg", alt: "Bright clinic waiting room with blue sofas" },
  },
  {
    title: "Real estate",
    text: "Agents that qualify buyers before your brokers call.",
    image: { src: "/images/ind-realestate.jpg", alt: "Modern apartment living room with large windows" },
  },
  {
    title: "Restaurants",
    text: "Reservations and orders on the channels guests use.",
    image: { src: "/images/ind-restaurant.jpg", alt: "Warmly lit restaurant dining room" },
  },
];

export function pilotPriceLabel() {
  return siteConfig.pilotPrice || "Fixed quote";
}
export function squadPriceLabel() {
  return siteConfig.squadPrice || "Monthly";
}

export const faqs = [
  {
    q: "What does the free audit include?",
    a: "We review your website, ads and customer journey as a buyer would, then walk you through the findings in a 15-minute call, ranked by impact. You keep them either way.",
  },
  {
    q: "Is the audit really free?",
    a: "Yes, with no obligation. It's how we show we understand your business before asking for anything.",
  },
  {
    q: "How does a project start?",
    a: "With a fixed-price pilot of two to three weeks. If it works, we continue as a monthly squad. If not, you keep what we built.",
  },
  {
    q: "How much does it cost?",
    a: siteConfig.pilotPrice
      ? `Pilots start ${siteConfig.pilotPrice.toLowerCase().startsWith("from") ? siteConfig.pilotPrice.toLowerCase() : `at ${siteConfig.pilotPrice}`}. Squads are priced after the pilot. Every price is fixed and agreed in writing first.`
      : "Every project gets a fixed quote after your audit, agreed in writing before work starts. No hourly billing.",
  },
  {
    q: "Can you work with our existing website or tools?",
    a: "Yes. We'll tell you honestly whether to improve what you have or rebuild, and we connect to the tools you already use.",
  },
  {
    q: "Where is your team based?",
    a: `In ${siteConfig.location}. Our day overlaps the full UAE business day and the UK morning, with weekly calls and a shared channel.`,
  },
];

export const hours = [
  { city: "Pakistan", zone: "PKT · UTC+5", time: "10:00 – 19:00" },
  { city: "Dubai", zone: "GST · UTC+4", time: "09:00 – 18:00" },
  { city: "London", zone: "GMT · UTC+0", time: "05:00 – 14:00" },
];
