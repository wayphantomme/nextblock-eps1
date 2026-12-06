import { GoogleGenAI } from "@google/genai";
import fs from "fs";
import path from "path";

const MODELS = [
  "gemini-3.1-flash-lite",
  "gemini-3.5-flash-lite",
  "gemini-3.6-flash",
  "gemini-3.8-flash",
];

const FALLBACK_REPLY =
  "Chat sedang penuh. Coba lagi sebentar ya, atau hubungi kami lewat kontak di halaman ini.";

function isRetryableError(err: unknown): boolean {
  if (!err || typeof err !== "object") return false;
  const e = err as { status?: number; code?: number; message?: string };
  const status = e.status ?? e.code;
  if (status === 429 || status === 503 || status === 404) return true;
  const msg = (e.message ?? "").toLowerCase();
  if (
    msg.includes("429") ||
    msg.includes("503") ||
    msg.includes("404") ||
    msg.includes("quota") ||
    msg.includes("unavailable") ||
    msg.includes("not found")
  )
    return true;
  return false;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { messages, userMessage } = body as {
      messages: { role: string; parts: { text: string }[] }[];
      userMessage: string;
    };

    if (!userMessage || typeof userMessage !== "string") {
      return Response.json(
        { reply: "Pesan tidak boleh kosong." },
        { status: 400 }
      );
    }

    if (userMessage.length > 500) {
      return Response.json(
        {
          reply:
            "Maaf, pesan terlalu panjang. Maksimal 500 karakter ya. 😊",
        },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return Response.json({ reply: FALLBACK_REPLY });
    }

    const systemPromptPath = path.join(process.cwd(), "system.md");
    const systemInstruction = fs.readFileSync(systemPromptPath, "utf-8");

    const filteredMessages = (Array.isArray(messages) ? messages : [])
      .filter((m) => m.role === "user" || m.role === "model")
      .slice(-10);

    const ai = new GoogleGenAI({ apiKey });

    for (const model of MODELS) {
      try {
        const chat = ai.chats.create({
          model,
          history: filteredMessages.map((m) => ({
            role: m.role as "user" | "model",
            parts: m.parts,
          })),
          config: {
            systemInstruction,
            maxOutputTokens: 500,
          },
        });

        const response = await chat.sendMessage({
          message: userMessage,
        });

        const reply = response.text ?? "";
        return Response.json({ reply });
      } catch (err) {
        if (isRetryableError(err)) {
          continue;
        }
        throw err;
      }
    }

    return Response.json({ reply: FALLBACK_REPLY });
  } catch {
    return Response.json({ reply: FALLBACK_REPLY });
  }
}
