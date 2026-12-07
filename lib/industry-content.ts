/**
 * Long-form content for each industry page (/industries/[slug]).
 *
 * Kept separate from lib/industries.ts on purpose: that file is imported by the
 * Navbar and cards on every page, so it stays small. This file is only used by
 * the server-rendered industry pages.
 */

export type IndustryContent = {
  /**
   * Problems the client recognises, each with what it really costs them,
   * how Ajumi AI solves it (`fix`) and the technology that does the work (`tech`).
   * `short` is a lowercase name for the problem, used in "How Ajumi AI will solve {short}".
   */
  painPoints: { title: string; short: string; detail: string; fix: string; tech: string[] }[];
  /** Why acting now matters. */
  stakes: { headline: string; body: string };
  /** The three revenue levers, written for the owner/CEO: more leads, better marketing, automated sales. */
  growthPlan: { leads: string; marketing: string; automation: string };
  /** What changes, phrased from the client's side. */
  beforeAfter: { before: string; after: string }[];
  /** What the first three months with Ajumi look like. */
  firstNinetyDays: { phase: string; title: string; detail: string }[];
  faqs: { q: string; a: string }[];
  /** Industry-specific closing call to action. */
  cta: { title: string; highlight: string; text: string };
  /**
   * Optional wording overrides for industries where the default revenue-focused
   * headings don't fit (e.g. government serves residents, not customers).
   */
  framing?: {
    painTitle?: { lead: string; highlight: string };
    painIntro?: string;
    growthEyebrow?: string;
    growthTitle?: string;
    growthIntro?: string;
    growthLabels?: Partial<Record<"leads" | "marketing" | "automation", string>>;
  };
};

