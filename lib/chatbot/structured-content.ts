/**
 * Content the crawler cannot see in the HTML, built straight from the site's data files.
 *
 * The pricing UI renders only the active tab, so crawling /pricing finds the bundles and
 * nothing else. These sections are added to the /pricing page at index time so every
 * price on the site can be answered.
 */
import {
  additionalServices,
  automationPlans,
  bundles,
  seoPlans,
  socialPlans,
  websitePlans,
  type PricingPlan,
} from "@/lib/pricing";
import type { PageSection } from "./extract";

function planText(plan: PricingPlan): string {
  const name = plan.name.replace(/ /g, " ");
  const period = plan.period ? ` ${plan.period.startsWith("/") ? plan.period : `(${plan.period})`}` : "";
  const tag = plan.badge ? ` [${plan.badge}]` : "";
  return [
    `${name}: ${plan.price}${period}${tag}`,
    plan.desc,
    `Includes: ${plan.features.join("; ")}.`,
  ]
    .filter(Boolean)
    .join("\n");
}

function planSection(heading: string, intro: string, plans: PricingPlan[]): PageSection {
  return { heading, text: [intro, ...plans.map(planText)].join("\n") };
}

const shortName = (plan: PricingPlan) => plan.name.replace(/ /g, " ").replace(/^Ajumi /, "");
const shortPrice = (plan: PricingPlan) =>
  `${plan.price}${plan.period ? (plan.period.startsWith("/") ? plan.period : ` ${plan.period}`) : ""}`;

/** Every plan and price on one chunk, so broad "how much does it cost?" questions see all categories. */
function pricingOverview(): PageSection {
  const line = (label: string, plans: PricingPlan[]) =>
    `${label}: ${plans.map((p) => `${shortName(p)} ${shortPrice(p)}`).join(", ")}.`;
  return {
    heading: "Pricing overview: what everything costs",
    text: [
      "Summary of all our prices (cost, fees and rates) by service:",
      line("Growth bundles (monthly)", bundles),
      line("Website development (one-time)", websitePlans),
      line("SEO (monthly)", seoPlans),
      line("Social media and paid ads", socialPlans) + " Ad spend is billed separately.",
      line("AI, CRM and automation", automationPlans),
      `Add-ons: ${additionalServices.flatMap((c) => c.items.map((i) => `${i.title} ${i.price}`)).join(", ")}.`,
    ].join("\n"),
  };
}

export function pricingSections(): PageSection[] {
  return [
    pricingOverview(),
    planSection(
      "Growth bundle pricing (monthly packages)",
      "Monthly all-in-one marketing packages (cost, price and fees per month):",
      bundles
    ),
    planSection(
      "Website development pricing (one-time cost)",
      "Website design and development prices, paid once (not monthly):",
      websitePlans
    ),
    planSection(
      "SEO pricing (monthly)",
      "Search engine optimization (SEO) plans, cost per month:",
      seoPlans
    ),
    planSection(
      "Social media and paid ads pricing (monthly)",
      "Social media management and paid advertising (Google Ads, Meta, TikTok) management fees. Ad spend is billed separately and paid directly to the ad platforms:",
      socialPlans
    ),
    planSection(
      "AI chatbot, AI receptionist, CRM and automation pricing",
      "Google Business Profile, AI chatbot, AI voice agent / receptionist and CRM automation prices:",
      automationPlans
    ),
    {
      heading: "Additional services pricing (add-ons)",
      text: [
        "Add-on services and their price ranges:",
        ...additionalServices.flatMap((cat) =>
          cat.items.map((item) => `${item.title} (${cat.category}): ${item.price}. ${item.detail}`)
        ),
      ].join("\n"),
    },
  ];
}

/** Extra sections per crawled path. */
export function structuredSections(path: string): PageSection[] {
  return path === "/pricing" ? pricingSections() : [];
}
