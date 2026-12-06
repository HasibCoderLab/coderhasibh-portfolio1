"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Bot, X, Send, Square, Sparkles, AlertCircle } from "lucide-react";

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

const GREETING: Message = {
  id: "greeting",
  role: "assistant",
  content:
    "Hi, I'm Hasib's assistant. Ask me about his work, projects, or technical background.",
};

class ChatError extends Error {}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([GREETING]);
  const [input, setInput] = useState("");
  const [status, setStatus] = useState<"idle" | "streaming">("idle");
  const [error, setError] = useState<string | null>(null);

  const scrollRef = useRef<HTMLDivElement>(null);
  const stickToBottom = useRef(true);
  const abortRef = useRef<AbortController | null>(null);
  const idRef = useRef(0);

  const nextId = useCallback(() => {
    idRef.current += 1;
    return `m${idRef.current}`;
  }, []);

  const scrollToBottom = useCallback((smooth = true) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTo({
      top: el.scrollHeight,
      behavior: smooth ? "smooth" : "auto",
    });
  }, []);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const distance = el.scrollHeight - el.scrollTop - el.clientHeight;
    stickToBottom.current = distance < 64;
  };

  useEffect(() => {
    if (open && stickToBottom.current) scrollToBottom(false);
  }, [open, scrollToBottom]);

  useEffect(() => {
    if (stickToBottom.current) scrollToBottom(status === "idle");
  }, [messages, status, scrollToBottom]);

  useEffect(() => {
    return () => abortRef.current?.abort("unmount");
  }, []);

  const updateAssistant = useCallback((id: string, content: string) => {
    setMessages((prev) =>
      prev.map((message) =>
        message.id === id ? { ...message, content } : message
      )
    );
  }, []);

  const handleStop = useCallback(() => {
    abortRef.current?.abort("stopped");
  }, []);

  const handleSend = useCallback(async () => {
    const text = input.trim();
    if (!text || status === "streaming") return;

    setInput("");
    setError(null);
    stickToBottom.current = true;

    const userMessage: Message = { id: nextId(), role: "user", content: text };
    const assistantId = nextId();
    const history = [...messages, userMessage]
      .filter((message) => message.id !== "greeting")
      .map(({ role, content }) => ({ role, content }));

    setMessages((prev) => [
      ...prev,
      userMessage,
      { id: assistantId, role: "assistant", content: "" },
    ]);
    setStatus("streaming");

    const controller = new AbortController();
    abortRef.current = controller;
    const timeout = setTimeout(() => controller.abort("timeout"), 45000);
    let received = false;

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
        signal: controller.signal,
      });

      const contentType = response.headers.get("content-type") ?? "";

      if (contentType.includes("application/json")) {
        const data = await response.json().catch(() => null);
        if (!response.ok || data?.error) {
          throw new ChatError(
            data?.error ?? `Request failed (${response.status}).`
          );
        }
        if (typeof data?.content === "string" && data.content) {
          received = true;
          updateAssistant(assistantId, data.content);
        }
        return;
      }

      if (!contentType.includes("text/event-stream")) {
        throw new ChatError(`Unexpected response (${response.status}).`);
      }

      const reader = response.body?.getReader();
      if (!reader) throw new ChatError("No response stream received.");

      const decoder = new TextDecoder();
      let buffer = "";
      let full = "";
      let finished = false;

      while (!finished) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        let newlineIndex = buffer.indexOf("\n");
        while (newlineIndex !== -1) {
          const line = buffer.slice(0, newlineIndex).trim();
          buffer = buffer.slice(newlineIndex + 1);
          newlineIndex = buffer.indexOf("\n");

          if (!line.startsWith("data:")) continue;
          const raw = line.slice(5).trim();
          if (!raw) continue;

          let event: { content?: string; error?: string; done?: boolean };
          try {
            event = JSON.parse(raw);
          } catch {
            continue;
          }

          if (event.done) {
            finished = true;
            break;
          }
          if (event.error) {
            throw new ChatError(event.error);
          }
          if (event.content) {
            received = true;
            full += event.content;
            updateAssistant(assistantId, full);
          }
        }
      }

      if (!received) {
        throw new ChatError("No response received. Please try again.");
      }
    } catch (err) {
      if (controller.signal.aborted) {
        if (controller.signal.reason === "timeout") {
          setError("The assistant took too long to respond. Please try again.");
        }
      } else if (err instanceof ChatError) {
        setError(err.message);
      } else {
        setError("Connection error. Please check your network and try again.");
      }
    } finally {
      clearTimeout(timeout);
      setStatus("idle");
      abortRef.current = null;
      if (!received) {
        setMessages((prev) =>
          prev.filter((message) => message.id !== assistantId)
        );
      }
    }
  }, [input, messages, status, updateAssistant, nextId]);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      void handleSend();
    }
  };

  const streaming = status === "streaming";

  return (
    <>
      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-40 right-4 z-50 flex w-[380px] max-w-[calc(100vw-32px)] flex-col overflow-hidden rounded-2xl border border-zinc-800/70 bg-zinc-950/95 shadow-2xl shadow-black/50 backdrop-blur-xl md:bottom-24 md:right-6"
            role="dialog"
            aria-label="Portfolio assistant"
          >
            <div className="flex items-center justify-between border-b border-zinc-800/60 px-4 py-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-full border border-zinc-800 bg-zinc-900">
                  <Bot className="h-4 w-4 text-violet-300" />
                </div>
                <div>
                  <p className="text-sm font-medium text-zinc-100">
                    Ask about Hasib
                  </p>
                  <p className="text-[10px] text-zinc-500">AI assistant</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="flex h-7 w-7 items-center justify-center rounded-lg text-zinc-500 transition-colors hover:bg-zinc-800/60 hover:text-zinc-200"
                aria-label="Close assistant"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div
              ref={scrollRef}
              onScroll={handleScroll}
              className="h-[min(52vh,400px)] space-y-4 overflow-y-auto p-4"
              role="log"
              aria-live="polite"
              aria-relevant="text"
            >
              {messages.map((message) => {
                const isUser = message.role === "user";
                const isPending =
                  !isUser && !message.content && streaming;
                return (
                  <div
                    key={message.id}
                    className={`flex ${isUser ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-wrap break-words ${
                        isUser
                          ? "bg-zinc-100 text-zinc-900"
                          : "border border-zinc-800/60 bg-zinc-900/60 text-zinc-300"
                      }`}
                    >
                      {isPending ? (
                        <span className="flex items-center gap-1 py-0.5">
                          <span className="sr-only">
                            Assistant is preparing a response
                          </span>
                          {[0, 1, 2].map((dot) => (
                            <span
                              key={dot}
                              className="h-1.5 w-1.5 animate-pulse rounded-full bg-zinc-500"
                              style={{ animationDelay: `${dot * 160}ms` }}
                            />
                          ))}
                        </span>
                      ) : (
                        message.content
                      )}
                    </div>
                  </div>
                );
              })}

              {error ? (
                <div
                  className="flex items-start gap-2 rounded-xl border border-red-500/15 bg-red-500/5 p-3"
                  role="alert"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                  <p className="text-xs leading-relaxed text-red-300">
                    {error}
                  </p>
                </div>
              ) : null}
            </div>

            <div className="border-t border-zinc-800/60 p-3">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask about Hasib..."
                  aria-label="Message"
                  className="min-w-0 flex-1 rounded-xl border border-transparent bg-zinc-900/70 px-4 py-2.5 text-sm text-zinc-100 outline-none placeholder:text-zinc-600 transition-colors focus:border-zinc-700"
                />
                {streaming ? (
                  <button
                    type="button"
                    onClick={handleStop}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-zinc-700 bg-zinc-900 text-zinc-300 transition-colors hover:bg-zinc-800 hover:text-zinc-100"
                    aria-label="Stop generating"
                  >
                    <Square className="h-3.5 w-3.5 fill-current" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => void handleSend()}
                    disabled={!input.trim()}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-zinc-100 text-zinc-950 transition-all hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
                    aria-label="Send message"
                  >
                    <Send className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="fixed bottom-24 right-4 z-50 flex h-13 w-13 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white shadow-lg shadow-violet-500/20 transition-all hover:scale-105 hover:shadow-violet-500/40 active:scale-95 md:bottom-6 md:right-6"
        aria-label={open ? "Close assistant" : "Open assistant"}
        aria-expanded={open}
      >
        {open ? <X className="h-5 w-5" /> : <Sparkles className="h-5 w-5" />}
      </button>
    </>
  );
}
