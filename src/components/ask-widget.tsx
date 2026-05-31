"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { useEffect, useRef, useState } from "react";
import { Sparkles, X, ArrowUp, Square } from "lucide-react";
import Link from "next/link";

const STARTERS = [
  "What is Cortex?",
  "What's the most impressive system Ghani built?",
  "Does Ghani have hands-on RAG / LLM experience?",
  "How can I reach Ghani?",
];

/** Turn /work/<slug> paths and bare URLs in plain text into links. */
function renderText(text: string, key: string) {
  const parts = text.split(/(\/work\/[a-z-]+|https?:\/\/[^\s)]+)/g);
  return parts.map((seg, i) => {
    if (/^\/work\/[a-z-]+$/.test(seg)) {
      return (
        <Link key={`${key}-${i}`} href={seg} className="text-primary underline underline-offset-2 hover:opacity-80">
          {seg}
        </Link>
      );
    }
    if (/^https?:\/\//.test(seg)) {
      return (
        <a key={`${key}-${i}`} href={seg} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:opacity-80 break-all">
          {seg}
        </a>
      );
    }
    return <span key={`${key}-${i}`}>{seg}</span>;
  });
}

export function AskWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  const { messages, sendMessage, status, stop, error } = useChat({
    transport: new DefaultChatTransport({ api: "/api/ask" }),
  });

  const busy = status === "submitted" || status === "streaming";

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, open]);

  // Allow other parts of the page (e.g. the hero pill) to open the assistant.
  useEffect(() => {
    const handler = () => setOpen(true);
    window.addEventListener("open-ask-widget", handler);
    return () => window.removeEventListener("open-ask-widget", handler);
  }, []);

  function submit(text: string) {
    const t = text.trim();
    if (!t || busy) return;
    sendMessage({ text: t });
    setInput("");
  }

  return (
    <>
      {/* launcher */}
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Close assistant" : "Ask about Ghani's work"}
        className="fixed bottom-5 right-5 z-[60] inline-flex items-center gap-2 rounded-full pl-3 pr-4 py-3 text-sm font-medium bg-primary text-primary-foreground shadow-lg hover:opacity-90 transition-all animate-pulse-glow"
        style={{ display: open ? "none" : "inline-flex" }}
      >
        <Sparkles className="w-4 h-4" />
        Ask about my work
      </button>

      {/* panel */}
      {open && (
        <div
          className="fixed z-[60] bottom-0 right-0 sm:bottom-5 sm:right-5 w-full sm:w-[400px] h-[100dvh] sm:h-[600px] sm:max-h-[80vh] flex flex-col bg-card border border-border sm:rounded-2xl shadow-2xl overflow-hidden"
          role="dialog"
          aria-label="Ask about Ghani's work"
          style={{ animation: "heroReveal 0.35s cubic-bezier(0.22,1,0.36,1)" }}
        >
          {/* header */}
          <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-border bg-secondary/30 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <span
                className="shrink-0 w-9 h-9 rounded-full flex items-center justify-center"
                style={{
                  color: "oklch(0.9 0.12 205)",
                  background: "radial-gradient(circle at 32% 28%, oklch(0.5 0.13 205 / 0.3), oklch(0.11 0.03 245))",
                  border: "1px solid oklch(0.6 0.16 205 / 0.45)",
                  boxShadow: "0 0 16px oklch(0.6 0.16 205 / 0.28)",
                }}
              >
                <Sparkles className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <div className="text-sm font-semibold text-foreground leading-tight">Ask about Ghani&apos;s work</div>
                <div className="text-[11px] text-muted-foreground leading-tight">Grounded in his real projects · AI-powered</div>
              </div>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Close" className="shrink-0 p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors">
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
            {messages.length === 0 && (
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Hi — I&apos;m an AI assistant trained on Ghani&apos;s work. Ask me about the systems he&apos;s built, his experience, or how to get in touch.
                </p>
                <div className="flex flex-col gap-2">
                  {STARTERS.map((q) => (
                    <button
                      key={q}
                      onClick={() => submit(q)}
                      className="text-left text-sm px-3 py-2 rounded-xl bg-secondary/50 border border-border text-foreground/90 hover:border-primary/50 hover:bg-secondary transition-colors"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((m) => {
              const text = m.parts.filter((p) => p.type === "text").map((p) => ("text" in p ? p.text : "")).join("");
              const isUser = m.role === "user";
              return (
                <div key={m.id} className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-wrap ${
                      isUser
                        ? "bg-primary text-primary-foreground rounded-br-sm"
                        : "bg-secondary/60 text-foreground border border-border rounded-bl-sm"
                    }`}
                  >
                    {isUser ? text : renderText(text, m.id)}
                  </div>
                </div>
              );
            })}

            {status === "submitted" && (
              <div className="flex justify-start">
                <div className="bg-secondary/60 border border-border rounded-2xl rounded-bl-sm px-3.5 py-3">
                  <span className="flex gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/70 animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/70 animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/70 animate-bounce" style={{ animationDelay: "300ms" }} />
                  </span>
                </div>
              </div>
            )}

            {error && (
              <div className="text-xs text-center text-muted-foreground bg-secondary/40 border border-border rounded-xl px-3 py-2">
                Something went wrong reaching the assistant. You can still reach Ghani on{" "}
                <a href="https://www.linkedin.com/in/ghaniyusuf/" target="_blank" rel="noopener noreferrer" className="text-primary underline">LinkedIn</a>.
              </div>
            )}
          </div>

          {/* input */}
          <form
            onSubmit={(e) => { e.preventDefault(); submit(input); }}
            className="shrink-0 p-3 border-t border-border bg-secondary/20"
          >
            <div className="flex items-end gap-2 rounded-xl border border-border bg-background px-3 py-2 focus-within:border-primary/50 transition-colors">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about Ghani's work…"
                className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground text-foreground"
              />
              {busy ? (
                <button type="button" onClick={() => stop()} aria-label="Stop" className="shrink-0 p-1.5 rounded-lg bg-secondary text-foreground hover:opacity-80 transition-opacity">
                  <Square className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button type="submit" disabled={!input.trim()} aria-label="Send" className="shrink-0 p-1.5 rounded-lg bg-primary text-primary-foreground disabled:opacity-40 hover:opacity-90 transition-opacity">
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
            <p className="mt-1.5 text-[10px] text-center text-muted-foreground">AI can be imprecise — for anything important, reach Ghani directly.</p>
          </form>
        </div>
      )}
    </>
  );
}
