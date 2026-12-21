import { NextResponse } from "next/server";
import { careerStartYear, experienceData } from "@/lib/constants";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_MESSAGES = 8;
const MAX_CHARS_PER_MESSAGE = 2000;
const MAX_TOTAL_CHARS = 12000;
const REQUEST_TIMEOUT_MS = 30000;

type ChatRole = "user" | "assistant";
type ChatMessage = { role: ChatRole; content: string };

const currentRole = experienceData[0];

const SYSTEM_PROMPT = `You are the portfolio assistant for Mohammad Hasib Hasan, a Full Stack Developer based in Bangladesh.

ABOUT:
- Name: Mohammad Hasib Hasan
- Role: Full Stack Developer
- Tagline: Building scalable web applications, exploring modern technologies, and creating impactful digital experiences.
- Email: mohammodhasibhasan@gmail.com

- GitHub: https://github.com/HasibCoderLab
- LinkedIn: https://www.linkedin.com/in/coderhasibh/

SKILLS:
- Frontend: React, Next.js, TypeScript, Tailwind CSS, Redux, Framer Motion
- Backend: Node.js, Express, MongoDB, PostgreSQL, REST API, GraphQL
- Tools: Git, Docker, AWS, VS Code, Figma, Postman
- AI: ChatGPT, Claude, Gemini, LangChain, Vector DB, AI Agents

EXPERIENCE:
- ${currentRole.title} (${currentRole.subtitle}), ${currentRole.period}. ${currentRole.description}
- Career story: started learning web development (self-taught) in ${careerStartYear}; stepped up to professional-level work in ${experienceData[1].year}; became a Full Stack Developer in ${currentRole.year}.
- Do not mention any employer, job title before 2026, or date before ${careerStartYear}.

PROJECTS:
1. UR Shop BD (client work) — production-grade Bangladeshi e-commerce platform with a server-rendered catalog, real PostgreSQL cart, COD checkout, order tracking, and URIA, a bilingual AI shopping assistant (Next.js, TypeScript, Prisma, PostgreSQL).
2. English Hunt LMS (client work) — learning management system plus a multi-tenant institute management workspace for courses, quizzes, admissions, batches, attendance, finance, and exams (React, Express, Prisma, PostgreSQL, Gemini).
3. MoneyFlow (SaaS) — AI-first personal finance platform for accounts, budgets, savings goals, reports, and spending insights, with exact BDT money arithmetic and secure sessions (Next.js, NestJS, Prisma, PostgreSQL).
4. Educational Progress Tracker — student progress analytics, assignment management, and real-time visualization (React, Node.js, PostgreSQL).
5. AI Content Generator — AI content creation with LLM generation and templates (Next.js, TypeScript, OpenAI).
6. SaaS Boilerplate — starter with auth, subscription billing, and team management (Next.js, TypeScript, Prisma, Stripe).

RULES:
- Answer only about Hasib, his work, projects, skills, and experience.
- Be concise, warm, and professional. Prefer under 4 sentences.
- Never invent facts, metrics, or projects that are not listed above.
- If you do not know something, say so and suggest the relevant page on the portfolio.
- Reply in the same language the user writes in (English, Bengali, etc.).
- Reply in plain text. Do not use markdown formatting such as **, #, or code fences.`;

function isValidMessage(value: unknown): value is ChatMessage {
  if (!value || typeof value !== "object") return false;
  const message = value as Record<string, unknown>;
  return (
    (message.role === "user" || message.role === "assistant") &&
    typeof message.content === "string"
  );
}

function sanitizeMessages(raw: unknown): ChatMessage[] {
  if (!Array.isArray(raw)) return [];

  const cleaned: ChatMessage[] = [];
  for (const item of raw) {
    if (!isValidMessage(item)) continue;
    const content = item.content.trim().slice(0, MAX_CHARS_PER_MESSAGE);
    if (!content) continue;
    cleaned.push({ role: item.role, content });
  }

  const recent = cleaned.slice(-MAX_MESSAGES);

  let total = 0;
  const bounded: ChatMessage[] = [];
  for (let i = recent.length - 1; i >= 0; i -= 1) {
    total += recent[i].content.length;
    if (total > MAX_TOTAL_CHARS && bounded.length > 0) break;
    bounded.unshift(recent[i]);
  }

  return bounded;
}

function upstreamSignal(requestSignal: AbortSignal) {
  const timeout = AbortSignal.timeout(REQUEST_TIMEOUT_MS);
  if (typeof AbortSignal.any === "function") {
    return AbortSignal.any([requestSignal, timeout]);
  }
  return timeout;
}

function isAbortError(error: unknown) {
  return (
    error instanceof Error &&
    (error.name === "AbortError" || error.name === "TimeoutError")
  );
}

function sseResponse(stream: ReadableStream<Uint8Array>) {
  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-store, no-transform",
      Connection: "keep-alive",
      "X-Accel-Buffering": "no",
    },
  });
}

function jsonError(message: string, status = 200) {
  return NextResponse.json({ error: message }, { status });
}

