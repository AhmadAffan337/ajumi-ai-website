"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { QueuedQuestion } from "./ChatPanel";

type ChatState = {
  open: boolean;
  /** True once the chat has been opened, so the panel can be lazy-loaded and then kept mounted. */
  hasOpened: boolean;
  busy: boolean;
  queued: QueuedQuestion | null;
  /** Opens the panel and, if a question is given, sends it. */
  openChat: (question?: string) => void;
  closeChat: () => void;
  toggleChat: () => void;
  setBusy: (busy: boolean) => void;
};

const ChatContext = createContext<ChatState | null>(null);

let nextQueuedId = 1;

/** Shares chat state between the floating bar (desktop) and the mobile CTA bar's chat button. */
export function ChatProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const [busy, setBusy] = useState(false);
  const [queued, setQueued] = useState<QueuedQuestion | null>(null);

  const openChat = useCallback((question?: string) => {
    setHasOpened(true);
    setOpen(true);
    const text = question?.trim();
    if (text) setQueued({ id: nextQueuedId++, text });
  }, []);
  const closeChat = useCallback(() => setOpen(false), []);
  const toggleChat = useCallback(() => {
    setHasOpened(true);
    setOpen((o) => !o);
  }, []);

  const value = useMemo(
    () => ({ open, hasOpened, busy, queued, openChat, closeChat, toggleChat, setBusy }),
    [open, hasOpened, busy, queued, openChat, closeChat, toggleChat]
  );

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
}

export function useChat(): ChatState {
  const ctx = useContext(ChatContext);
  if (!ctx) throw new Error("useChat must be used inside <ChatProvider>");
  return ctx;
}
