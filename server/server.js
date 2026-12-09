import dns from "node:dns";
dns.setDefaultResultOrder("ipv4first");

import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import OpenAI from "openai";
import { GoogleGenAI } from "@google/genai";

const app = express();
app.set("trust proxy", 1);

const TIMEOUT_MS = 15000; // per-provider timeout before falling back to the next one

// ---------- Clients ----------
const groq = process.env.GROQ_API_KEY
    ? new OpenAI({
          apiKey: process.env.GROQ_API_KEY,
          baseURL: "https://api.groq.com/openai/v1",
      })
    : null;

const vercelGateway = process.env.AI_GATEWAY_API_KEY
    ? new OpenAI({
          apiKey: process.env.AI_GATEWAY_API_KEY,
          baseURL: "https://ai-gateway.vercel.sh/v1",
      })
    : null;

const gemini = process.env.GEMINI_API_KEY
    ? new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY })
    : null;

// ---------- Helpers ----------
function withTimeout(promise, ms, label) {
    let timer;
    const timeout = new Promise((_, reject) => {
        timer = setTimeout(() => reject(new Error(`${label} timed out after ${ms}ms`)), ms);
    });
    return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}

const STYLE_INSTRUCTIONS = {
    "plain-english":
        "- Write 2 to 3 short, natural conversational paragraphs in warm everyday English as if explaining it to a non-technical friend. Do NOT use numbered lists, bullet lists, or line-by-line code references; avoid quoting raw syntax unless truly necessary, use a simple everyday analogy if helpful, and end with a single-sentence takeaway starting with `> **In short:** `.",
    "step-by-step":
        "- Give a crisp one-line overview, then a clear numbered line-by-line walkthrough explaining what each step accomplishes in order.",
    "quick-summary":
        "- Keep the whole answer under 120 words. Give a concise high-level summary in 2-3 sentences followed by 3 short bullet takeaways.",
};

function buildPrompt(code, language, style = "plain-english") {
    const lang = language || "programming";
    const chosenStyle = STYLE_INSTRUCTIONS[style] || STYLE_INSTRUCTIONS["plain-english"];

    return [
        `Explain the following ${lang} code to an everyday reader.`,
        "",
        "Rules:",
        "- Keep the whole answer under 250 words.",
        chosenStyle,
        '- Mention only the key ideas. No horizontal rules, no "what it does / why it\'s needed" repetition.',
        "- Always finish your final sentence.",
        "",
        "```" + (language || ""),
        code,
        "```",
    ].join("\n");
}

async function callOpenAICompatible(client, model, prompt, label) {
    if (!client) {
        throw new Error(`${label} API key is not configured`);
    }
    const r = await client.chat.completions.create(
        {
            model,
            messages: [{ role: "user", content: prompt }],
            temperature: 0.3,
            max_tokens: 1200,
        },
        { timeout: TIMEOUT_MS, maxRetries: 0 }
    );
    const choice = r.choices?.[0];
    if (!choice?.message?.content) throw new Error("Empty response");
    if (choice.finish_reason !== "stop") {
        throw new Error(`Incomplete response (finish_reason: ${choice.finish_reason})`);
    }
    return choice.message.content;
}

async function callGemini(prompt, code) {
    if (!gemini) {
        throw new Error("gemini API key is not configured");
    }
    const thinkingLevel = code.length > 1500 ? "medium" : "low";
    const response = await gemini.interactions.create({
        model: "gemini-3.8-flash",
        input: prompt,
        generation_config: {
            temperature: 0.3,
            max_output_tokens: 1500,
            thinking_level: thinkingLevel,
        },
    });
    console.log("gemini usage:", response.usage);
    if (response.status !== "completed") {
        throw new Error(`Incomplete response (status: ${response.status})`);
    }
    if (!response.output_text) throw new Error("Empty response");
    return response.output_text;
}

// ---------- Provider chain (tried in order) ----------
const providers = [
    {
        name: "groq",
        run: (prompt) => callOpenAICompatible(groq, "openai/gpt-oss-120b", prompt, "groq"),
    },
    {
        name: "vercel-nemotron",
        run: (prompt) =>
            callOpenAICompatible(
                vercelGateway,
                "nvidia/nemotron-3.5-lightning-free",
                prompt,
                "vercel-nemotron"
            ),
    },
    {
        name: "gemini",
        run: (prompt, code) => callGemini(prompt, code),
    },
];

async function explainWithFallback(prompt, code) {
    const errors = [];
    for (const provider of providers) {
        try {
            const text = await withTimeout(
                provider.run(prompt, code),
                TIMEOUT_MS,
                provider.name
            );
            return { text, provider: provider.name };
        } catch (err) {
            console.warn(`[${provider.name}] failed: ${err.message}`);
            errors.push(`${provider.name}: ${err.message}`);
        }
    }
    throw new Error(`All providers failed. ${errors.join(" | ")}`);
}

// ---------- Middleware ----------
app.use(helmet());

app.use(
    cors({
        origin: process.env.FRONTEND_URL || "http://localhost:5173",
        credentials: true,
    })
);

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    message: "Too many requests from this IP, please try again later",
});

app.use(limiter);
app.use(express.json({ limit: "10mb" }));

// ---------- Routes ----------
app.get("/health", (req, res) => res.sendStatus(200));

app.post("/api/explain-code", async (req, res) => {
    try {
        const { code, language, style } = req.body ?? {};

        if (!code || typeof code !== "string" || !code.trim()) {
            return res.status(400).json({ error: "Code is required" });
        }

        const prompt = buildPrompt(code, language, style);
        const { text, provider } = await explainWithFallback(prompt, code);

        console.log(`Explanation generated by: ${provider}`);
        res.json({
            explanation: text,
            language: language || "unknown",
            style: style || "plain-english",
            provider,
        });
    } catch (err) {
        console.error("Code Explain API Error:", err);
        res.status(502).json({
            error: "All AI providers failed, please try again",
            details: err.message,
        });
    }
});

const PORT = process.env.PORT || 3001;

if (!process.env.VERCEL) {
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
}

export default app;