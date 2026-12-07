import { SITE_NAME } from "./config";

/**
 * Greetings, thanks and "who are you?" are answered instantly, without retrieval or an LLM call.
 * Patterns only match when the whole message is small talk, so "hi, how much is SEO?" still
 * goes through the normal path.
 */
const TOPICS = "our services, pricing, the industries we work with, or how to get started";

const RULES: { pattern: RegExp; reply: string }[] = [
  {
    pattern:
      /^(hi+|hello+|hey+|hiya|howdy|yo|greetings|good (morning|afternoon|evening|day)|salam|salaam|as+alam\w*( alaikum)?|hola|bonjour)( there| team| everyone| ajumi)?$/,
    reply: `Hi! Welcome to ${SITE_NAME}. I can help with ${TOPICS}. What would you like to know?`,
  },
  {
    pattern: /^(how are you|how is it going|how's it going|what's up|whats up|sup)( today)?$/,
    reply: `Doing well, thanks for asking! I'm here to help with ${TOPICS}. What are you working on?`,
  },
  {
    pattern:
      /^((thanks|thank you|thank u|thx|ty|cheers|much appreciated|appreciate it)( so much| a lot| very much)?|(great|awesome|perfect|cool|nice|ok|okay|got it|understood|makes sense|sounds good)( thanks| thank you)?)$/,
    reply: `You're welcome! Is there anything else you'd like to know? When you're ready, you can book a free strategy call on our contact page.`,
  },
  {
    pattern: /^(bye|goodbye|good bye|see you|see ya|later|that's all|that is all|nothing else|no thanks|no thank you)$/,
    reply: `Thanks for stopping by! If anything else comes up, I'm right here, or you can reach our team through the contact page.`,
  },
  {
    pattern:
      /^((who|what) are you|are you (a |an )?(bot|robot|human|real person|real|ai|chatbot)|is this (a )?(bot|human|real person|ai))$/,
    reply: `I'm ${SITE_NAME}'s AI assistant. I answer questions using the information on this website. For anything I can't answer, our team is happy to help through the contact page.`,
  },
  {
    pattern: /^(help|menu|options|what can you do|what can i ask( you)?|how can you help( me)?|what do you know)$/,
    reply: `I can answer questions about ${TOPICS}. For example: "What would SEO cost for a small business?", "Do you work with dentists?" or "Can an AI answer our phone calls?"`,
  },
];

function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/[’']/g, "'")
    .replace(/[^a-z' ]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** A ready-made reply if the message is only small talk, otherwise null. */
export function smallTalkReply(message: string): string | null {
  const text = normalize(message);
  if (!text || text.split(" ").length > 6) return null;
  return RULES.find((r) => r.pattern.test(text))?.reply ?? null;
}
