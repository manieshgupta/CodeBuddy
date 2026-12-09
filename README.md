<div align="center">

# CodeBuddy

**A full-stack AI code-explainer that translates JavaScript, Python, Java, and C++ snippets into plain-English reading sheets across three reading modes.**

<p>
  <a href="https://codebuddy123.vercel.app/"><strong>Live Demo ↗</strong></a>
  &nbsp;·&nbsp;
  <a href="#visual-preview"><strong>Screenshots</strong></a>
  &nbsp;·&nbsp;
  <a href="#system-architecture--engineering-highlights"><strong>Architecture</strong></a>
  &nbsp;·&nbsp;
  <a href="#local-development-quick-start"><strong>Local Setup</strong></a>
</p>

<p>
  <img src="https://img.shields.io/badge/React-19.2-141413?style=flat-square&logo=react&logoColor=61DAFB" alt="React 19" />
  <img src="https://img.shields.io/badge/Vite-5.2-141413?style=flat-square&logo=vite&logoColor=646CFF" alt="Vite 5" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4.0-141413?style=flat-square&logo=tailwindcss&logoColor=38BDF8" alt="Tailwind CSS 4" />
  <img src="https://img.shields.io/badge/Framer_Motion-15-141413?style=flat-square&logo=framer&logoColor=FFFFFF" alt="Framer Motion" />
  <img src="https://img.shields.io/badge/Express-5.3-141413?style=flat-square&logo=express&logoColor=FFFFFF" alt="Express 5" />
  <img src="https://img.shields.io/badge/Node.js-ESM-141413?style=flat-square&logo=nodedotjs&logoColor=339933" alt="Node.js" />
  <img src="https://img.shields.io/badge/Deployed-Vercel-FF4F17?style=flat-square&logo=vercel&logoColor=FFFFFF" alt="Vercel" />
</p>

</div>

---

## Visual Preview

| Landing Page & 3D Code-to-Clarity Prism (`/`) | Interactive Split-Pane Workspace (`/explainer`) |
| :---: | :---: |
| ![CodeBuddy landing page hero with 3D layered prism](client/public/screenshots/hero-preview.png) | ![CodeBuddy split-pane code explainer workspace](client/public/screenshots/workspace-demo.png) |

