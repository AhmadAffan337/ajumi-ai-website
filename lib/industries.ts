export type Industry = {
  slug: string;
  name: string;
  headline: string;
  /** One-line, verb-led summary of how Ajumi AI helps, shown on industry cards. */
  summary: string;
  /** One-line statement of the business problem, shown on industry cards above the summary. */
  pain: string;
  /** Optional card photo, e.g. "/images/industries/restaurants.jpg". */
  image?: string;
  problem: string;
  /** Services we recommend; `points` are the specific things we do for this industry. */
  solutions: { title: string; desc: string; href: string; points: string[] }[];
};

export const industries: Industry[] = [
  {
    slug: "restaurants",
    name: "Restaurants",
    headline: "Fill more tables without relying on delivery apps",
    summary: "Keep your Google listing current, earn more reviews and turn local searches into bookings.",
    pain: "Quiet weeknights, out-of-date listings and delivery-app commissions eat into your margin.",
    problem:
      "Diners decide in seconds from what they see on Google and social media. If your listing is out of date or booking is hard, they go next door.",
    solutions: [
      {
        title: "Google Business Profile",
        desc: "Photos, hours, menu and a booking button, kept current every week.",
        href: "/services",
        points: [
          "Weekly photo and post updates",
          "Menu, hours and holiday times kept in sync",
          "Reserve and order buttons that go to your own system",
        ],
      },
      {
        title: "Local SEO",
        desc: "Show up when people search 'restaurants near me'.",
        href: "/services/new-york-seo-services",
        points: [
          "Rank for 'near me' and cuisine searches in your area",
          "Matching details on Google, Yelp, Apple Maps and TripAdvisor",
          "A simple review-request system, with replies written for you",
        ],
      },
      {
        title: "Social Media",
        desc: "Short videos and posts that bring people through the door.",
        href: "/services/new-york-social-media-services",
        points: [
          "Short videos of your dishes, kitchen and team",
          "Posts planned around specials and slow nights",
          "Local targeting so posts reach people nearby",
        ],
      },
    ],
  },
  {
    slug: "clinics",
    name: "Clinics & Healthcare",
    headline: "Keep your calendar full with the right patients",
    summary: "Answer every call, make booking easy and attract new patients nearby.",
    pain: "Missed calls and clunky booking send new patients to the practice down the road.",
    problem:
      "Patients search for a nearby provider they can trust, and they want to book quickly. Practices lose them with slow sites and unanswered calls.",
    solutions: [
      {
        title: "AI Calling Solutions",
        desc: "Answer calls and book appointments 24/7.",
        href: "/services/new-york-ai-calling-services",
        points: [
          "Answers every call, including evenings and weekends",
          "Books, reschedules and confirms appointments",
          "Handles common questions about hours, location and insurance",
        ],
      },
      {
        title: "Local SEO",
        desc: "Be found for the treatments you offer in your neighborhood.",
        href: "/services/new-york-seo-services",
        points: [
          "Rank for each treatment and service you offer",
          "An accurate Google profile with hours, photos and reviews",
          "Separate pages for each location if you have more than one",
        ],
      },
      {
        title: "Website Development",
        desc: "A fast, clear site with online booking.",
        href: "/services",
        points: [
          "Online booking from any phone in a few taps",
          "Clear pages for each service, provider and insurance plan",
          "Fast load times and accessible design",
        ],
      },
    ],
  },
  {
    slug: "law-firms",
    name: "Law Firms",
    headline: "Get calls from people ready to hire a lawyer",
    summary: "Reach people searching for your practice area and follow up before they call another firm.",
    pain: "Expensive clicks and slow intake hand your cases to faster firms.",
    problem:
      "Clients search when they urgently need help and call the first firm that seems credible. Generic ads and slow follow-up waste budget.",
    solutions: [
      {
        title: "Google and Meta Ads",
        desc: "Reach people searching for your practice area.",
        href: "/services/new-york-paid-ads-services",
        points: [
          "Campaigns built around your practice areas and location",
          "A dedicated landing page for each case type",
          "Call and form tracking, so you know which ads bring clients",
        ],
      },
      {
        title: "AI Chatbot",
        desc: "Answer questions and capture details at any hour.",
        href: "/services/new-york-ai-chatbot-services",
        points: [
          "Answers common questions at any hour",
          "Collects case details so you can screen quickly",
          "Books consultations straight into your calendar",
        ],
      },
      {
        title: "Local SEO",
        desc: "Be visible when someone searches near you.",
        href: "/services/new-york-seo-services",
        points: [
          "Rank for '[practice area] lawyer near me' searches",
          "A Google profile and reviews that build trust",
          "Practice-area pages that answer what clients actually ask",
        ],
      },
    ],
  },
  {
    slug: "contractors",
    name: "Contractors & Home Services",
    headline: "More estimate requests, fewer missed jobs",
    summary: "Catch every call, rank in local map results and keep estimate requests steady.",
    pain: "Calls missed on the job and a lead flow that swings between too busy and too quiet.",
    problem:
      "Homeowners call the first few contractors they find. If you're not near the top or you miss the call, the job goes to someone else.",
    solutions: [
      {
        title: "AI Calling Solutions",
        desc: "Never miss a call, even on the job site.",
        href: "/services/new-york-ai-calling-services",
        points: [
          "Answers every call while you're on site",
          "Collects job type, address and urgency",
          "Books estimates into your calendar and sends you a summary",
        ],
      },
      {
        title: "Local SEO",
        desc: "Rank in the map results for your trade and area.",
        href: "/services/new-york-seo-services",
        points: [
          "Rank in the Google Maps results for your trade",
          "Service-area pages for each town you cover",
          "A review system that turns finished jobs into new reviews",
        ],
      },
      {
        title: "Google Ads",
        desc: "Steady estimate requests with a controlled budget.",
        href: "/services/new-york-paid-ads-services",
        points: [
          "Ads that run only in your service area and hours",
          "A monthly cap so you never overspend",
          "Turn ads up when you need work and down when you're booked",
        ],
      },
    ],
  },
  {
    slug: "real-estate",
    name: "Real Estate",
    headline: "Turn online interest into booked showings",
    summary: "Respond to new leads first, reach local buyers and sellers, and book more showings.",
    pain: "Leads you paid for go cold while you're out showing homes.",
    problem:
      "Buyers and sellers inquire with several agents at once. The one who responds first, and looks most credible, usually wins.",
    solutions: [
      {
        title: "CRM Automation",
        desc: "Automatic follow-up on every new inquiry.",
        href: "/services/new-york-ai-automation-services",
        points: [
          "Instant replies to every new inquiry by text and email",
          "Follow-up that runs for weeks, not days",
          "Every lead and conversation in one place",
        ],
      },
      {
        title: "Meta and Google Ads",
        desc: "Reach buyers and sellers in your neighborhoods.",
        href: "/services/new-york-paid-ads-services",
        points: [
          "Seller campaigns in the neighborhoods you farm",
          "Buyer ads for new listings and open houses",
          "Retargeting for people who viewed your listings",
        ],
      },
      {
        title: "Website Development",
        desc: "Listing pages that load fast and capture inquiries.",
        href: "/services",
        points: [
          "Fast listing pages with a clear way to book a showing",
          "Neighborhood guides that rank in local search",
          "Home-valuation forms that capture seller leads",
        ],
      },
    ],
  },
  {
    slug: "yachting",
    name: "Yachting & Marine",
    headline: "Book more charters and win high-value clients",
    summary: "Showcase your fleet, reach affluent travelers and answer charter inquiries at any hour.",
    pain: "Empty off-season weeks, and overnight inquiries answered too late.",
    problem:
      "Charter guests and yacht buyers expect a premium experience before they ever step aboard. A dated website, slow replies and weak visuals send them to a competitor.",
    solutions: [
      {
        title: "Website Development",
        desc: "A polished site with fleet galleries and easy charter inquiries.",
        href: "/services/new-york-website-development-services",
        points: [
          "Fleet galleries with high-quality photos and video",
          "Clear yacht specs, itineraries and pricing guides",
          "Inquiry forms that capture dates, guests and budget",
        ],
      },
      {
        title: "Meta and Google Ads",
        desc: "Reach affluent travelers and buyers when they're planning.",
        href: "/services/new-york-paid-ads-services",
        points: [
          "Campaigns timed to when clients plan their trips",
          "Targeting by travel interests and location",
          "Retargeting visitors who viewed specific yachts",
        ],
      },
      {
        title: "AI Chatbot",
        desc: "Answer availability and pricing questions at any hour.",
        href: "/services/new-york-ai-chatbot-services",
        points: [
          "Answers availability and pricing questions instantly",
          "Works across time zones, around the clock",
          "Hands qualified inquiries to your team with full details",
        ],
      },
    ],
  },
  {
    slug: "aviation",
    name: "Aviation",
    headline: "Fill more seats, flights and training slots",
    summary: "Answer quote requests around the clock, rank for your services and follow up automatically.",
    pain: "Quote requests go cold while training slots and aircraft sit idle.",
    problem:
      "Charter clients, flight students and aircraft owners compare providers carefully. If you're hard to find or slow to quote, they book elsewhere.",
    solutions: [
      {
        title: "AI Calling Solutions",
        desc: "Answer calls and handle quote requests around the clock.",
        href: "/services/new-york-ai-calling-services",
        points: [
          "Answers calls 24/7, including late-night charter requests",
          "Captures route, dates and passenger details for quotes",
          "Books discovery flights and training sessions",
        ],
      },
      {
        title: "SEO",
        desc: "Rank for charter, flight training and aircraft services.",
        href: "/services/new-york-seo-services",
        points: [
          "Rank for charter, flight school and maintenance searches",
          "Pages for each aircraft, route and training program",
          "Safety, certifications and experience shown clearly",
        ],
      },
      {
        title: "CRM Automation",
        desc: "Follow up on every quote and inquiry automatically.",
        href: "/services/new-york-crm-services",
        points: [
          "Instant follow-up on every quote request",
          "Reminders for students and repeat clients",
          "One view of every inquiry and booking",
        ],
      },
    ],
  },
  {
    slug: "construction",
    name: "Construction",
    headline: "Win bigger projects with a steady pipeline",
    summary: "Show your best projects, get found for new bids and follow up on every inquiry.",
    pain: "Gaps between big projects, and bid requests lost in the inbox.",
    problem:
      "Developers, property owners and businesses shortlist builders they can trust. Without a strong portfolio online and quick follow-up on bids, you lose work you could have won.",
    solutions: [
      {
        title: "Website Development",
        desc: "Project portfolios that show your scale and quality.",
        href: "/services/new-york-website-development-services",
        points: [
          "Project case studies with scope, timeline and photos",
          "Separate pages for commercial and residential work",
          "Clear bid and RFP request forms",
        ],
      },
      {
        title: "SEO",
        desc: "Be found for commercial and residential projects in your region.",
        href: "/services/new-york-seo-services",
        points: [
          "Rank for commercial, residential and specialist work in your region",
          "Location pages for the areas you build in",
          "Content that answers what developers and owners search for",
        ],
      },
      {
        title: "CRM Automation",
        desc: "Track every bid and follow up on time.",
        href: "/services/new-york-crm-services",
        points: [
          "Every bid and inquiry tracked in one pipeline",
          "Automatic reminders before deadlines and follow-ups",
          "See which sources bring your best projects",
        ],
      },
    ],
  },
  {
    slug: "education",
    name: "Education",
    headline: "Grow enrollment with families and students",
    summary: "Answer admissions questions instantly and reach families during enrollment season.",
    pain: "Inquiries that never become applications, and seats left empty.",
    problem:
      "Students and parents research schools and programs for weeks before applying. If your information is hard to find or questions go unanswered, they enroll somewhere else.",
    solutions: [
      {
        title: "AI Chatbot",
        desc: "Answer admissions questions instantly, day or night.",
        href: "/services/new-york-ai-chatbot-services",
        points: [
          "Answers admissions questions 24/7 on your website",
          "Shares fees, deadlines and requirements instantly",
          "Books tours, open days and calls with admissions",
        ],
      },
      {
        title: "Social Media",
        desc: "Show campus life and student success where families are looking.",
        href: "/services/new-york-social-media-services",
        points: [
          "Content that shows real student life and outcomes",
          "Campaigns around open days and application deadlines",
          "Separate messaging for parents and for students",
        ],
      },
      {
        title: "Google and Meta Ads",
        desc: "Reach prospective students during enrollment season.",
        href: "/services/new-york-paid-ads-services",
        points: [
          "Ads timed to your enrollment and application season",
          "Targeting families in the areas you recruit from",
          "Retargeting people who visited but didn't apply",
        ],
      },
    ],
  },
  {
    slug: "government",
    name: "Government & Public Sector",
    headline: "Serve residents faster without stretching your staff",
    summary: "Answer resident questions 24/7, make services easy to find online and keep the public informed.",
    pain: "Phone lines jammed with routine questions, and a website residents can't navigate.",
    problem:
      "Residents expect to find answers and complete services online as easily as anywhere else. When the website is confusing and the phone is the only option, staff lose their day to routine questions and residents lose patience.",
    solutions: [
      {
        title: "AI Calling Solutions",
        desc: "Answer resident calls 24/7 and route the rest to the right team.",
        href: "/services/new-york-ai-calling-services",
        points: [
          "Answers routine questions about hours, permits and services",
          "Routes complex or sensitive calls to the right department",
          "Handles call spikes during storms, deadlines and elections",
        ],
      },
      {
        title: "AI Chatbot",
        desc: "Help residents find answers and forms at any hour.",
        href: "/services/new-york-ai-chatbot-services",
        points: [
          "Answers only from information your department approves",
          "Links residents straight to the right form or page",
          "Supports the languages your community speaks",
        ],
      },
      {
        title: "Website Development",
        desc: "An accessible site built around what residents need to do.",
        href: "/services/new-york-website-development-services",
        points: [
          "Service pages organized by resident task, not by department",
          "Built and tested against WCAG 2.1 AA accessibility guidelines",
          "Fast, mobile-friendly pages with search that finds things",
        ],
      },
    ],
  },
];

export function getIndustry(slug: string): Industry | undefined {
  return industries.find((i) => i.slug === slug);
}

/** Two-digit display number ("01", "02"…) based on the industry's position in the list. */
export function industryNumber(slug: string): string {
  return String(industries.findIndex((i) => i.slug === slug) + 1).padStart(2, "0");
}

/** Service filters for the /industries page, matched against each industry's solution titles. */
export const industryServiceTags = [
  { id: "seo", label: "SEO & Local SEO", match: /seo|business profile/i },
  { id: "ads", label: "Google & Meta Ads", match: /ads/i },
  { id: "ai-calling", label: "AI Calling", match: /calling/i },
  { id: "ai-chatbot", label: "AI Chatbot", match: /chatbot/i },
  { id: "crm", label: "CRM Automation", match: /crm/i },
  { id: "website", label: "Website Development", match: /website/i },
  { id: "social", label: "Social Media", match: /social/i },
] as const;

export type IndustryServiceTagId = (typeof industryServiceTags)[number]["id"];

export function industryServiceIds(industry: Industry): IndustryServiceTagId[] {
  return industryServiceTags
    .filter((tag) => industry.solutions.some((s) => tag.match.test(s.title)))
    .map((tag) => tag.id);
}
