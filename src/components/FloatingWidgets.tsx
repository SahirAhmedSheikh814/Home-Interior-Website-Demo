"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Send, X } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { useTheme } from "./ThemeProvider";
import { buildWhatsAppUrl } from "@/data/homeViewData";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  whatsappUrl?: string;
}

const INITIAL_CHIPS = [
  "Korean Wallpapers",
  "Interior Design Quote",
  "Fiber Shades & Blinds",
  "Showroom Location & Hours",
  "Book Free Site Visit",
];

const WHATSAPP_FLOATING_URL = buildWhatsAppUrl(
  "Salam Home View! I visited your website and would like to inquire about interior design and wallpapers."
);

function WhatsAppIcon({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M16.01 3.2c-7.06 0-12.8 5.73-12.8 12.79 0 2.25.59 4.45 1.71 6.39L3.1 28.8l6.6-1.73a12.77 12.77 0 0 0 6.31 1.66h.01c7.06 0 12.79-5.73 12.79-12.79 0-3.42-1.33-6.63-3.75-9.05A12.71 12.71 0 0 0 16.01 3.2zm0 23.38h-.01a10.6 10.6 0 0 1-5.4-1.48l-.39-.23-3.92 1.03 1.05-3.82-.25-.39a10.57 10.57 0 0 1-1.62-5.64c0-5.85 4.76-10.61 10.61-10.61 2.83 0 5.49 1.1 7.49 3.11a10.54 10.54 0 0 1 3.1 7.5c0 5.85-4.76 10.61-10.66 10.61zm5.82-7.95c-.32-.16-1.88-.93-2.17-1.03-.29-.11-.5-.16-.71.16-.21.32-.82 1.03-1 1.24-.18.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.89-1.78-2.21-.18-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.18.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.71-1.72-.98-2.35-.26-.62-.52-.54-.71-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.11 1.09-1.11 2.65 0 1.56 1.14 3.07 1.3 3.28.16.21 2.24 3.42 5.43 4.8.76.33 1.35.52 1.81.67.76.24 1.45.21 2 .13.61-.09 1.88-.77 2.15-1.51.26-.74.26-1.38.18-1.51-.08-.13-.29-.21-.61-.37z" />
    </svg>
  );
}