> **Try it live:** Visit **[https://codebuddy123.vercel.app/](https://codebuddy123.vercel.app/)** for the interactive landing page and **[https://codebuddy123.vercel.app/explainer](https://codebuddy123.vercel.app/explainer)** for the workspace.

---

## Why CodeBuddy & Core Features

Unfamiliar code slows down students working through coursework, PMs and founders reviewing product logic, and engineers onboarding onto new codebases. Most AI chat tools return dense walls of text with no consistent structure or reading level control. CodeBuddy solves this with a focused, split-pane translator designed around clear, repeatable explanation formats and zero account friction.

- **Three Distinct Explanation Modes:** Switch between **Plain English** (conversational paragraphs + concise takeaway callout), **Step-by-Step** (numbered line-by-line walkthrough), and **Quick Summary** (under-120-word overview + 3 bullet takeaways) with mode-matched prompts and dynamic result headings.
- **Fault-Tolerant Multi-Provider AI Pipeline:** Sequential provider fallback chain (**Groq** → **Vercel AI Gateway** → **Google Gemini**) with per-provider `15s` hard timeouts, completion/truncation checks, and guarded key initialization so partial API key configurations fail over cleanly.
- **Tactile Split-Pane Workspace (`/explainer`):** Synchronized line-numbered code editor supporting **Python**, **JavaScript**, **Java**, and **C++**, one-click clipboard paste, local file upload with extension-based language auto-detection, and `Ctrl/Cmd + Enter` submission.
- **Interactive Landing Page & 3D Prism (`/`):** Hardware-accelerated CSS 3D layered acrylic & paper stack driven by cursor parallax, scroll progress, and touch toggle—paired with a bidirectional line-to-sentence **Split-Sheet Live Translator** that hands snippets directly into `/explainer`.
- **Export, Copy & Browser-Local History:** Copy formatted explanations or export them as `.md` reading sheets, with automatic `localStorage` persistence (up to 25 recent translations) accessible from a slide-over **Saved History** drawer.
- **Hardened Express 5 Backend:** Built with `helmet` security headers, configurable `cors`, IP-based rate limiting (`100` requests / `15 min`), payload validation, and IPv4-first DNS ordering for consistent external API latency.

---

## Tech Stack

| Layer | Technology | Engineering Purpose |
| :--- | :--- | :--- |
| **Frontend Core** | React `19.2`, Vite `5.2`, React Router `7` | SPA architecture using React 19 `useActionState` form actions, client-side routing (`/` and `/explainer`), and manual Rollup vendor chunking |
| **Styling & Motion** | Tailwind CSS `4.0`, Framer Motion `15`, Lucide React | Layered `@layer components` design system (*Tactile Editorial Daylight*), spring-physics 3D prism, `AnimatePresence` drawers, and `prefers-reduced-motion` support |
| **Output Rendering** | `react-markdown`, `remark-gfm` | Safe, structured rendering of GitHub-Flavored Markdown explanations into styled numbered cards, inline code badges, and blockquotes |
| **Backend / API** | Node.js (ESM), Express `5.3`, Helmet, CORS, `express-rate-limit` | REST API (`POST /api/explain-code`, `GET /health`) with security headers, rate limiting, `10 MB` JSON body cap, and Vercel serverless compatibility |
| **AI Integration** | `openai` SDK, `@google/genai` SDK | Multi-provider fallback across Groq (`openai/gpt-oss-120b`), Vercel AI Gateway (`nvidia/nemotron-3.5-lightning-free`), and Gemini (`gemini-3.8-flash` with adaptive thinking level) |
| **Deployment** | Vercel (`client/vercel.json`) | SPA catch-all rewrites (`/(.*)` → `/index.html`) preventing 404s on deep links/refreshes at `/explainer`, plus serverless Express export when `process.env.VERCEL` is set |

---

## System Architecture & Engineering Highlights

### End-to-End Request & Data Flow
1. **Client Input & Action Dispatch:** The user pastes code, uploads a file (`.js`, `.py`, `.java`, `.cpp`, etc.), selects a language and reading mode (`plain-english`, `step-by-step`, or `quick-summary`), and submits via React 19's `useActionState` hook (`client/src/actions/index.js`).
2. **Validation & Security Middleware:** `POST /api/explain-code` passes through `helmet`, origin-restricted `cors`, `express-rate-limit`, and `express.json`. Empty or non-string `code` payloads short-circuit with `400 Bad Request`.
3. **Style-Aware Prompt Construction:** `buildPrompt(code, language, style)` in `server/server.js` injects strict formatting rules per reading mode (prose vs. numbered line walkthrough vs. executive summary) so outputs remain concise and structurally predictable.
4. **Resilient Multi-Provider Fallback:** `explainWithFallback()` iterates through `groq` → `vercel-nemotron` → `gemini`, racing each call against a `15,000 ms` timeout (`Promise.race` with timer cleanup) and rejecting empty or truncated responses (`finish_reason !== "stop"`). Gemini dynamically scales `thinking_level` (`low` vs. `medium`) for snippets exceeding `1,500` characters.
5. **Structured Rendering & Persistence:** The client renders the returned Markdown via `CodeExplanation`, computes estimated reading time, saves the entry to `localStorage` (`codebuddy_history_v1`), and provides one-click clipboard copy and `.md` file download.

### Key UX & Frontend Engineering Choices
- **Responsive Layout Integrity:** Global `overflow-x: clip` prevents 3D transforms and wide code lines from introducing horizontal scrollbars. Below `1024px`, the split-pane workspace stacks vertically with automatic smooth scrolling to the output card and a mobile-only **Jump to Explanation** affordance (`lg:hidden`).
- **Tailwind v4 Cascade Discipline:** Custom surface and button primitives (`.cb-btn-vermilion`, `.cb-btn-paper`, `.cb-paper-card`) are explicitly scoped inside `@layer components` so Tailwind utility overrides (`lg:hidden`, `sm:w-auto`, spacing) always resolve predictably.
- **Bundle & Motion Performance:** `client/vite.config.js` splits `framer-motion` and `react-markdown`/`remark-gfm` into dedicated cacheable vendor chunks (~100 kB gzipped main bundle). All interactive controls enforce `44px` minimum touch targets and respect `prefers-reduced-motion`.

### Project Structure
```text
CodeBuddy/
├── client/                     # React 19 + Vite + Tailwind CSS v4 frontend
│   ├── src/
│   │   ├── actions/            # React 19 form action calling /api/explain-code
│   │   ├── components/
│   │   │   ├── forms/          # Split-pane editor & workspace form
│   │   │   ├── landing/        # Floating navbar, 3D prism, split-sheet demo, storyboard
│   │   │   └── shared/         # BrandMark, Toast notifications
│   │   ├── data/               # Language configs, reading styles, interactive presets
│   │   └── pages/              # LandingPage (/)
│   ├── vercel.json             # Client-side SPA routing rewrites
│   └── vite.config.js          # Build & manual vendor chunk config
├── server/                     # Express 5 AI gateway & fallback API
│   └── server.js               # Routes, middleware, prompt builder, provider chain
└── LICENSE                     # MIT License
```

---

## Local Development Quick Start

### Prerequisites
- **Node.js** `18+` and **npm**
- At least one AI provider API key (`GROQ_API_KEY`, `AI_GATEWAY_API_KEY`, or `GEMINI_API_KEY`)

### 1. Clone the Repository
```bash
git clone https://github.com/manieshgupta/CodeBuddy.git
cd CodeBuddy
```

### 2. Configure & Start the Backend (`server/`)
```bash
cd server
npm install
```

Create `server/.env` (at least one provider key is required; others are skipped automatically if omitted):
```env
PORT=3001
FRONTEND_URL=http://localhost:5173

# Configure one or more providers (tried in fallback order)
GROQ_API_KEY=your_groq_api_key
AI_GATEWAY_API_KEY=your_vercel_ai_gateway_key
GEMINI_API_KEY=your_google_gemini_api_key
```

Start the Express API server:
```bash
npm run dev
```

### 3. Configure & Start the Frontend (`client/`)
Open a second terminal from the repository root:
```bash
cd client
npm install
```

Create `client/.env.local` (or `client/.env`):
```env
VITE_API_BASE_URL=http://localhost:3001/api
```

Start the Vite dev server:
```bash
npm run dev
```

Open **`http://localhost:5173`** for the landing page and **`http://localhost:5173/explainer`** for the workspace.

### Useful Client Scripts
```bash
npm run lint      # ESLint check with --max-warnings 0
npm run build     # Production Vite build with vendor chunking
npm run preview   # Preview production build locally
```

---

## Author & Links

Built by **Maniesh Gupta**.

- **Live App:** [https://codebuddy123.vercel.app/](https://codebuddy123.vercel.app/)
- **GitHub:** [https://github.com/manieshgupta](https://github.com/manieshgupta)
- **Repository:** [https://github.com/manieshgupta/CodeBuddy](https://github.com/manieshgupta/CodeBuddy)
- **LinkedIn:** [https://linkedin.com/in/manieshgupta](https://linkedin.com/in/manieshgupta)
- **Portfolio:** [https://manieshgupta.netlify.app/](https://manieshgupta.netlify.app/)
- **Email:** [manieshgupta333@gmail.com](mailto:manieshgupta333@gmail.com)

---

## License

This project is licensed under the **MIT License** — see the [LICENSE](./LICENSE) file for details.
