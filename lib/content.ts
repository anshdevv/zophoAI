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
};

export const services: Service[] = [
  {
    slug: "website-revamp",
    number: "01",
    title: "Website and platform revamps",
    short: "Complete rebuilds of slow, dated or broken sites, designed around how your customers actually buy.",
    long: "When a site is slow, dated or quietly broken, patching it costs more than rebuilding it. We redesign and rebuild it around how your customers actually decide, then keep it fast.",
    outcome: "A site that turns visits into enquiries and bookings, not just page views.",
    pilot: "A rebuilt homepage and main conversion page",
    includes: [
      "A customer-journey audit and new site structure",
      "A design system and fully responsive build",
      "Speed, SEO and analytics set up properly",
      "Booking, payments, CRM and WhatsApp connected",
    ],
    icon: LayoutTemplate,
  },
  {
    slug: "apps",
    number: "02",
    title: "Web and mobile apps",
    short: "Customer apps, booking portals and internal tools, from first version to the app stores.",
    long: "Customer apps, booking portals and internal tools built to production standard, with the unglamorous parts done properly: sign-in, payments, admin and monitoring.",
    outcome: "Software your customers and team actually use, that doesn't fall over at launch.",
    pilot: "A working prototype of your core flow",
    includes: [
      "Product scoping and a clickable prototype",
      "iOS, Android and web from one codebase where it fits",
      "Admin dashboards and role-based access",
      "App store release and ongoing updates",
    ],
    icon: Smartphone,
  },
  {
    slug: "ai-agents",
    number: "03",
    title: "AI agents and chatbots",
    short: "Agents that answer, qualify and book on WhatsApp and your website, in English and Arabic, around the clock.",
    long: "Agents that answer questions, qualify leads and book appointments on WhatsApp, Instagram and your website, trained on your own products, prices and policies.",
    outcome: "Every enquiry answered in seconds, day or night, with the serious buyers handed to your team.",
    pilot: "One agent live on one channel",
    includes: [
      "Conversations in English and Arabic",
      "Lead qualification and handover to your team",
      "Bookings straight into your calendar or CRM",
      "Conversation logs and a weekly quality report",
    ],
    icon: MessagesSquare,
  },
  {
    slug: "automation",
    number: "04",
    title: "Workflow automation",
    short: "Your CRM, inbox, sheets and operations tools connected, so repetitive work stops taking your team's day.",
    long: "We map where your team copies, pastes and chases, then connect your tools so that work happens on its own, with a clear record of every step.",
    outcome: "Hours back every week, and no more leads lost between tools.",
    pilot: "One workflow automated end to end",
    includes: [
      "Process mapping sessions with your team",
      "CRM, inbox, sheets and accounting connected",
      "AI steps that read documents and draft replies",
      "Alerts and audit trails, so nothing fails silently",
    ],
    icon: Workflow,
  },
  {
    slug: "data-dashboards",
    number: "05",
    title: "Data and dashboards",
    short: "One live view of sales, leads and operations, in place of five spreadsheets that never agree.",
    long: "Your numbers live in ad accounts, spreadsheets, your store and your CRM. We bring them into one live view that your whole team trusts.",
    outcome: "Decisions made on numbers everyone agrees on, without a weekly reporting scramble.",
    pilot: "One live dashboard for your key numbers",
    includes: [
      "Data pipelines from the tools you already use",
      "Dashboards for sales, marketing and operations",
      "A clear definition for every metric",
      "Scheduled reports sent to your inbox",
    ],
    icon: BarChart3,
  },
  {
    slug: "ai-photoshoots",
    number: "06",
    title: "AI product photoshoots",
    short: "On-brand product and lifestyle images made from your existing packshots, at the volume your ads need.",
    long: "On-brand lifestyle, seasonal and campaign images made from the product photos you already have, so your ads and listings never run stale.",
    outcome: "Fresh creative every month without booking a studio, a model or a location.",
    pilot: "A full image set for one product line",
    includes: [
      "Scenes and lighting matched to your brand",
      "Sets sized for ads, listings and social",
      "Monthly batches for creative testing",
      "Human review of every image before delivery",
    ],
    icon: Camera,
  },
];

