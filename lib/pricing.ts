/**
 * All pricing shown on /pricing (and the homepage pricing section).
 *
 * Plain data, no React: the Pricing component renders it, and the chatbot index
 * (scripts/build-chat-index.ts) reads it directly. The pricing UI only puts the
 * active tab in the HTML, so crawling alone would miss most of these prices.
 */

export interface PricingPlan {
  name: string;
  price: string;
  period?: string;
  popular?: boolean;
  badge?: string;
  desc?: string;
  features: string[];
}

export type AddonIcon = "creative" | "retention" | "tech";

export interface AddonCategory {
  category: string;
  icon: AddonIcon;
  items: { title: string; price: string; detail: string }[];
}

// 1. Recommended Growth Bundles
export const bundles: PricingPlan[] = [
  {
    name: "Ajumi Starter Plan",
    price: "$2,497",
    period: "/month",
    desc: "Perfect foundation for small businesses scaling local authority and organic search.",
    features: [
      "Basic SEO (10 Keywords, On-Page & Local)",
      "Google Business Profile Management",
      "1 Social Media Platform Management",
      "Monthly Strategy & Performance Reports",
      "Dedicated Account Coordinator"
    ],
  },
  {
    name: "Ajumi Growth Plan",
    price: "$3,997",
    period: "/month",
    popular: true,
    badge: "Most Popular",
    desc: "High-impact growth engine built for scaling market share across search and social.",
    features: [
      "Growth SEO (20 Keywords, Technical & Blogs)",
      "Google Business Profile Management",
      "2 Social Media Platforms Management",
      "Website Maintenance & Performance Care",
      "Competitor Gap Analysis & Citation Building"
    ],
  },
  {
    name: "Ajumi Scale Plan",
    price: "$6,997",
    period: "/month",
    badge: "High Velocity",
    desc: "Comprehensive multi-channel dominance powered by advanced search, ads, and AI.",
    features: [
      "Advanced SEO (30 Keywords & Authority Links)",
      "Paid Advertising Management (Google & Meta)",
      "Google Business Profile Management",
      "2 Social Media Platforms Management",
      "24/7 AI Lead Qualification Chatbot"
    ],
  },
  {
    name: "Ajumi AI Suite",
    price: "$11,997",
    period: "/month",
    badge: "Full Ecosystem",
    desc: "Unrestricted digital marketing ecosystem including all services + AI Automation & Executive Strategy.",
    features: [
      "Full Ecosystem - All Services Included",
      "Advanced SEO & Authority Link Building",
      "Omnichannel Paid Ads & Social Management",
      "AI Chatbots, Voice Agents & CRM Automation",
      "Custom Software / AI Strategy & Advisory",
      "24/7 Priority Support & Dedicated Growth Board"
    ],
  },
];

// 2. Website Development
export const websitePlans: PricingPlan[] = [
  {
    name: "Ajumi Starter Website",
    price: "$2,000",
    period: "one-time",
    desc: "Professional online presence for startups and small businesses.",
    features: [
      "Up to 5 Custom Pages",
      "Professional & Mobile-Responsive Design",
      "Basic SEO Optimization",
      "Fast Performance Tuning",
      "Contact Forms & Google Maps Integration"
    ],
  },
  {
    name: "Ajumi Business Website",
    price: "$3,500",
    period: "one-time",
    popular: true,
    badge: "Best Value",
    desc: "High-converting web architecture for growing brands and agencies.",
    features: [
      "Up to 10 Custom Pages",
      "Advanced UI/UX Design Tokens",
      "High-Intent Lead Gen Forms",
      "Enhanced On-Page & Schema SEO",
      "Service Pages & Portfolio Showcase Gallery"
    ],
  },
  {
    name: "Ajumi Advanced Website",
    price: "$4,500",
    period: "one-time",
    desc: "Feature-rich dynamic platform with CRM & booking integrations.",
    features: [
      "CRM Integration (GoHighLevel, HubSpot, etc.)",
      "Automated Booking & Scheduling Systems",
      "Custom API Integrations",
      "Advanced Automation & Workflows",
      "SSL, Analytics & Speed Optimization"
    ],
  },
  {
    name: "Ajumi Enterprise Website",
    price: "$5,000+",
    period: "custom quote",
    badge: "Enterprise",
    desc: "Scalable multi-location infrastructure for enterprise organizations.",
    features: [
      "Multi-Location / Multi-Tenant Architecture",
      "Enterprise Architecture & Custom Codebase",
      "Custom Feature Development",
      "Scalable Cloud Infrastructure",
      "Dedicated SLA & Maintenance Support"
    ],
  },
];

// 3. SEO & Organic Growth
export const seoPlans: PricingPlan[] = [
  {
    name: "Ajumi Basic SEO",
    price: "$1,000",
    period: "/month",
    desc: "Essential search visibility setup for local businesses.",
    features: [
      "10 Target Keyword Ranking Strategy",
      "On-Page SEO & Meta Data Optimization",
      "Google Search Console Setup & Monitoring",
      "Local SEO Optimization",
      "Monthly Ranking & Traffic Reports"
    ],
  },
  {
    name: "Ajumi Growth SEO",
    price: "$1,750",
    period: "/month",
    popular: true,
    badge: "Recommended",
    desc: "Aggressive organic growth targeting high-converting search intent.",
    features: [
      "20 Target Keyword Ranking Strategy",
      "Technical SEO & Code Architecture Tuning",
      "Google Business Profile Optimization",
      "Citation Building & Directory Submissions",
      "Monthly Blog Content Pillars",
      "In-depth Competitor Gap Analysis"
    ],
  },
  {
    name: "Ajumi Advanced SEO",
    price: "$3,000",
    period: "/month",
    badge: "Authority Scale",
    desc: "Dominant organic search authority for competitive national industries.",
    features: [
      "30+ Target Keyword Ranking Strategy",
      "High-Authority Backlink Acquisition & Digital PR",
      "Editorial Guest Posting Placements",
      "Multi-Area Location Pages",
      "Monthly Strategic Advisory & Conversion Tracking",
      "24/7 Priority Support & Rank Guarantee"
    ],
  },
];