function ConciergeBotIcon({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Headset Arch */}
      <path
        d="M7 15.5C7 10.25 11.03 6 16 6s9 4.25 9 9.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      {/* Earcups */}
      <rect
        x="4.5"
        y="14"
        width="3.2"
        height="6"
        rx="1.6"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <rect
        x="24.3"
        y="14"
        width="3.2"
        height="6"
        rx="1.6"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      {/* Geometric Bot Face / Visor */}
      <rect
        x="9.5"
        y="10.5"
        width="13"
        height="11"
        rx="4"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      {/* Friendly Eyes */}
      <circle cx="13.5" cy="15.2" r="1.2" fill="currentColor" />
      <circle cx="18.5" cy="15.2" r="1.2" fill="currentColor" />
      {/* Concierge Smile / Mic Boom */}
      <path
        d="M13.5 18.4c.75.6 1.6.9 2.5.9s1.75-.3 2.5-.9"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M25.5 20c0 3-2.5 5-6 5h-2.2"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function FloatingWidgets() {
  const { theme } = useTheme();
  const [chatOpen, setChatOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [chips, setChips] = useState<string[]>(INITIAL_CHIPS);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Salam & welcome to Home View! I'm your Interior Concierge for Karachi. Ask me about Korean & China wallpapers, custom murals, fiber shades, soft flooring, PKR rates, or booking a free home visit.",
    },
  ]);

  const scrollRef = useRef<HTMLDivElement | null>(null);
  const msgCounterRef = useRef(0);

  function nextMsgId(prefix: string) {
    msgCounterRef.current += 1;
    return `${prefix}-${msgCounterRef.current}`;
  }

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping, chatOpen]);

  async function sendChatMessage(text: string) {
    const trimmed = text.trim();
    if (!trimmed || isTyping) return;

    const userMsg: ChatMessage = {
      id: nextMsgId("user"),
      role: "user",
      content: trimmed,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput("");
    setIsTyping(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          history: nextMessages.slice(-8).map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });
      const data = await res.json();

      if (!res.ok || !data.success) {
        setMessages((prev) => [
          ...prev,
          {
            id: nextMsgId("err"),
            role: "assistant",
            content:
              "I'm having trouble connecting at the moment. Please tap Continue on WhatsApp below or call 0300 9090400.",
            whatsappUrl: WHATSAPP_FLOATING_URL,
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            id: nextMsgId("bot"),
            role: "assistant",
            content: data.reply,
            whatsappUrl: data.whatsappUrl,
          },
        ]);
        if (Array.isArray(data.suggestions) && data.suggestions.length > 0) {
          setChips(data.suggestions);
        }
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: nextMsgId("err"),
          role: "assistant",
          content:
            "Connection interrupted. You can continue directly with our Karachi studio on WhatsApp at 0300 9090400.",
          whatsappUrl: WHATSAPP_FLOATING_URL,
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  }

  function handleFormSubmit(e: React.FormEvent) {
    e.preventDefault();
    sendChatMessage(input);
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {/* AI Interior Concierge Drawer */}
      <AnimatePresence>
        {chatOpen && (
          <motion.section
            initial={{ opacity: 0, y: 18, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 330, damping: 28 }}
            aria-label="Home View Interior Concierge Chat"
            className="mb-1 flex h-[480px] w-[350px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-[#4A3426]/20 bg-[#F7F4EF]/95 text-[#1F1A17] shadow-[0_24px_60px_rgba(28,22,19,0.22)] backdrop-blur-xl dark:border-[#C29B61]/40 dark:bg-[#1C1613]/95 dark:text-[#F7F4EF] dark:shadow-[0_24px_60px_rgba(0,0,0,0.55)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#4A3426]/14 bg-[#EFEAE1]/95 px-4 py-3.5 dark:border-[#C29B61]/22 dark:bg-[#251D19]/95">
              <div className="flex items-center gap-2.5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#C29B61]/55 bg-[#1C1613] text-[#C29B61]">
                  <ConciergeBotIcon className="h-5 w-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-serif text-base font-semibold leading-tight text-[#1F1A17] dark:text-[#F7F4EF]">
                      Home View Concierge
                    </h3>
                    <BrandLogo
                      variant={theme === "dark" ? "light" : "dark"}
                      compact
                      className="scale-75 origin-left"
                    />
                  </div>
                  <p className="flex items-center gap-1.5 font-sans text-[11px] text-[#6B5E54] dark:text-[#E6D5B8]/80">
                    <span className="h-2 w-2 rounded-full bg-[#25D366]" />
                    <span>Online • Karachi Studio</span>
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setChatOpen(false)}
                aria-label="Close Concierge Chat"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#4A3426]/20 text-[#4A3426] transition-colors hover:border-[#C29B61] hover:text-[#1F1A17] dark:border-[#C29B61]/25 dark:text-[#F7F4EF]/80 dark:hover:border-[#C29B61] dark:hover:text-[#F7F4EF]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Message Feed */}
            <div
              ref={scrollRef}
              className="flex-1 space-y-3 overflow-y-auto px-4 py-4"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.role === "user" ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`max-w-[85%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 font-sans text-xs leading-relaxed ${
                      msg.role === "user"
                        ? "rounded-br-sm bg-[#C29B61] font-medium text-[#1C1613]"
                        : "rounded-bl-sm border border-[#4A3426]/14 bg-[#FFFFFF] text-[#1F1A17] dark:border-[#C29B61]/22 dark:bg-[#2A201B] dark:text-[#F7F4EF]/90"
                    }`}
                  >
                    {msg.content.replace(/\*\*/g, "")}
                  </div>
                </div>
              ))}

              {/* Typing Indicator */}
              {isTyping && (
                <div className="flex items-start">
                  <div className="inline-flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-[#4A3426]/14 bg-[#FFFFFF] px-4 py-3 dark:border-[#C29B61]/22 dark:bg-[#2A201B]">
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#C29B61] [animation-delay:-0.2s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#C29B61] [animation-delay:-0.1s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#C29B61]" />
                  </div>
                </div>
              )}

              {/* Quick Reply Chips */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {chips.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => sendChatMessage(chip)}
                    className="rounded-full border border-[#4A3426]/20 bg-[#EFEAE1] px-3 py-1 font-sans text-[11px] font-medium text-[#4A3426] transition-colors hover:border-[#C29B61] hover:bg-[#C29B61] hover:text-[#1C1613] dark:border-[#C29B61]/35 dark:bg-[#1C1613] dark:text-[#E6D5B8] dark:hover:bg-[#C29B61] dark:hover:text-[#1C1613]"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </div>

            {/* Input & WhatsApp Handoff Footer */}
            <div className="border-t border-[#4A3426]/14 bg-[#EFEAE1]/95 p-3 dark:border-[#C29B61]/20 dark:bg-[#251D19]/90">
              <form onSubmit={handleFormSubmit} className="flex items-center gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about wallpapers, rates, visits..."
                  aria-label="Ask Home View Concierge"
                  className="flex-1 rounded-full border border-[#4A3426]/20 bg-[#FFFFFF] px-4 py-2 font-sans text-xs text-[#1F1A17] placeholder-[#6B5E54]/60 focus:border-[#C29B61] focus:outline-none dark:border-[#C29B61]/25 dark:bg-[#1C1613] dark:text-[#F7F4EF] dark:placeholder-[#F7F4EF]/40"
                />
                <button
                  type="submit"
                  disabled={isTyping || !input.trim()}
                  aria-label="Send message"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#C29B61] text-[#1C1613] transition-colors hover:bg-[#A8824A] hover:text-[#F7F4EF] disabled:opacity-40"
                >
                  <Send className="h-3.5 w-3.5" />
                </button>
              </form>

              <div className="mt-2.5 flex items-center justify-between px-1">
                <span className="font-sans text-[10px] text-[#6B5E54] dark:text-[#F7F4EF]/50">
                  Daily 12 PM – 12 AM • 0300 9090400
                </span>
                <a
                  href={WHATSAPP_FLOATING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-sans text-[11px] font-semibold text-[#1d9f4d] hover:underline dark:text-[#25D366]"
                >
                  <WhatsAppIcon className="h-3.5 w-3.5" />
                  <span>Continue on WhatsApp</span>
                </a>
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Top Button in Stack: Official WhatsApp Quick-Chat */}
      <div className="group relative flex items-center">
        <span className="pointer-events-none mr-3 hidden whitespace-nowrap rounded-full border border-[#C29B61]/30 bg-[#1C1613] px-3 py-1.5 font-sans text-[11px] font-medium text-[#F7F4EF] opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100 sm:inline-block">
          Chat on WhatsApp
        </span>
        <a
          href={WHATSAPP_FLOATING_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp with Home View"
          className="relative inline-flex h-13 w-13 items-center justify-center rounded-full bg-[#25D366] text-[#FFFFFF] ring-2 ring-[#F7F4EF]/90 shadow-[0_8px_24px_rgba(37,211,102,0.42)] transition-transform duration-200 hover:scale-105"
        >
          <span
            className="absolute inset-0 animate-ping rounded-full bg-[#25D366]/35 [animation-duration:2.8s]"
            aria-hidden="true"
          />
          <WhatsAppIcon className="relative h-7 w-7 text-white" />
        </a>
      </div>

      {/* Bottom Button in Stack: Custom Concierge Bot */}
      <div className="group relative flex items-center">
        <span className="pointer-events-none mr-3 hidden whitespace-nowrap rounded-full border border-[#C29B61]/30 bg-[#1C1613] px-3 py-1.5 font-sans text-[11px] font-medium text-[#E6D5B8] opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100 sm:inline-block">
          Home View Concierge
        </span>
        <button
          type="button"
          onClick={() => setChatOpen((prev) => !prev)}
          aria-label="Toggle Home View AI Interior Concierge"
          aria-expanded={chatOpen}
          className="relative inline-flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#C29B61] bg-[#1C1613] text-[#C29B61] shadow-[0_12px_30px_rgba(28,22,19,0.45)] transition-all duration-200 hover:scale-105 hover:bg-[#2A201B]"
        >
          {chatOpen ? (
            <X className="h-6 w-6 text-[#F7F4EF]" />
          ) : (
            <>
              <ConciergeBotIcon className="h-7 w-7 text-[#C29B61]" />
              <span
                className="absolute top-0.5 right-0.5 h-3 w-3 rounded-full border-2 border-[#1C1613] bg-[#25D366]"
                aria-hidden="true"
              />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