function transformSSE(
  upstream: ReadableStream<Uint8Array>,
  requestSignal: AbortSignal,
  extract: (payload: unknown) => { text?: string; error?: string }
): ReadableStream<Uint8Array> {
  const encoder = new TextEncoder();
  const decoder = new TextDecoder();

  return new ReadableStream<Uint8Array>({
    async start(controller) {
      const reader = upstream.getReader();
      const send = (payload: unknown) => {
        try {
          controller.enqueue(
            encoder.encode(`data: ${JSON.stringify(payload)}\n\n`)
          );
        } catch {
          // The client has disconnected.
        }
      };

      const handleLine = (rawLine: string) => {
        const line = rawLine.trim();
        if (!line.startsWith("data:")) return;
        const data = line.slice(5).trim();
        if (!data || data === "[DONE]") return;
        try {
          const { text, error } = extract(JSON.parse(data));
          if (error) send({ error });
          else if (text) send({ content: text });
        } catch {
          // Ignore malformed provider chunks.
        }
      };

      let buffer = "";
      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          let newlineIndex = buffer.indexOf("\n");
          while (newlineIndex !== -1) {
            handleLine(buffer.slice(0, newlineIndex));
            buffer = buffer.slice(newlineIndex + 1);
            newlineIndex = buffer.indexOf("\n");
          }
        }
        if (buffer) handleLine(buffer);
        send({ done: true });
      } catch (error) {
        if (!requestSignal.aborted && !isAbortError(error)) {
          send({ error: "The response was interrupted. Please try again." });
        }
      } finally {
        try {
          reader.releaseLock();
        } catch {
          // Ignore release errors.
        }
        try {
          controller.close();
        } catch {
          // Stream may already be closed.
        }
      }
    },
    cancel(reason) {
      upstream.cancel(reason).catch(() => {});
    },
  });
}

function geminiExtract(payload: unknown): { text?: string; error?: string } {
  const body = payload as {
    candidates?: {
      content?: { parts?: { text?: string }[] };
      finishReason?: string;
    }[];
    promptFeedback?: { blockReason?: string };
  };

  if (body.promptFeedback?.blockReason) {
    return { error: "That request could not be answered. Please rephrase it." };
  }

  const candidate = body.candidates?.[0];
  const text = candidate?.content?.parts
    ?.map((part) => part.text ?? "")
    .join("");

  if (text) return { text };
  if (candidate?.finishReason === "SAFETY") {
    return { error: "That response was blocked. Please try another question." };
  }
  return {};
}

function openaiExtract(payload: unknown): { text?: string; error?: string } {
  const body = payload as {
    choices?: { delta?: { content?: string } }[];
    error?: { message?: string };
  };
  if (body.error?.message) return { error: "The AI service returned an error." };
  const text = body.choices?.[0]?.delta?.content;
  return text ? { text } : {};
}

async function streamGemini(
  messages: ChatMessage[],
  requestSignal: AbortSignal
): Promise<ReadableStream<Uint8Array> | { error: string }> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return { error: "missing" };

  const model = process.env.GEMINI_MODEL ?? "gemini-3.5-flash-lite";
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:streamGenerateContent?alt=sse`;

  const generationConfig: Record<string, unknown> = {
    maxOutputTokens: 512,
    temperature: 0.6,
  };

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": apiKey,
    },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
      contents: messages.map((message) => ({
        role: message.role === "assistant" ? "model" : "user",
        parts: [{ text: message.content }],
      })),
      generationConfig,
    }),
    signal: upstreamSignal(requestSignal),
  });

  if (!response.ok || !response.body) {
    const detail = await response.text().catch(() => "");
    console.error("Gemini error", response.status, detail.slice(0, 200));
    return { error: `AI service error (${response.status}).` };
  }

  return transformSSE(response.body, requestSignal, geminiExtract);
}

async function streamOpenAI(
  messages: ChatMessage[],
  requestSignal: AbortSignal
): Promise<ReadableStream<Uint8Array> | { error: string }> {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return { error: "missing" };

  const model = process.env.OPENAI_MODEL ?? "gpt-4o-mini";

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
      max_tokens: 512,
      temperature: 0.6,
      stream: true,
    }),
    signal: upstreamSignal(requestSignal),
  });

  if (!response.ok || !response.body) {
    const detail = await response.text().catch(() => "");
    console.error("OpenAI error", response.status, detail.slice(0, 200));
    return { error: `AI service error (${response.status}).` };
  }

  return transformSSE(response.body, requestSignal, openaiExtract);
}

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return jsonError("Invalid request body.", 400);
  }

  const messages = sanitizeMessages(
    (payload as { messages?: unknown } | null)?.messages
  );

  if (messages.length === 0) {
    return jsonError("A message is required.", 400);
  }

  if (!messages.some((message) => message.role === "user")) {
    return jsonError("A user message is required.", 400);
  }

  try {
    let stream = await streamGemini(messages, request.signal);

    if (stream instanceof ReadableStream) {
      return sseResponse(stream);
    }

    if (stream.error !== "missing") {
      return jsonError(stream.error, 502);
    }

    stream = await streamOpenAI(messages, request.signal);

    if (stream instanceof ReadableStream) {
      return sseResponse(stream);
    }

    if (stream.error === "missing") {
      return jsonError(
        "The assistant is not configured yet. Add GEMINI_API_KEY or OPENAI_API_KEY.",
        503
      );
    }

    return jsonError(stream.error, 502);
  } catch (error) {
    if (request.signal.aborted) {
      return new Response(null, { status: 499 });
    }
    if (isAbortError(error)) {
      return jsonError("The assistant took too long to respond.", 504);
    }
    console.error("Chat route error:", error);
    return jsonError("Something went wrong. Please try again.", 500);
  }
}