// 4. Social Media & Paid Advertising
export const socialPlans: PricingPlan[] = [
  {
    name: "Ajumi Social Media Management",
    price: "$1,000",
    period: "/platform/mo",
    desc: "Multi-platform options: 2 Platforms = $1,750/mo | 3 Platforms = $2,500/mo.",
    features: [
      "Brand Social Strategy & Content Pillars",
      "High-Craft Graphic Design & AI Visuals",
      "Trending Short-Form Video & Reels Production",
      "Monthly Editorial Content Calendar",
      "Proactive Community Engagement & Reporting"
    ],
  },
  {
    name: "Ajumi Paid Advertising Management",
    price: "$1,000 - $2,000",
    period: "/month",
    popular: true,
    badge: "Ad Spend Billed Separately",
    desc: "Full-funnel campaign management across Google Ads, Meta, and TikTok.",
    features: [
      "Omnichannel Campaign Architecture & Setup",
      "Audience Research & Demographic Targeting",
      "Landing Page Conversion Advice",
      "Server-Side Conversion Tracking & Pixel Setup",
      "Daily Bid Optimization & Creative Iteration"
    ],
  },
];

// 5. AI & Business Automation
export const automationPlans: PricingPlan[] = [
  {
    name: "Ajumi Google Business Profile",
    price: "$750",
    period: "/month",
    desc: "Optimize and maintain your local map pack presence to dominate local search.",
    features: [
      "Daily GBP Posts & Offer Updates",
      "Local Photo & Video Geo-Tagging",
      "Review Management & Automated Responses",
      "Spam Edit Defense & Listing Protection",
      "Local Map Pack Ranking Analytics"
    ],
  },
  {
    name: "Ajumi AI Chatbot Solutions",
    price: "$1,150",
    period: "/month",
    popular: true,
    badge: "24/7 Lead Qual",
    desc: "Intelligent conversational agent integrated directly into your website & CRM.",
    features: [
      "Custom Trained AI Knowledge Base",
      "24/7 Instant Lead Qualification",
      "CRM Integration (GoHighLevel, HubSpot, Zapier)",
      "Automated Meeting Scheduling",
      "Multi-language Conversational Support"
    ],
  },
  {
    name: "Ajumi AI Receptionist &\u00A0Voice Agent",
    price: "$1,000 - $3,000",
    period: "/month",
    badge: "24/7 Answering",
    desc: "Human-sounding AI voice agent answering phone calls, scheduling, and sending text-backs.",
    features: [
      "24/7 Phone Call Answering & Routing",
      "Natural Voice Conversational AI",
      "Instant Missed-Call Text-Back Automation",
      "Real-Time Calendar Appointment Booking",
      "Call Transcript & Sentiment Analysis Dashboard"
    ],
  },
  {
    name: "Ajumi CRM & Business Automation",
    price: "Starting at $3,000",
    period: "one-time setup",
    desc: "Complete business workflow automation setup on GoHighLevel, HubSpot, or custom APIs.",
    features: [
      "Complete CRM Onboarding & Pipelines",
      "Email & SMS Automated Nurture Sequences",
      "Lead Tagging, Scoring & Assignment Rules",
      "Zapier / Make.com Custom Integrations",
      "Team Staff Training & Documentation"
    ],
  },
];

// 6. Additional Services
export const additionalServices: AddonCategory[] = [
  {
    category: "Creative Services",
    icon: "creative",
    items: [
      { title: "Drone Photography & Video", price: "$1,000 – $6,000", detail: "High-resolution aerial footage and video production." },
      { title: "Professional Copywriting", price: "$800 – $2,000", detail: "Sales landing pages, brand messaging, and ad copy." },
    ],
  },
  {
    category: "Retention & Customer Lifetime Value",
    icon: "retention",
    items: [
      { title: "Reputation Management", price: "$500 – $2,000/mo", detail: "Active brand monitoring, sentiment control & PR protection." },
      { title: "Review Generation", price: "$500 – $2,000/mo", detail: "Automated customer review request sequences (Google, Yelp, Trustpilot)." },
      { title: "Email & SMS Marketing", price: "$750 – $5,000/mo", detail: "Automated retention flows, campaigns, and subscriber list growth." },
    ],
  },
  {
    category: "Tech & Specialized Custom Work",
    icon: "tech",
    items: [
      { title: "Landing Page Design", price: "$500 – $1,000 / page", detail: "High-converting standalone sales pages designed for ad campaigns." },
      { title: "Conversion Optimization (CRO)", price: "$500 – $2,000/mo", detail: "A/B testing, heatmap auditing, and checkout friction tuning." },
      { title: "Custom Software & AI Solutions", price: "Custom Quote", detail: "Bespoke web applications, AI models, and enterprise API integrations." },
    ],
  },
];
