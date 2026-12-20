"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, MessageCircle, MessageSquareText, Sparkles, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useChat } from "@/components/chat/ChatProvider";
import { TEL_HREF, SMS_HREF, WHATSAPP_HREF } from "@/lib/contact";

/** Sticky bottom bar shown on phones only, so the next step is always one tap away. */
export function MobileCTABar() {
  const pathname = usePathname();
  const { open: chatOpen, toggleChat } = useChat();
  if (pathname.startsWith("/seo-manager")) return null;

  // Icons give up width before the "Book a Call" label does, so it stays on one line on narrow phones.
  const iconBtn =
    "flex items-center justify-center w-12 min-w-0 aspect-square rounded-full border border-white/15 bg-white/[0.04] text-white/80 active:bg-ember/20";

  return (
    <div
      className="md:hidden fixed bottom-0 inset-x-0 z-50 flex items-center gap-2 px-4 max-[359px]:gap-1.5 max-[359px]:px-3 pt-3 border-t border-white/10 bg-[#050505]/95 backdrop-blur-xl"
      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
    >
      <Link
        href="/contact"
        className="grow shrink-0 flex items-center justify-center h-12 px-3 rounded-full bg-ember text-black text-sm max-[359px]:text-[13px] font-semibold tracking-wide whitespace-nowrap"
      >
        Book a Call
      </Link>
      <button
        type="button"
        onClick={toggleChat}
        aria-label={chatOpen ? "Close chat" : "Ask our AI assistant"}
        aria-expanded={chatOpen}
        className={cn(iconBtn, chatOpen && "border-ember/60 text-ember")}
      >
        {chatOpen ? <X className="w-5 h-5" /> : <Sparkles className="w-5 h-5" />}
      </button>
      <a href={TEL_HREF} aria-label="Call us" className={iconBtn}>
        <Phone className="w-5 h-5" />
      </a>
      <a href={SMS_HREF} aria-label="Text us" className={iconBtn}>
        <MessageSquareText className="w-5 h-5" />
      </a>
      <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp us" className={iconBtn}>
        <MessageCircle className="w-5 h-5" />
      </a>
    </div>
  );
}
