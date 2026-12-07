/**
 * Query understanding: maps the many ways visitors phrase a question onto the words the
 * site actually uses, so "what do you charge?", "what are your fees?" and "how much does
 * it cost?" all find the pricing page.
 *
 * Each concept adds a short description to a second search query (the embeddings do the
 * rest) and gives the pages that answer it a small ranking boost.
 */

export type Concept = {
  id: string;
  /**
   * "intent" = what kind of answer is wanted (pricing, contact, timeline); "topic" = a service or industry.
   * Intents get the full ranking boost, topics half, so "what do you charge for a chatbot?" prefers /pricing.
   */
  kind: "intent" | "topic";
  /** Matched against the lower-cased question. */
  pattern: RegExp;
  /** Added to the expanded search query, phrased like the site content. */
  expansion: string;
  /** Pages that answer this concept; their chunks get a small ranking boost. */
  boostPaths: string[];
  /** Short label for the LLM ("the visitor is asking about ..."). */
  label: string;
};

const w = (words: string) => new RegExp(`(?:^|[^a-z0-9])(?:${words})(?=$|[^a-z0-9])`, "i");

export const CONCEPTS: Concept[] = [
  /* ---------- Intents ---------- */
  {
    id: "pricing",
    kind: "intent",
    pattern: w(
      [
        "cost|costs|costing|costly|price|prices|pricing|priced|fee|fees|charge|charges|charging|rates|budget|budgets",
        "expensive|cheap|cheaper|cheapest|inexpensive|afford|affordable|quote|quotes|estimate|investment",
        "how much|set me back|per month|a month|monthly fee|one[- ]time|retainer|packages?|plans|which plan|tiers?",
        "discount|deal|ad spend|pay|paying|payment|\\$\\s?\\d[\\d,]*",
      ].join("|")
    ),
    expansion: "pricing: plans, packages, prices, fees and monthly or one-time cost",
    boostPaths: ["/pricing"],
    label: "pricing / cost",
  },
  {
    id: "contact",
    kind: "intent",
    pattern: w(
      "phone number|call you|call us|email|e-mail|contact|reach you|reach out|get in touch|talk to (?:someone|a human|a person|your team|sales)|speak (?:to|with)|book a (?:call|meeting|consultation|demo)|strategy call|where are you (?:based|located)|office|address|whatsapp"
    ),
    expansion: "contact us: book a free strategy call, phone and email",
    boostPaths: ["/contact"],
    label: "contacting the team",
  },
  {
    id: "timeline",
    kind: "intent",
    pattern: w(
      "how long|how soon|how fast|how quickly|when will|when can|timeline|timeframe|turnaround|take to|first (?:90|ninety) days|first (?:3|three) months|onboarding|see results|results"
    ),
    expansion: "timeline: how long it takes, first 90 days, when to expect results",
    boostPaths: [],
    label: "timelines and results",
  },
  {
    id: "start",
    kind: "intent",
    pattern: w("get started|getting started|sign up|next steps?|begin|hire you|work with you|onboard|kick ?off"),
    expansion: "how to get started: free strategy call, onboarding and our process",
    boostPaths: ["/contact"],
    label: "getting started",
  },

  /* ---------- Services ---------- */
  {
    id: "seo",
    kind: "topic",
    pattern: w("seo|search engine|rank(?:ing|ings)? (?:on|higher|in) google|google rankings?|organic (?:traffic|search)|local search|keywords?|backlinks?"),
    expansion: "SEO search engine optimization and local SEO",
    boostPaths: ["/services/new-york-seo-services"],
    label: "SEO",
  },
  {
    id: "ads",
    kind: "topic",
    pattern: w("ppc|google ads|adwords|facebook ads|meta ads|instagram ads|tiktok ads|paid ads|paid advertising|paid media|advertising|ads|ad campaigns?"),
    expansion: "paid advertising management: Google Ads, Meta and TikTok ads",
    boostPaths: ["/services/new-york-paid-ads-services"],
    label: "paid ads",
  },
  {
    id: "website",
    kind: "topic",
    pattern: w("website|websites|web site|site|web design|web development|landing pages?|webpages?|redesign|wordpress|shopify|ecommerce|e-commerce"),
    expansion: "website design and development",
    boostPaths: ["/services/new-york-website-development-services"],
    label: "websites",
  },
  {
    id: "chatbot",
    kind: "topic",
    pattern: w("chatbots?|chat bots?|bots?|live chat|chat widget|ai assistant|virtual assistant"),
    expansion: "AI chatbot for websites and lead qualification",
    boostPaths: ["/services/new-york-ai-chatbot-services"],
    label: "AI chatbots",
  },
  {
    id: "calling",
    kind: "topic",
    pattern: w("receptionist|voice agents?|voice ai|calling agents?|ai calling|answer(?:ing)? (?:the |our |my )?(?:phones?|calls)|phone calls?|missed calls?|call answering|voicemail|after[- ]hours calls?"),
    expansion: "AI calling agent and AI receptionist that answers phone calls and books appointments",
    boostPaths: ["/services/new-york-ai-calling-services"],
    label: "AI calling / receptionist",
  },
  {
    id: "crm",
    kind: "topic",
    pattern: w("crm|follow[- ]?ups?|pipelines?|hubspot|gohighlevel|go high level|salesforce|customer database|lead nurtur\\w*|nurture"),
    expansion: "CRM setup with automated follow-ups and pipelines",
    boostPaths: ["/services/new-york-crm-services"],
    label: "CRM",
  },
  {
    id: "social",
    kind: "topic",
    pattern: w("social media|socials|instagram|tiktok|facebook|linkedin|youtube|reels|content creation|influencers?"),
    expansion: "social media management and content",
    boostPaths: ["/services/new-york-social-media-services"],
    label: "social media",
  },
  {
    id: "automation",
    kind: "topic",
    pattern: w("automate|automation|automations|automated|workflows?|zapier|make\\.com|ai agents?"),
    expansion: "AI automation of business workflows",
    boostPaths: ["/services/new-york-ai-automation-services"],
    label: "AI automation",
  },
  {
    id: "reviews",
    kind: "topic",
    pattern: w("reviews?|reputation|ratings?|stars|testimonials|google business profile|gbp|google maps|map pack"),
    expansion: "review generation, reputation management and Google Business Profile",
    boostPaths: [],
    label: "reviews and reputation",
  },

  /* ---------- Industries ---------- */
  {
    id: "clinics",
    kind: "topic",
    pattern: w("clinics?|medical|doctors?|physicians?|dentists?|dental|orthodontists?|chiropract\\w*|med ?spas?|healthcare|health care|patients?|therapists?|physio\\w*|dermatolog\\w*|vets?|veterinar\\w*|hipaa"),
    expansion: "medical clinics and healthcare practices",
    boostPaths: ["/industries/clinics"],
    label: "medical clinics",
  },
  {
    id: "law-firms",
    kind: "topic",
    pattern: w("law ?firms?|lawyers?|attorneys?|legal|solicitors?|paralegals?|personal injury|litigation|more cases|clients? for (?:my|our) (?:firm|practice)"),
    expansion: "law firms and attorneys",
    boostPaths: ["/industries/law-firms"],
    label: "law firms",
  },
  {
    id: "real-estate",
    kind: "topic",
    pattern: w("real estate|realtors?|realty|brokers?|brokerages?|propert(?:y|ies)|listings?|homes? for sale|home buyers?|sellers|mortgages?|open houses?"),
    expansion: "real estate agents and brokerages",
    boostPaths: ["/industries/real-estate"],
    label: "real estate",
  },
  {
    id: "restaurants",
    kind: "topic",
    pattern: w("restaurants?|caf(?:e|é)s?|coffee shops?|bars?|bistros?|diners?|bakery|bakeries|pizzerias?|catering|hospitality|reservations?|covers|opentable|resy|toast|menu|delivery apps?|doordash|ubereats|uber eats"),
    expansion: "restaurants and hospitality",
    boostPaths: ["/industries/restaurants"],
    label: "restaurants",
  },
  {
    id: "contractors",
    kind: "topic",
    pattern: w("contractors?|plumb(?:er|ers|ing)|electricians?|hvac|roof(?:er|ers|ing)|landscap\\w*|handyman|home services?|remodel\\w*|renovation\\w*|painters?|pest control|cleaning (?:company|business)|crew|trades?(?:people|men)?"),
    expansion: "contractors and home service businesses",
    boostPaths: ["/industries/contractors"],
    label: "contractors / home services",
  },
  {
    id: "construction",
    kind: "topic",
    pattern: w("construction|builders?|general contractors?|developers? of|commercial building|bids?|tenders?|subcontractors?"),
    expansion: "construction companies",
    boostPaths: ["/industries/construction"],
    label: "construction",
  },
  {
    id: "yachting",
    kind: "topic",
    pattern: w("yachts?|yachting|boats?|charters?|marinas?|sailing|superyachts?|crewed"),
    expansion: "yachting and yacht charter companies",
    boostPaths: ["/industries/yachting"],
    label: "yachting",
  },
  {
    id: "aviation",
    kind: "topic",
    pattern: w("aviation|flight schools?|flight training|airlines?|aircraft|jets?|private jets?|pilots?|charter flights?|aero\\w*|helicopters?|fbo"),
    expansion: "aviation companies, private jet charter and flight schools",
    boostPaths: ["/industries/aviation"],
    label: "aviation",
  },
  {
    id: "education",
    kind: "topic",
    pattern: w("education|schools?|universit(?:y|ies)|colleges?|academ(?:y|ies)|tutor(?:s|ing)?|students?|courses?|enrol(?:l)?ments?|admissions?|edtech"),
    expansion: "education: schools, colleges and training providers",
    boostPaths: ["/industries/education"],
    label: "education",
  },
  {
    id: "government",
    kind: "topic",
    // "agency" is left out on purpose: visitors use it for Ajumi itself ("your agency").
    pattern: w("governments?|governmental|public sector|municipal\\w*|municipalit(?:y|ies)|city hall|city councils?|county|counties|local authorit(?:y|ies)|public services?|public offices?|residents|citizens|constituents|permits?|town halls?"),
    expansion: "government agencies, municipalities and public sector organizations",
    boostPaths: ["/industries/government"],
    label: "government",
  },
  {
    id: "industries",
    kind: "topic",
    pattern: w("industr(?:y|ies)|sectors?|niches?|verticals?|what (?:kind|type)s? of (?:business|businesses|clients|companies)|who do you work with"),
    expansion: "industries we serve",
    boostPaths: ["/industries"],
    label: "industries served",
  },
];

/** Concepts mentioned in the text, in CONCEPTS order. */
export function detectConcepts(text: string): Concept[] {
  const lower = text.toLowerCase();
  return CONCEPTS.filter((c) => c.pattern.test(lower));
}

/**
 * The question rewritten with the site's own vocabulary, or null if nothing was recognised.
 * Used as a second search query next to the original one.
 */
export function expandQuery(text: string, concepts = detectConcepts(text)): string | null {
  if (concepts.length === 0) return null;
  return `${text}\n${concepts.map((c) => c.expansion).join("; ")}`;
}
