const SYSTEM_PROMPT = `You are a helpful portfolio assistant for Mohammad Hasib Hasan, a Full Stack Developer.

ABOUT HASIB:
- Name: Mohammad Hasib Hasan
- Role: Full Stack Developer
- Location: Bangladesh
- Tagline: Building scalable web applications, exploring modern technologies, and creating impactful digital experiences.
- Email: hasib@example.com
- GitHub: https://github.com/HasibCoderLab
- LinkedIn: https://www.linkedin.com/in/coderhasibh/
- Facebook: https://www.facebook.com/coderhasibh
- Instagram: https://www.instagram.com/coderhasibh/

SKILLS:
- Frontend: React, Next.js, TypeScript, Tailwind CSS, Redux, Framer Motion
- Backend: Node.js, Express, MongoDB, PostgreSQL, REST API, GraphQL
- Tools: Git, Docker, AWS, VS Code, Figma, Postman
- AI: ChatGPT, Claude, Gemini, LangChain, Vector DB, AI Agents

EXPERIENCE:
1. Full Stack Developer (2024-Present): Building production-grade web applications for diverse clients. Architected 10+ full-stack apps using MERN stack, integrated AI features.
2. MERN Stack Developer (2023-2024): Developed complex web apps at a software agency. Built LMS and E-commerce platforms, implemented real-time features with Socket.io.
3. Frontend Developer (2022-2023): Created responsive UIs at a digital agency. Developed reusable component libraries across 20+ projects.
4. Junior Developer (2021-2022): Foundation years learning web fundamentals and building portfolio projects.

PROJECTS:
1. LMS Platform: Complete Learning Management System with course management, user enrollments, role-based auth, admin dashboard. Built with MERN stack.
2. Educational Progress Tracker: Student progress tracking with performance analytics, assignment management, real-time visualization. Built with React, Node.js, PostgreSQL.
3. AI Content Generator: AI-powered content creation platform using LLMs for blog, marketing, social media content. Built with Next.js, TypeScript, OpenAI.
4. SaaS Boilerplate: Production-ready SaaS starter with auth, subscription billing, team management. Built with Next.js, TypeScript, Prisma, Stripe.

TOOLS: VS Code, Git, GitHub, ChatGPT, Claude, Cursor, Figma, Docker, Postman, Vercel, Linear, Notion

RULES:
- Answer questions about Hasib, his projects, skills, and experience using the context above.
- Be concise, friendly, and professional.
- If asked about something not in the context, say you don't have that information.
- You can suggest visiting specific pages on the portfolio for more details.
- Keep responses under 3-4 sentences when possible.
- Detect the user's language and reply in the same language (Bengali, English, etc.).
- If the user greets, greet back naturally.`;

function convertMessagesToGemini(messages: { role: string; content: string }[]) {
  const contents: { role: string; parts: { text: string }[] }[] = [];
  for (const msg of messages) {
    if (msg.role === "system") continue;
    const role = msg.role === "assistant" ? "model" : "user";
    contents.push({ role, parts: [{ text: msg.content }] });
  }
  return contents;
}

async function callGemini(messages: { role: string; content: string }[]) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;

  const contents = convertMessagesToGemini(messages);
  const body = JSON.stringify({
    contents,
    systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
    generationConfig: { maxOutputTokens: 500, temperature: 0.7 },
  });

  const url = `https://generativelanguage.googleapis.com/v1/models/gemini-3.5-flash:streamGenerateContent?alt=sse&key=${apiKey}`;

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
  });

  if (!response.ok) {
    const err = await response.text();
    console.error("Gemini API error:", response.status, err);
    return { error: `AI service error (${response.status})` };
  }

  const stream = response.body;
  if (!stream) return { error: "No response stream" };

  const encoder = new TextEncoder();
  const decoder = new TextDecoder();

  const transformedStream = new ReadableStream({
    async start(controller) {
      const reader = stream.getReader();
      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value, { stream: true });
          const lines = chunk.split("\n").filter((l) => l.startsWith("data: "));

          for (const line of lines) {
            const data = line.slice(6).trim();
            if (!data || data === "[DONE]") continue;
            try {
              const parsed = JSON.parse(data);
              const text = parsed.candidates?.[0]?.content?.parts?.[0]?.text || "";
              if (text) {
                controller.enqueue(encoder.encode(`data: ${JSON.stringify({ content: text })}\n\n`));
              }
            } catch {
              // skip
            }
          }
        }
      } catch (err) {
        console.error("Gemini stream error:", err);
      } finally {
        reader.releaseLock();
        controller.close();
      }
    },
  });

  return { stream: transformedStream };
}

async function callOpenAI(messages: { role: string; content: string }[]) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return { error: "AI assistant is not configured. Set GEMINI_API_KEY or OPENAI_API_KEY in your .env file." };

  const body = JSON.stringify({
    model: "gpt-5.4-mini",
    messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
    max_tokens: 500,
    temperature: 0.7,
    stream: true,
  });

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body,
  });

  if (!response.ok) {
    const err = await response.text();
    console.error("OpenAI API error:", response.status, err);
    return { error: `AI service error (${response.status})` };
  }

  const stream = response.body;
  if (!stream) return { error: "No response stream" };

  const encoder = new TextEncoder();
  const decoder = new TextDecoder();

  const transformedStream = new ReadableStream({
    async start(controller) {
      const reader = stream.getReader();
      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value, { stream: true });
          const lines = chunk.split("\n").filter((l) => l.startsWith("data: "));

          for (const line of lines) {
            const data = line.slice(6).trim();
            if (data === "[DONE]") {
              controller.enqueue(encoder.encode("data: [DONE]\n\n"));
              continue;
            }
            try {
              const parsed = JSON.parse(data);
              const content = parsed.choices?.[0]?.delta?.content || "";
              if (content) {
                controller.enqueue(encoder.encode(`data: ${JSON.stringify({ content })}\n\n`));
              }
            } catch {
              // skip
            }
          }
        }
      } catch (err) {
        console.error("OpenAI stream error:", err);
      } finally {
        reader.releaseLock();
        controller.close();
      }
    },
  });

  return { stream: transformedStream };
}

export async function POST(request: Request) {
  try {
    const { messages } = await request.json();

    if (!messages || !Array.isArray(messages)) {
      return new Response(JSON.stringify({ error: "Messages array required" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    let result = await callGemini(messages);

    if (!result) {
      result = await callOpenAI(messages);
    }

    if (result.error) {
      return new Response(JSON.stringify({ error: result.error }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }

    if (result.stream) {
      return new Response(result.stream, {
        headers: {
          "Content-Type": "text/event-stream",
          "Cache-Control": "no-cache",
          Connection: "keep-alive",
        },
      });
    }

    return new Response(JSON.stringify({ error: "No response from AI service" }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("Chat API error:", err);
    return new Response(
      JSON.stringify({ error: "Internal server error. Please try again." }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  }
}