export const industryContent: Record<string, IndustryContent> = {
  restaurants: {
    painPoints: [
      {
        title: "Slow nights and empty tables",
        short: "slow nights",
        detail:
          "Weekends are busy, but Monday to Wednesday the dining room sits half empty while rent, staff and food costs stay exactly the same.",
        fix:
          "We run local Meta and Instagram ads and short videos aimed at people within a few miles, promoting offers on your quietest nights, and send automatic text and email offers to past guests so weekday tables fill.",
        tech: ["Meta Ads", "Short-form video", "SMS & email automation"],
      },
      {
        title: "Few reviews, or unanswered ones",
        short: "unanswered reviews",
        detail:
          "A handful of old reviews, or a bad one with no reply, is often the first thing a diner reads about you. Many pick the place down the street with fresher praise.",
        fix:
          "After every visit, a review request goes out automatically by text. AI drafts a reply to every review in your voice, so your rating climbs and no complaint is left unanswered.",
        tech: ["Review automation", "AI-drafted replies", "Google Business Profile"],
      },
      {
        title: "Menu and hours wrong online",
        short: "wrong listings",
        detail:
          "Google, Yelp and the delivery apps all show different hours and an old menu. Guests arrive to a closed door or ask for dishes you no longer serve, and they blame you.",
        fix:
          "We manage your Google Business Profile and keep hours, menu and holiday times in sync on Yelp, Apple Maps and TripAdvisor from one place, so every listing is correct.",
        tech: ["Google Business Profile", "Listing sync", "Local SEO"],
      },
      {
        title: "Delivery apps take a big cut",
        short: "delivery-app fees",
        detail:
          "Commission on every app order eats into your margin, and the app keeps the customer relationship instead of you.",
        fix:
          "We add commission-free booking and ordering buttons to your Google listing, website and social profiles, and save guest contacts so you can market to them directly.",
        tech: ["Direct ordering links", "Guest CRM", "Website"],
      },
    ],
    stakes: {
      headline: "Every empty table is revenue you've already paid for.",
      body: "Your rent, staff and ingredients are paid whether the room is full or not. When someone searching 'dinner near me' finds a stale listing or can't book in two taps, they don't call to check. They go somewhere else, and you never know they were looking.",
    },
    growthPlan: {
      leads: "More 'near me' searches, map views and direction requests turned into reservations.",
      marketing: "Video and local ads that fill your slowest nights, not your busiest ones.",
      automation: "Review requests, replies and guest offers that run without your staff lifting a finger.",
    },
    beforeAfter: [
      { before: "Quiet weekday nights", after: "Posts and offers aimed at your slowest nights" },
      { before: "Old reviews with no replies", after: "A steady flow of new reviews, every one answered" },
      { before: "Wrong hours on three different sites", after: "One accurate listing everywhere diners look" },
      { before: "Most online orders through delivery apps", after: "More guests booking and ordering with you directly" },
    ],
    firstNinetyDays: [
      {
        phase: "Weeks 1–2",
        title: "Listing and review audit",
        detail:
          "We check how you appear on Google, Maps and review sites next to the restaurants you compete with, and fix wrong hours, menus and photos first.",
      },
      {
        phase: "Weeks 3–6",
        title: "Visibility and bookings",
        detail:
          "We optimize your profile for local searches, set up review requests and make booking or direct ordering one tap away.",
      },
      {
        phase: "Months 2–3",
        title: "Fill the slow nights",
        detail:
          "Social content and local offers built around your quietest days, with a monthly report on calls, bookings and direction requests.",
      },
    ],
    faqs: [
      {
        q: "We already use OpenTable, Resy or Toast. Do we need to switch?",
        a: "No. We work with the booking and ordering tools you already have, and point your Google listing, website and social posts to them.",
      },
      {
        q: "Can you get rid of a bad review?",
        a: "Nobody can legitimately remove an honest review. What we do is reply professionally, flag reviews that break Google's rules, and bring in enough new reviews from happy guests that one bad night doesn't define you.",
      },
      {
        q: "We only have one location. Is this worth it?",
        a: "Yes. Local search is where single-location restaurants compete best, because Google shows nearby places first. You don't need a big brand, just a complete, active listing and steady reviews.",
      },
      {
        q: "How soon will we see more covers?",
        a: "Fixing your listing and reviews often shows up in calls and direction requests within weeks. Rankings and social growth build over two to three months.",
      },
    ],
    cta: {
      title: "Ready to fill",
      highlight: "more tables?",
      text: "Book a free audit of your Google listing and reviews. We'll show you exactly what diners see today and what to fix first.",
    },
  },

  clinics: {
    painPoints: [
      {
        title: "Missed calls after hours",
        short: "missed calls",
        detail:
          "Patients often call in the evening or at lunch, when the front desk is busy or closed. Voicemails rarely get a callback in time, so they book with the next practice.",
        fix:
          "An AI voice agent answers every call 24/7 in your practice's name, books the appointment into your calendar and texts a confirmation. Urgent calls go straight to your staff.",
        tech: ["AI voice agent", "Calendar integration", "SMS confirmations"],
      },
      {
        title: "Hard-to-use booking",
        short: "booking drop-offs",
        detail:
          "If booking means a phone call, a long form or a website that breaks on mobile, many patients give up halfway through.",
        fix:
          "We build a mobile-first booking flow patients finish in a few taps, linked from your website, Google profile and ads, with automatic reminders that cut no-shows.",
        tech: ["Online booking", "Automated reminders", "Mobile-first website"],
      },
      {
        title: "Too few new-patient inquiries",
        short: "low patient inquiries",
        detail:
          "Your existing patients are loyal, but growth has stalled because new patients searching nearby aren't finding you.",
        fix:
          "Local SEO and Google Ads for the treatments you want more of, with a page for each service and location, so nearby patients searching right now find you first.",
        tech: ["Local SEO", "Google Ads", "Treatment landing pages"],
      },
      {
        title: "Front desk stretched thin",
        short: "front-desk overload",
        detail:
          "Staff spend hours answering the same questions about hours, insurance and directions instead of looking after the patients in front of them.",
        fix:
          "An AI chatbot and voice agent handle routine questions about hours, insurance and directions, and log every conversation in your CRM so staff only step in when needed.",
        tech: ["AI chatbot", "AI voice agent", "CRM logging"],
      },
    ],
    stakes: {
      headline: "Each unanswered call is a patient choosing another provider.",
      body: "People looking for care usually want an appointment this week, not next month. They call two or three practices and book with whoever answers and offers a time. A full schedule depends as much on how fast you respond as on how good your care is.",
    },
    growthPlan: {
      leads: "New patients from local search and ads for your highest-value treatments.",
      marketing: "Treatment pages, reviews and ads that make you the obvious choice nearby.",
      automation: "Calls, bookings, reminders and routine questions handled by AI around the clock.",
    },
    beforeAfter: [
      { before: "Calls going to voicemail after 5pm", after: "Every call answered and booked, day or night" },
      { before: "Booking only by phone", after: "Patients book online in a few taps" },
      { before: "Hidden behind larger practices in search", after: "Visible for the treatments you want more of" },
      { before: "Staff repeating the same answers all day", after: "Routine questions handled automatically" },
    ],
    firstNinetyDays: [
      {
        phase: "Weeks 1–2",
        title: "Patient journey audit",
        detail:
          "We call your practice, try to book online and search for your services the way a new patient would, then show you where patients drop off.",
      },
      {
        phase: "Weeks 3–6",
        title: "Answer and book",
        detail:
          "We set up AI call answering and online booking around your schedule and the questions your front desk hears most.",
      },
      {
        phase: "Months 2–3",
        title: "Grow new patients",
        detail:
          "Local SEO for the treatments you want to grow, with monthly reporting on calls, bookings and new-patient inquiries.",
      },
    ],
    faqs: [
      {
        q: "How do you handle patient privacy?",
        a: "We set up calls, chat and forms to collect only what's needed to book an appointment, and we work with you and your compliance team on how that information is stored and who can see it.",
      },
      {
        q: "Will an AI voice put patients off?",
        a: "The assistant uses your practice's name, tone and answers, and it hands the call to your staff whenever a caller needs a person or something sounds urgent.",
      },
      {
        q: "Does it work with our scheduling system?",
        a: "Often, yes. We start by checking which system you use and how it can connect. Where a direct connection isn't possible, bookings come through to your team in a form that's quick to confirm.",
      },
      {
        q: "We have several locations. Can you help each one?",
        a: "Yes. Each location gets its own Google profile, page and local rankings, so patients find the clinic nearest to them.",
      },
    ],
    cta: {
      title: "Ready for a",
      highlight: "fuller calendar?",
      text: "Get a free patient-journey audit. We'll test your phones, booking and search visibility and show you where new patients are slipping away.",
    },
  },

  "law-firms": {
    painPoints: [
      {
        title: "Paying for clicks that don't call",
        short: "wasted ad spend",
        detail:
          "Legal keywords are some of the most expensive online. When ads reach the wrong people or land on a generic homepage, the budget goes and the phone stays quiet.",
        fix:
          "We rebuild campaigns around specific case types and locations, send each one to its own landing page and trace every call and form back to the keyword, so budget moves to what signs clients.",
        tech: ["Google Ads", "Call tracking", "Case-type landing pages"],
      },
      {
        title: "Slow follow-up on new inquiries",
        short: "slow follow-up",
        detail:
          "A potential client fills in a form at 9pm and hears back the next afternoon. By then they've already spoken to another firm.",
        fix:
          "An AI chatbot and voice agent reply within seconds at any hour, collect the facts of the matter and book a consultation into your calendar. Your CRM follows up until they book.",
        tech: ["AI chatbot", "AI voice agent", "CRM follow-up"],
      },
      {
        title: "Hard to stand out from other firms",
        short: "a crowded market",
        detail:
          "Every firm says it's experienced and fights for its clients. Without clear proof and a focused message, you look like all the others.",
        fix:
          "Practice-area pages built around the questions clients actually ask, backed by reviews and results you approve, so you rank locally and look like the specialist.",
        tech: ["Local SEO", "Review automation", "Practice-area content"],
      },
      {
        title: "Too many unqualified leads",
        short: "unqualified leads",
        detail:
          "Your team spends hours on calls about matters you don't handle, or cases outside your area.",
        fix:
          "AI intake screens every inquiry by case type, location and urgency before it reaches you. Matters you don't take get a polite referral instead of an hour of your team's time.",
        tech: ["AI intake screening", "Lead scoring", "CRM routing"],
      },
    ],
    stakes: {
      headline: "In legal, the first credible firm to respond usually gets the case.",
      body: "People rarely look for a lawyer casually. They search when something has gone wrong, contact several firms at once and choose the one that answers first and sounds like it understands their problem. Every hour of delay hands the case to a competitor.",
    },
    growthPlan: {
      leads: "Calls and consultations from people searching for your practice area right now.",
      marketing: "Ads and pages for each case type, measured on signed clients, not clicks.",
      automation: "24/7 intake that screens, books and follows up before another firm calls back.",
    },
    beforeAfter: [
      { before: "Ad spend with no clear return", after: "Every call and form traced to the ad that produced it" },
      { before: "Inquiries waiting overnight", after: "Instant replies and booked consultations, 24/7" },
      { before: "A website that sounds like every other firm", after: "Pages that speak to each client's situation" },
      { before: "Hours spent on matters you don't take", after: "Leads screened before they reach your team" },
    ],
    firstNinetyDays: [
      {
        phase: "Weeks 1–2",
        title: "Lead and spend audit",
        detail:
          "We review where your current inquiries come from, what each one costs and how quickly your team responds.",
      },
      {
        phase: "Weeks 3–6",
        title: "Capture and respond",
        detail:
          "We launch focused campaigns and landing pages for your priority practice areas, with a chatbot that screens inquiries and books consultations around the clock.",
      },
      {
        phase: "Months 2–3",
        title: "Cut wasted spend",
        detail:
          "We move budget to the searches and ads that bring consultations and retained clients, and build local SEO so you rely less on paid clicks over time.",
      },
    ],
    faqs: [
      {
        q: "Do you follow legal advertising rules?",
        a: "Every ad, page and chatbot answer is reviewed and approved by your firm before it goes live, so you stay in control of what's said about your practice under your jurisdiction's rules.",
      },
      {
        q: "Will the chatbot give legal advice?",
        a: "No. It answers general questions about your firm, collects details about the matter and books a consultation. Anything that needs legal judgement goes to your team.",
      },
      {
        q: "Our practice area is very competitive. Can ads still work?",
        a: "Yes, if they're tightly targeted. We focus on specific case types, locations and searches that show real intent, rather than broad keywords that burn budget.",
      },
      {
        q: "How do we know which leads become clients?",
        a: "We track calls and forms by source. With your input on which ones you sign, we show you the real cost of each new client, not just the cost per click.",
      },
    ],
    cta: {
      title: "Ready for calls from",
      highlight: "people ready to hire?",
      text: "Book a free audit of your ads and intake. We'll show you where leads are leaking and what that's costing you.",
    },
  },

  contractors: {
    painPoints: [
      {
        title: "Missed calls while on a job",
        short: "missed calls",
        detail:
          "You can't answer with a drill in your hand or from the top of a ladder. Homeowners don't leave voicemails; they call the next contractor on the list.",
        fix:
          "An AI voice agent answers every call while you work, collects the job type, address and urgency, books the estimate and texts you a summary. Emergencies are forwarded to your phone.",
        tech: ["AI voice agent", "Calendar booking", "SMS job summaries"],
      },
      {
        title: "Feast-or-famine lead flow",
        short: "uneven lead flow",
        detail:
          "Some months you're turning work away, others you're chasing jobs. That makes it hard to plan crews, order materials or grow.",
        fix:
          "Google Ads limited to your service area and hours, with a monthly cap you turn up when it's quiet and down when you're booked, backed by local SEO that keeps calls coming without paying per click.",
        tech: ["Google Ads", "Local SEO", "Budget controls"],
      },
      {
        title: "Competitors ranking above you",
        short: "low rankings",
        detail:
          "Companies with worse reviews show up first on Google Maps, so they get the calls you should be getting.",
        fix:
          "We rebuild your Google Business Profile, add a page for every town and service you cover, and send review requests automatically after each job so you climb the map results.",
        tech: ["Google Business Profile", "Service-area pages", "Review automation"],
      },
      {
        title: "Paying for shared leads",
        short: "shared leads",
        detail:
          "Leads from lead-selling sites go to several contractors at once, so every job turns into a race to the lowest price.",
        fix:
          "Your own ads, listing and website bring in leads that come only to you, tracked in a CRM so you can see what each won job cost.",
        tech: ["Exclusive lead generation", "CRM pipeline", "Call tracking"],
      },
    ],
    stakes: {
      headline: "The job goes to whoever picks up the phone.",
      body: "When a pipe bursts or the AC dies, homeowners call the first two or three businesses they find and book whoever answers. You can be the best in town, but if you're not near the top of the map or you miss the call, someone else gets the job and the review.",
    },
    growthPlan: {
      leads: "Exclusive calls and estimate requests from homeowners in the towns you serve.",
      marketing: "Map rankings and ads you can turn up or down to match your crew's capacity.",
      automation: "Every call answered, every estimate booked and every finished job turned into a review.",
    },
    beforeAfter: [
      { before: "Calls missed while you're working", after: "Every call answered and every estimate booked" },
      { before: "Busy one month, quiet the next", after: "A steady pipeline you can plan crews around" },
      { before: "Paying for shared leads", after: "Your own leads, from your own listing and ads" },
      { before: "Ranked below competitors", after: "Showing up in the map results for your trade" },
    ],
    firstNinetyDays: [
      {
        phase: "Weeks 1–2",
        title: "Visibility audit",
        detail:
          "We check where you rank on Google Maps for your main services and towns, and how many calls go unanswered today.",
      },
      {
        phase: "Weeks 3–6",
        title: "Never miss a call",
        detail:
          "AI call answering goes live, your Google profile is rebuilt and review requests start going out after each finished job.",
      },
      {
        phase: "Months 2–3",
        title: "Steady the pipeline",
        detail:
          "Local SEO plus tightly targeted Google Ads that you can turn up in slow months and down when you're booked out.",
      },
    ],
    faqs: [
      {
        q: "I run a small crew. Is this overkill?",
        a: "No. Small crews lose the most from missed calls, because there's nobody in the office to pick up. Answering every call is often the quickest win.",
      },
      {
        q: "Can it handle emergency calls?",
        a: "Yes. You decide what counts as urgent, and those calls are flagged or passed straight to you instead of waiting for a callback.",
      },
      {
        q: "Will I be locked into a big ad budget?",
        a: "No. You set a monthly cap, and we scale it up or down with your workload.",
      },
      {
        q: "Can you target only the areas I serve?",
        a: "Yes. Ads and service pages are built around the towns and zip codes you actually cover, so you don't pay for calls from too far away.",
      },
    ],
    cta: {
      title: "Ready for",
      highlight: "a steady pipeline?",
      text: "Book a free audit. We'll check your Google Maps ranking and missed calls, and show you how many jobs you could be winning.",
    },
  },

  "real-estate": {
    painPoints: [
      {
        title: "Slow response to new leads",
        short: "slow responses",
        detail:
          "Buyers and sellers inquire with several agents at the same time. If you reply hours later, they've usually booked a showing with someone else.",
        fix:
          "Every inquiry from your portals, ads and website gets an instant personal text and email, and an AI assistant offers showing times, in seconds, day or night.",
        tech: ["CRM automation", "AI assistant", "Instant SMS & email"],
      },
      {
        title: "Spending on leads that never reply",
        short: "unresponsive leads",
        detail:
          "Portal and ad leads go cold because follow-up stops after the first message or two.",
        fix:
          "Automated follow-up keeps in touch for months with new listings, market updates and check-ins written in your voice, and alerts you the moment a lead replies.",
        tech: ["HubSpot / CRM nurture", "Lead alerts", "Email & SMS"],
      },
      {
        title: "Little local visibility",
        short: "low local visibility",
        detail:
          "When people search for agents or homes in your neighborhoods, the big portals and larger brokerages show up and you don't.",
        fix:
          "Neighborhood guides, a strong Google profile and seller-focused content that rank for searches in the areas you farm.",
        tech: ["Local SEO", "Neighborhood pages", "Google Business Profile"],
      },
      {
        title: "Listings that don't stand out",
        short: "listings that blend in",
        detail:
          "Basic photos and a generic description make great properties look average online, and sellers notice.",
        fix:
          "Fast listing pages with full galleries and video, promoted with Meta and Google ads to local buyers and shown again to people who viewed them.",
        tech: ["Listing pages", "Meta Ads", "Retargeting"],
      },
    ],
    stakes: {
      headline: "Speed and trust decide who gets the listing.",
      body: "Most buyers and sellers pick the agent who responds first and looks most established online. A lead you paid for but answered late is money handed to a competitor, and a seller who can't find you in local search will never know you exist.",
    },
    growthPlan: {
      leads: "Buyer and seller leads from your neighborhoods, plus home-valuation offers that reach sellers early.",
      marketing: "Listing ads and local content that make you the agent people recognize.",
      automation: "Instant replies and months of follow-up, so the leads you pay for stop going cold.",
    },
    beforeAfter: [
      { before: "Leads waiting hours for a reply", after: "Every inquiry answered instantly, day or night" },
      { before: "Follow-up that stops after two messages", after: "Automatic follow-up until they're ready to move" },
      { before: "Invisible behind the big portals", after: "Found for your neighborhoods and listings" },
      { before: "Ad spend on people who never reply", after: "Ads aimed at active buyers and sellers nearby" },
    ],
    firstNinetyDays: [
      {
        phase: "Weeks 1–2",
        title: "Lead flow audit",
        detail: "We trace where your leads come from, how fast they're answered and where they drop off.",
      },
      {
        phase: "Weeks 3–6",
        title: "Respond first",
        detail:
          "CRM automation goes live with instant replies and long-term follow-up, connected to the lead sources you already use.",
      },
      {
        phase: "Months 2–3",
        title: "Win more listings",
        detail:
          "Seller-focused ads and neighborhood content that build your name locally, with monthly reporting on leads, showings and appointments.",
      },
    ],
    faqs: [
      {
        q: "I already use a CRM. Do I need a new one?",
        a: "Not necessarily. We look at what you use now first. Often we can automate it as it is; if it's holding you back, we'll recommend an alternative and move your contacts over.",
      },
      {
        q: "Will automated messages feel robotic?",
        a: "They're written in your voice and stop as soon as a lead replies, so the conversation carries on with you.",
      },
      {
        q: "Can you bring in seller leads, not just buyers?",
        a: "Yes. Home-valuation offers, neighborhood market updates and seller-focused ads are designed to reach homeowners before they choose an agent.",
      },
      {
        q: "I'm part of a brokerage. Can I still do this?",
        a: "Yes. We work with individual agents and teams as well as brokerages, within your brokerage's branding and advertising guidelines.",
      },
    ],
    cta: {
      title: "Ready to",
      highlight: "respond first?",
      text: "Book a free audit of your lead follow-up. We'll show you how many inquiries are going cold and how to win them back.",
    },
  },

  yachting: {
    painPoints: [
      {
        title: "Seasonal swings in bookings",
        short: "seasonal swings",
        detail:
          "Peak season is fully booked, but shoulder and off-season weeks sit empty while berthing, crew and maintenance costs keep running.",
        fix:
          "Meta and Google campaigns timed to when your guests plan, aimed at shoulder and off-season dates, plus automatic offers inviting past guests to book again.",
        tech: ["Meta Ads", "Google Ads", "Past-guest email campaigns"],
      },
      {
        title: "Slow replies to charter inquiries",
        short: "slow replies",
        detail:
          "Clients in other time zones send inquiries overnight. By the time you reply with availability, they've booked through a broker or another operator.",
        fix:
          "An AI concierge chatbot answers availability, capacity and pricing questions in any time zone, captures dates, guests and budget, and hands each qualified inquiry to your team.",
        tech: ["AI chatbot", "24/7 inquiry capture", "CRM handoff"],
      },
      {
        title: "Visuals that don't match the experience",
        short: "weak visuals",
        detail:
          "Your yachts are premium, but dated photos and a slow website make them look ordinary next to competitors.",
        fix:
          "A fast, premium website built around your best photography and video, with a page for each yacht showing specs, itineraries and pricing guides.",
        tech: ["Website development", "Fleet galleries", "Video"],
      },
      {
        title: "Relying on brokers and commissions",
        short: "broker dependence",
        detail:
          "Most bookings come through third parties who take a share and keep the client relationship.",
        fix:
          "Your own ads and website bring in direct bookings, and a CRM keeps every guest's details so repeat charters come to you, not a broker.",
        tech: ["Direct-booking funnel", "Guest CRM", "Retargeting"],
      },
    ],
    stakes: {
      headline: "High-value clients judge you before they ever step aboard.",
      body: "Charter guests and buyers are used to premium service. They compare operators on how the website looks, how quickly questions are answered and how easy it is to book. A slow reply or a dated gallery is enough to lose a booking worth thousands.",
    },
    growthPlan: {
      leads: "Direct charter inquiries from affluent travelers in the markets your guests come from.",
      marketing: "A brand that looks as premium as your fleet, with ads aimed at shoulder dates.",
      automation: "Inquiries answered instantly in every time zone, and past guests invited back automatically.",
    },
    beforeAfter: [
      { before: "Overnight inquiries answered the next day", after: "Instant answers in any time zone" },
      { before: "A dated website and gallery", after: "A site that feels as premium as your fleet" },
      { before: "Empty weeks outside peak season", after: "Campaigns that fill shoulder and off-season dates" },
      { before: "Most bookings through brokers", after: "More direct bookings and repeat clients" },
    ],
    firstNinetyDays: [
      {
        phase: "Weeks 1–2",
        title: "Brand and booking review",
        detail:
          "We compare your website, visuals and inquiry process with the operators you compete against and map where clients drop off.",
      },
      {
        phase: "Weeks 3–8",
        title: "A premium presence",
        detail:
          "We rebuild your site and fleet pages around your best imagery, with a chatbot that handles inquiries around the clock.",
      },
      {
        phase: "Months 2–3",
        title: "Fill the calendar",
        detail:
          "Ads timed to booking season and aimed at shoulder dates, with reporting on inquiries and confirmed charters.",
      },
    ],
    faqs: [
      {
        q: "We don't have great photos yet. Can you still help?",
        a: "Yes. We'll tell you exactly which shots and videos you need, and design the site so it can launch with what you have and improve as new content arrives.",
      },
      {
        q: "Can you reach clients outside our country?",
        a: "Yes. Campaigns can target travelers in the regions your clients come from, timed to when they usually plan their trips.",
      },
      {
        q: "We sell yachts as well as charter them. Can you help with both?",
        a: "Yes. Charter guests and buyers are different audiences, so we build separate pages and campaigns for each while keeping one brand.",
      },
      {
        q: "Does a chatbot suit a luxury brand?",
        a: "It's set up in your tone and answers the practical questions quickly, such as availability, capacity and pricing guides, then passes the client to your team for the personal conversation.",
      },
    ],
    cta: {
      title: "Ready to book",
      highlight: "more charters?",
      text: "Book a free review of your website and inquiry process. We'll show you how you compare with competing operators and what to fix first.",
    },
  },

  aviation: {
    painPoints: [
      {
        title: "Quote requests that go cold",
        short: "cold quote requests",
        detail:
          "Charter clients request quotes from several operators at once. If your reply takes hours, the trip is often booked elsewhere.",
        fix:
          "An AI voice agent and quote form capture route, dates, passengers and aircraft preference at any hour. Your CRM confirms instantly and follows up until the quote is accepted.",
        tech: ["AI voice agent", "Quote capture forms", "CRM follow-up"],
      },
      {
        title: "Little visibility beyond word of mouth",
        short: "low visibility",
        detail:
          "Referrals keep you going, but new clients searching online for charter, flight training or aircraft services can't find you.",
        fix:
          "SEO pages for every aircraft, route, training program and maintenance service, so people searching for exactly what you offer find you.",
        tech: ["SEO", "Service pages", "Google Analytics"],
      },
      {
        title: "Hard to show safety and credibility online",
        short: "the credibility gap",
        detail:
          "Your safety record, certifications and experience are your biggest strengths, yet your website barely mentions them.",
        fix:
          "We put your certifications, safety record and experience front and center on every page, using only what you provide and approve.",
        tech: ["Website development", "Trust pages", "Review automation"],
      },
      {
        title: "Unused training slots and aircraft time",
        short: "idle aircraft time",
        detail: "Every empty training slot and idle aircraft costs you money on a day that will never come back.",
        fix:
          "Automatic reminders, rebooking prompts and last-minute availability messages go to students and past clients, so open slots and empty legs get filled.",
        tech: ["SMS & email automation", "CRM segments", "Booking links"],
      },
    ],
    stakes: {
      headline: "In aviation, trust and speed win the booking.",
      body: "Clients are trusting you with their safety and often with tight schedules. They choose operators who look professional online, answer quickly and make their credentials easy to see. Anything less and they move on to someone who does.",
    },
    growthPlan: {
      leads: "Charter, training and maintenance inquiries from search, not just referrals.",
      marketing: "Pages that lead with safety and credentials, the things clients check first.",
      automation: "24/7 quote capture, instant follow-up and reminders that keep aircraft and instructors busy.",
    },
    beforeAfter: [
      { before: "Quote requests answered hours later", after: "Every request captured and followed up instantly" },
      { before: "Clients mostly from referrals", after: "Steady new inquiries from search" },
      { before: "Credentials buried on your site", after: "Safety and experience front and center" },
      { before: "Unused training slots and aircraft time", after: "Reminders and follow-up that fill your schedule" },
    ],
    firstNinetyDays: [
      {
        phase: "Weeks 1–2",
        title: "Inquiry and search audit",
        detail:
          "We test how fast quote requests and calls are handled, and check where you appear for charter, training and maintenance searches.",
      },
      {
        phase: "Weeks 3–6",
        title: "Capture every request",
        detail: "AI call answering and CRM follow-up go live, so no quote request or student inquiry waits.",
      },
      {
        phase: "Months 2–3",
        title: "Grow visibility",
        detail:
          "SEO for your aircraft, routes and programs, with pages that put your safety record and credentials first.",
      },
    ],
    faqs: [
      {
        q: "We serve charter clients and flight students. Can you handle both?",
        a: "Yes. They search differently and need different follow-up, so we build separate pages, call flows and follow-up sequences for each.",
      },
      {
        q: "Can the AI give charter quotes?",
        a: "It collects everything you need to quote, such as route, dates, passengers and aircraft preference, and sends it to your team. Pricing stays with you unless you choose to share guide prices.",
      },
      {
        q: "How do you show safety without making claims we can't back up?",
        a: "We only publish certifications, ratings and records you provide and approve. Nothing goes live without your sign-off.",
      },
      {
        q: "Isn't aviation too niche for SEO?",
        a: "Being niche helps. Fewer competitors target specific searches such as aircraft types, routes or ratings, so well-built pages can rank where it matters.",
      },
    ],
    cta: {
      title: "Ready to fill",
      highlight: "more seats and slots?",
      text: "Book a free audit of your inquiries and search visibility. We'll show you where quote requests are slipping away.",
    },
  },

  construction: {
    painPoints: [
      {
        title: "Unpredictable project pipeline",
        short: "an uneven pipeline",
        detail:
          "One large project ends with nothing lined up behind it. Crews and equipment sit idle while you scramble for the next contract.",
        fix:
          "SEO and targeted campaigns for the project types and regions you want, feeding one CRM pipeline so you can see opportunities months ahead, not just the next job.",
        tech: ["SEO", "Google Ads", "CRM pipeline"],
      },
      {
        title: "Portfolio that doesn't show your best work",
        short: "a weak portfolio",
        detail:
          "Your finished projects are impressive in person, but online they're a few old photos with no detail on scope, budget or timeline.",
        fix:
          "Project case studies with scope, budget range, timeline and photos, so developers see your scale before they ever call.",
        tech: ["Website development", "Case studies", "Project galleries"],
      },
      {
        title: "Bid inquiries that slip through the cracks",
        short: "lost bid inquiries",
        detail:
          "Requests arrive by email, phone and web form. Without one system, follow-ups are late and some never get answered.",
        fix:
          "Every email, call and web form lands in one CRM pipeline, with automatic reminders before bid deadlines and follow-ups after you submit.",
        tech: ["HubSpot / Salesforce", "Deadline reminders", "Email automation"],
      },
      {
        title: "Competing on price alone",
        short: "price-only competition",
        detail:
          "When prospects can't see your experience, they compare quotes on price, and you give away margin to win work.",
        fix:
          "Content, reviews and case studies that prove your experience, so you're shortlisted on track record and can protect your margin.",
        tech: ["Content strategy", "Review automation", "SEO"],
      },
    ],
    stakes: {
      headline: "Big contracts go to the builders who look established.",
      body: "Developers, property managers and business owners shortlist builders long before they ask for a bid. They look at your website, your project history and how quickly you respond. If that research leaves them unsure, you're never invited to quote.",
    },
    growthPlan: {
      leads: "Bid requests and RFPs from developers and owners in the regions you build in.",
      marketing: "A portfolio that proves your scale and gets you shortlisted before price comes up.",
      automation: "One pipeline for every bid, with reminders so no deadline or follow-up slips.",
    },
    beforeAfter: [
      { before: "Gaps between big projects", after: "A pipeline of bids lined up months ahead" },
      { before: "A few old photos online", after: "Case studies that prove your scale and quality" },
      { before: "Bids lost in inboxes", after: "Every opportunity tracked and followed up on time" },
      { before: "Judged on price alone", after: "Shortlisted for your experience" },
    ],
    firstNinetyDays: [
      {
        phase: "Weeks 1–3",
        title: "Portfolio and pipeline review",
        detail:
          "We gather your strongest projects and review how bid requests reach you and how they're followed up today.",
      },
      {
        phase: "Weeks 4–8",
        title: "Show your work",
        detail:
          "We build a website with detailed project case studies and set up a CRM pipeline for every bid and inquiry.",
      },
      {
        phase: "Months 2–3",
        title: "Get found for bigger work",
        detail:
          "SEO for the project types and regions you want to grow in, with reporting on inquiries and bid requests.",
      },
    ],
    faqs: [
      {
        q: "Most of our work comes from relationships. Why do we need marketing?",
        a: "Relationships still win work. But the people you meet will look you up before they recommend or hire you, and a strong online presence backs up what they've heard.",
      },
      {
        q: "We have lots of projects but few good photos. What then?",
        a: "We work with what you have, such as site photos, drawings and project details, and tell you what's worth capturing on current jobs.",
      },
      {
        q: "Can you target commercial clients specifically?",
        a: "Yes. Commercial and residential clients search differently, so we build separate pages, keywords and messaging for each.",
      },
      {
        q: "How long until we see results?",
        a: "A new website and CRM help straight away with credibility and follow-up. SEO for competitive regional searches usually builds over several months.",
      },
    ],
    cta: {
      title: "Ready to win",
      highlight: "bigger projects?",
      text: "Book a free review of your portfolio and bid process. We'll show you what prospects see when they look you up.",
    },
  },

  education: {
    painPoints: [
      {
        title: "Enrollment below capacity",
        short: "empty seats",
        detail: "Empty seats in classes and programs mean lost tuition, while staff and facility costs stay the same.",
        fix:
          "Social and search campaigns timed to your enrollment season, aimed at families in the areas you recruit from, with retargeting for visitors who didn't apply.",
        tech: ["Meta Ads", "Google Ads", "Retargeting"],
      },
      {
        title: "Inquiries that never turn into applications",
        short: "stalled inquiries",
        detail:
          "Families ask for information and then go quiet, because follow-up is slow, generic or stops after one email.",
        fix:
          "Automatic follow-up sends families the right information at the right time, invites them to tours and open days, and alerts admissions when they're ready to apply.",
        tech: ["CRM nurture", "Email & SMS", "Tour booking"],
      },
      {
        title: "Too many repetitive questions for staff",
        short: "repetitive questions",
        detail:
          "Admissions teams answer the same questions about fees, deadlines and requirements again and again, especially at peak times.",
        fix:
          "An AI admissions chatbot answers questions about fees, deadlines and requirements 24/7 from information you approve, and books tours and calls.",
        tech: ["AI chatbot", "Calendar booking", "Approved knowledge base"],
      },
      {
        title: "Key information is hard to find",
        short: "hidden information",
        detail:
          "Fees, entry requirements and open-day dates are buried on the website, so parents give up or call instead.",
        fix:
          "We restructure your website so fees, entry requirements and dates are one tap away on any phone, with a clear 'apply' or 'book a tour' button on every page.",
        tech: ["Website development", "Mobile-first design", "Conversion tracking"],
      },
    ],
    stakes: {
      headline: "Families decide over weeks, and they notice who stays in touch.",
      body: "Choosing a school or program is a big decision, and families research several options at once. The institutions that answer quickly, make information easy to find and follow up thoughtfully are the ones that receive the application.",
    },
    growthPlan: {
      leads: "More inquiries from families and students during the weeks they're deciding.",
      marketing: "Campaigns and content timed to open days and deadlines, aimed at the areas you recruit from.",
      automation: "Admissions questions answered 24/7 and every inquiry followed up until it becomes an application.",
    },
    beforeAfter: [
      { before: "Inquiries answered days later", after: "Instant answers, day or night" },
      { before: "Questions that end in silence", after: "Questions answered and tours booked on the spot" },
      { before: "Admissions staff swamped in peak season", after: "Routine questions handled automatically" },
      { before: "Seats left unfilled", after: "Campaigns aimed at your enrollment targets" },
    ],
    firstNinetyDays: [
      {
        phase: "Weeks 1–2",
        title: "Admissions journey audit",
        detail:
          "We review your website, inquiry forms and follow-up the way a parent or student would, and pinpoint where they drop off.",
      },
      {
        phase: "Weeks 3–6",
        title: "Answer every question",
        detail:
          "An admissions chatbot goes live with your fees, deadlines and requirements, and books tours and calls automatically.",
      },
      {
        phase: "Months 2–3",
        title: "Fill the intake",
        detail:
          "Social content and ads timed to your enrollment season, with reporting on inquiries, tours and applications.",
      },
    ],
    faqs: [
      {
        q: "Could the chatbot give wrong information about fees or deadlines?",
        a: "It only answers from information you provide and approve. When something isn't covered, it passes the question to your admissions team.",
      },
      {
        q: "Do you work with colleges and training providers, not just schools?",
        a: "Yes. The approach is the same for schools, colleges, tutoring centers and training providers: answer quickly, make information easy to find and reach families at the right time.",
      },
      {
        q: "Can you help us reach international students?",
        a: "Yes. Ads and content can target specific countries, and the chatbot answers around the clock, whatever the time zone.",
      },
      {
        q: "How early should we start before our intake?",
        a: "Ideally a few months before applications open, so your chatbot, content and campaigns are ready when families start researching.",
      },
    ],
    cta: {
      title: "Ready to",
      highlight: "fill every seat?",
      text: "Book a free admissions-journey audit. We'll show you where families drop off and how to turn more inquiries into applications.",
    },
  },

  government: {
    painPoints: [
      {
        title: "Phone lines jammed with routine questions",
        short: "jammed phone lines",
        detail:
          "Residents call to ask about office hours, permit status, trash pickup or which form they need. Staff spend hours answering the same questions while callers wait on hold or give up.",
        fix:
          "An AI voice agent answers every call 24/7 from information your department approves, handles routine questions in seconds and routes anything complex or sensitive to the right person with a summary.",
        tech: ["AI voice agent", "Call routing", "Approved knowledge base"],
      },
      {
        title: "A website residents can't navigate",
        short: "a confusing website",
        detail:
          "Years of added pages, PDFs and broken links mean residents can't find the form, fee or deadline they need, so they call or come in person instead.",
        fix:
          "We rebuild your site around the tasks residents actually come to do, with clear service pages, plain-language content and fast mobile pages built to WCAG accessibility guidelines.",
        tech: ["Website development", "WCAG 2.1 AA", "Plain-language content"],
      },
      {
        title: "No help outside office hours",
        short: "after-hours gaps",
        detail:
          "Many residents look for help in the evening or at the weekend, when offices are closed. Simple questions wait until Monday and pile up into a backlog.",
        fix:
          "An AI assistant on your website answers questions around the clock in the languages your community speaks, links to the right form or page, and hands anything it can't answer to staff.",
        tech: ["AI chatbot", "Multilingual support", "Staff handoff"],
      },
      {
        title: "Important updates don't reach people",
        short: "missed updates",
        detail:
          "Public meetings, service changes and program deadlines are posted, but only a fraction of residents ever see them, so turnout and feedback stay low.",
        fix:
          "We plan social content and targeted campaigns that put meetings, programs and notices in front of the residents they affect, with reporting on who you're actually reaching.",
        tech: ["Social media", "Targeted campaigns", "Engagement reporting"],
      },
    ],
    stakes: {
      headline: "Every unanswered question costs staff time and public trust.",
      body: "When residents can't find an answer online, they call. When the line is busy, they call again, send an email or come in person, and one simple question now takes three staff touches instead of none. Over a year that adds up to thousands of hours your team could spend on work only people can do, and residents who feel their government is hard to reach.",
    },
    growthPlan: {
      leads: "Routine questions answered instantly by phone and online, so residents stop waiting on hold.",
      marketing: "Meetings, programs and notices that reach the residents they affect, on the channels they actually use.",
      automation: "Call routing, request intake and follow-up handled automatically, so staff focus on the cases that need a person.",
    },
    beforeAfter: [
      { before: "Callers on hold for routine questions", after: "Common questions answered in seconds, 24/7" },
      { before: "Residents hunting through PDFs and old pages", after: "Services organized around what residents need to do" },
      { before: "Help available only during office hours", after: "Answers day or night, in multiple languages" },
      { before: "Notices few residents ever see", after: "Updates that reach the people they affect" },
    ],
    firstNinetyDays: [
      {
        phase: "Weeks 1–2",
        title: "Resident experience audit",
        detail:
          "We review your call volumes, website and most common requests the way a resident would, and pinpoint the questions that take up the most staff time.",
      },
      {
        phase: "Weeks 3–6",
        title: "Answer the common questions",
        detail:
          "An AI phone and web assistant goes live with information your team has approved, with clear handoff rules for anything sensitive or complex.",
      },
      {
        phase: "Months 2–3",
        title: "Improve and reach out",
        detail:
          "We streamline your most-used service pages and start outreach on key programs, with monthly reporting on calls handled, questions answered and staff time saved.",
      },
    ],
    faqs: [
      {
        q: "How do you make sure the AI gives accurate, approved information?",
        a: "It only answers from content your department provides and signs off on. Anything outside that, or anything sensitive, goes straight to a staff member, and you can review conversations at any time.",
      },
      {
        q: "What about resident data and privacy?",
        a: "We collect only what's needed to answer or route a request, and set up data handling, retention and access to follow your agency's policies. We're happy to work through your IT and security review before anything goes live.",
      },
      {
        q: "Will our website meet accessibility requirements?",
        a: "We design and build to WCAG 2.1 AA, the standard most public-sector accessibility rules point to, and test with screen readers and keyboard navigation before launch.",
      },
      {
        q: "Can you work within our procurement process?",
        a: "Yes. Tell us how your agency buys, whether that's a quote, an RFP or a small pilot, and we'll provide the proposal, pricing and documentation it requires.",
      },
      {
        q: "Does this replace our staff?",
        a: "No. It takes repetitive questions off their plate so they can spend more time on the cases that genuinely need a person.",
      },
    ],
    cta: {
      title: "Ready to serve",
      highlight: "residents faster?",
      text: "Book a free resident-experience audit. We'll show you which questions take up the most staff time and how to answer them automatically.",
    },
    framing: {
      painTitle: { lead: "Where residents get stuck, and", highlight: "how Ajumi AI fixes it" },
      painIntro:
        "The problems government agencies and public offices tell us about most, and the exact system we put in place for each one.",
      growthEyebrow: "Your service plan",
      growthTitle: "Faster answers, wider reach, less manual work",
      growthIntro:
        "Ajumi AI connects resident support, public communication and workflow automation into one system, so more residents get what they need without waiting in line or on hold.",
      growthLabels: {
        leads: "Faster answers",
        marketing: "Updates that reach people",
        automation: "Services on autopilot",
      },
    },
  },
};

export function getIndustryContent(slug: string): IndustryContent | undefined {
  return industryContent[slug];
}
