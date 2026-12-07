"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { MAX_QUESTION_CHARS, SITE_NAME } from "@/lib/chatbot/config";
import { useChat } from "./ChatProvider";

// The panel (and its code) is only downloaded the first time someone opens the chat.
const ChatPanel = dynamic(() => import("./ChatPanel"), { ssr: false });

const DEFAULT_HINT = `Ask ${SITE_NAME}…`;
// Short enough to fit the resting bar; each one is a question the assistant can answer from site content.
const HINTS = [DEFAULT_HINT, "What services do you offer?", "How much does it cost?", "Do you build AI chatbots?", "How do I get started?"];
const HINT_INTERVAL_MS = 3500;
const HINT_FADE_MS = 250;
const REVEAL_DELAY_MS = 2000;

/**
 * Floating "Ask Ajumi AI…" bar that doubles as the chat composer; the panel opens right above it.
 * Desktop: always available bottom-right. Phones: hidden until the chat is opened from the mobile CTA bar.
 */
export function ChatLauncher() {
  const pathname = usePathname();
  const { open, hasOpened, busy, queued, openChat, closeChat, setBusy } = useChat();
  const [input, setInput] = useState("");
  const [focused, setFocused] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);
  const [hintIndex, setHintIndex] = useState(0);
  const [hintVisible, setHintVisible] = useState(true);
  const inputRef = useRef<HTMLInputElement>(null);

  const hidden = pathname.startsWith("/seo-manager");
  const question = input.trim();
  const canSubmit = !busy && (question.length > 0 || !open);
  const engaged = open || focused || question.length > 0;

  // Fade in after a short delay or the first scroll, so it doesn't compete with the page as it loads.
  useEffect(() => {
    if (revealed) return;
    const reveal = () => setRevealed(true);
    const timer = window.setTimeout(reveal, REVEAL_DELAY_MS);
    window.addEventListener("scroll", reveal, { once: true, passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", reveal);
    };
  }, [revealed]);

  // Step aside while the footer is on screen so it doesn't cover footer links.
  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer) return;
    const observer = new IntersectionObserver(([entry]) => setFooterVisible(entry.isIntersecting), {
      rootMargin: "0px 0px -80px 0px",
    });
    observer.observe(footer);
    return () => observer.disconnect();
  }, [pathname]);

  // Cycle the placeholder through example questions while the bar is idle.
  useEffect(() => {
    if (engaged || busy || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let fadeTimer: number | undefined;
    const interval = window.setInterval(() => {
      setHintVisible(false);
      fadeTimer = window.setTimeout(() => {
        setHintIndex((i) => (i + 1) % HINTS.length);
        setHintVisible(true);
      }, HINT_FADE_MS);
    }, HINT_INTERVAL_MS);
    return () => {
      window.clearInterval(interval);
      window.clearTimeout(fadeTimer);
    };
  }, [engaged, busy]);

  // "/" jumps to the chat bar from anywhere on the page.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      e.preventDefault();
      setRevealed(true);
      inputRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  if (hidden) return null;

  const submit = () => {
    if (!canSubmit) return;
    openChat(question);
    setInput("");
  };

  const shown = open || ((revealed || focused) && !(footerVisible && !engaged));
  const hint = busy ? "Thinking…" : engaged ? DEFAULT_HINT : HINTS[hintIndex];

  return (
    <div
      className={cn(
        // The wrapper itself never takes clicks; only the visible bar and open panel do.
        "pointer-events-none fixed z-[60] inset-x-3 bottom-[calc(5.5rem+env(safe-area-inset-bottom))]",
        "md:inset-x-auto md:right-6 md:bottom-6",
        // Phones reach the chat through the mobile CTA bar; the composer only appears once it's open.
        open ? "block" : "hidden md:block"
      )}
    >
      {/* Stays mounted after the first open so the conversation survives closing the panel. */}
      {hasOpened && <ChatPanel open={open} onClose={closeChat} queued={queued} onBusyChange={setBusy} />}

      <form
        aria-label={`Ask ${SITE_NAME} a question`}
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
        onMouseEnter={() => setRevealed(true)}
        className={cn(
          "relative flex items-center gap-2 h-14 pl-5 pr-2 rounded-full w-full",
          "bg-[#0b0b0b]/80 backdrop-blur-xl border border-white/15 shadow-[0_8px_30px_rgba(0,0,0,0.5)]",
          "transition-[width,opacity,transform,border-color] duration-300 ease-out motion-reduce:transition-none",
          "hover:border-white/25 focus-within:border-ember/50",
          engaged ? "md:w-[390px]" : "md:w-[300px] md:hover:w-[390px]",
          shown ? "pointer-events-auto opacity-100 translate-y-0" : "opacity-0 translate-y-3"
        )}
      >
        <div className="relative flex-1 min-w-0 h-full">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            maxLength={MAX_QUESTION_CHARS}
            aria-label="Your question"
            autoComplete="off"
            className="w-full h-full bg-transparent text-[15px] text-white caret-ember focus:outline-none"
          />
          {/* Custom placeholder so the rotating example questions can fade between each other. */}
          {!input && (
            <span
              aria-hidden
              className={cn(
                "pointer-events-none absolute inset-0 flex items-center text-[15px] text-white/45 truncate",
                "transition-opacity motion-reduce:transition-none",
                hintVisible ? "opacity-100" : "opacity-0"
              )}
              style={{ transitionDuration: `${HINT_FADE_MS}ms` }}
            >
              <span className="truncate">{hint}</span>
            </span>
          )}
        </div>

        {!engaged && (
          <kbd
            aria-hidden
            className="hidden md:flex shrink-0 items-center justify-center w-6 h-6 rounded-md border border-white/15 text-[11px] font-sans text-white/40"
          >
            /
          </kbd>
        )}

        <button
          type="submit"
          disabled={!canSubmit}
          aria-label={question ? "Send" : "Open chat"}
          className={cn(
            "shrink-0 w-10 h-10 rounded-full flex items-center justify-center",
            "transition-[background-color,color,transform] duration-200 active:scale-95 disabled:opacity-40",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember/60",
            question && !busy ? "bg-ember text-black hover:scale-105" : "bg-white/10 text-white/60 hover:bg-white/15"
          )}
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      </form>
    </div>
  );
}