export const leaks = [
  {
    title: "A website that looks fine but doesn't sell",
    text: "Slow pages, an unclear next step, a contact form nobody checks. Visitors leave without telling you why, and you keep paying to bring them back.",
  },
  {
    title: "Enquiries that wait until morning",
    text: "A buyer who messages at 10 pm and hears nothing books with whoever answers first. Speed of reply decides more sales than price.",
  },
  {
    title: "Ads running the same tired images",
    text: "When creative goes stale, ad costs creep up and results drop. Most brands can't afford a new shoot every month, so they don't refresh.",
  },
];

export const process = [
  {
    step: "01",
    title: "Free audit",
    text: "We go through your website, ads and enquiry flow the way a customer would, then show you what's costing you business in a 15-minute walkthrough.",
  },
  {
    step: "02",
    title: "Fixed-price pilot",
    text: "Two to three weeks, one clear deliverable, one agreed price. You judge our work on something real before you commit to more.",
  },
  {
    step: "03",
    title: "Dedicated squad",
    text: "A small senior team that ships every week, owns the outcomes with you and reports in plain language, not tickets.",
  },
];

export const reasons = [
  {
    title: "Fixed price before work starts",
    text: "No hourly billing and no surprise invoices. You see the deliverable and the price in writing first.",
  },
  {
    title: `Talk to the founder, not a sales rep`,
    text: `${siteConfig.founderName} runs your audit and stays on your project. The person you speak to is the person who builds.`,
  },
  {
    title: "You own everything we build",
    text: "Code, designs, accounts and data are yours from day one. If you ever move on, everything is ready to hand over.",
  },
  {
    title: "Working hours that match yours",
    text: "Our day covers the full UAE working day and the UK morning, so questions get answered while you're at work.",
  },
];

export const industries = [
  {
    title: "E-commerce and D2C",
    text: "More creatives for your ads, faster checkouts and assistants that answer product questions and sell.",
  },
  {
    title: "Clinics",
    text: "Booking that works at midnight and a receptionist that speaks your patients' languages.",
  },
  {
    title: "Real estate",
    text: "Live listings and agents that qualify buyers before your brokers pick up the phone.",
  },
  {
    title: "Restaurants and hospitality",
    text: "Reservations, events and orders handled on the channels your guests already use.",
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
    a: "We review your website, ads and customer journey the way a buyer would, then walk you through what we found in a 15-minute call, ranked by impact. You keep the findings whether or not you work with us.",
  },
  {
    q: "Is the audit really free? What's the catch?",
    a: "It's free and there's no obligation. The audit is how we show you we understand your business before asking for anything.",
  },
  {
    q: "How does a project start?",
    a: "With a fixed-price pilot of two to three weeks and one clear deliverable. If it works for you, we continue as a monthly squad that plans and ships the roadmap with you. If it doesn't, you walk away with what we built.",
  },
  {
    q: "How much does it cost?",
    a: siteConfig.pilotPrice
      ? `Pilots start ${siteConfig.pilotPrice.toLowerCase().startsWith("from") ? siteConfig.pilotPrice.toLowerCase() : `at ${siteConfig.pilotPrice}`}. Monthly squads are priced after the pilot, based on the team and pace you need. Every price is fixed and agreed in writing before work starts.`
      : "Every project is quoted at a fixed price after your audit, based on the deliverable you choose. The price is agreed in writing before any work starts, with no hourly billing.",
  },
  {
    q: "Can you work with our existing website or tools?",
    a: "Yes. We'll tell you honestly during the audit whether it makes more sense to improve what you have or rebuild it, and we connect to the tools you already use rather than replacing them for the sake of it.",
  },
  {
    q: `Where is your team based?`,
    a: `Our team is based in ${siteConfig.location}. Our working day overlaps the full UAE business day and the UK morning, so you get answers while you're at work, with weekly calls and a shared channel for everything in between.`,
  },
];

export const hours = [
  { city: "Pakistan", zone: "PKT · UTC+5", time: "10:00 – 19:00" },
  { city: "Dubai", zone: "GST · UTC+4", time: "09:00 – 18:00" },
  { city: "London", zone: "GMT · UTC+0", time: "05:00 – 14:00" },
];
