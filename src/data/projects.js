export const projects = [
  {
    id: 1,
    name: "Query Vault 2.0",
    subtitle: "Enterprise Multimodal RAG, LangGraph & MCP Canvas Platform",
    problem:
      "Enterprise AI assistants lacked strict defense-in-depth guardrails, multi-tenant vector isolation, and reusable tool orchestration—making it risky to process sensitive documents, audio, and live code execution in one workspace.",
    architecture:
      "Next.js 14 Modular UI → FastAPI Async Backend + OWASP Middleware → LangGraph Orchestrator → Reusable MCP Server (Stdio/HTTP) & Dual-Engine RAG (Pinecone + FAISS) → Groq LLaMA 3.3-70B & Whisper STT.",
    tech: [
      "Next.js",
      "FastAPI",
      "LangGraph",
      "MCP Server",
      "Pinecone",
      "Groq",
      "Whisper",
      "Three.js",
      "TailwindCSS",
    ],
    decisions: [
      "Decoupled MCP Tooling: Separated AI workflow orchestration (LangGraph) from a standalone reusable MCP Server providing Matplotlib charts, ReportLab PDFs, OpenPyXL sheets, iLovePDF-style utilities, and sandboxed Python (-I subprocess) execution.",
      "Defense-in-Depth Guardrails: Enforced OWASP security headers, prompt-injection & destructive-command filtering, automated PII masking before LLM calls, IDOR ownership checks, and multi-tenant Pinecone namespace isolation (user_{id} / project_{id}).",
      "Interactive Canvas & Dual Themes: Built a live slide-out Canvas drawer with in-browser Python execution, 1-click PDF/XLSX export, 36-glyph project workspaces, and Studio Default + 8-Bit Minecraft Pixel themes with a Three.js 3D mascot.",
    ],
    challenges:
      "Preventing arbitrary code execution and cross-tenant data bleed while keeping tool routing sub-second. Solved with isolated -I subprocess sandboxing (blocking os/subprocess/sys/socket with 5–10s timeouts) and strict namespace-scoped vector queries.",
    results:
      "Delivered an enterprise multimodal platform with dual-engine RAG, Whisper speech-to-text, 20+ free MCP document/media tools, and zero-leakage multi-tenant isolation deployed on Vercel.",
    github: "https://github.com/spidyraj/multimodal_chatbot_multiluinguial",
    demo: "https://multimodal-chatbot-multiluinguial.vercel.app/",
    image: "/images/chatbot.png",
    highlight: "LangGraph + MCP · Guardrailed RAG · Interactive Canvas",
  },
  {
    id: 2,
    name: "Task Management System",
    subtitle: "Enterprise Full-Stack Application",
    problem:
      "Needed a scalable, secure task management system with advanced filtering, pagination, and real-time state synchronization.",
    architecture:
      "Next.js Frontend → Express.js API Layer → Prisma ORM → PostgreSQL (Supabase) Database.",
    tech: ["Next.js", "Express.js", "Prisma", "PostgreSQL", "TailwindCSS", "JWT", "Vercel"],
    decisions: [
      "Layered Architecture: Clean separation of Next.js SPA frontend and REST API backend.",
      "Secure Auth: Implemented JWT with 15min access & 7day refresh tokens for seamless sessions.",
      "Optimistic UI: Enhanced UX with server state management and optimistic updates.",
    ],
    challenges:
      "Handling complex state management with pagination and advanced filtering on the client side while maintaining sync with the backend. Solved using optimized React hooks.",
    results:
      "Engineered scalable REST APIs managing 10,000+ mock records with <50ms query response times via Prisma & PostgreSQL indexing.",
    github: "https://github.com/spidyraj/task_management_trial",
    demo: "https://task-management-trial-peach.vercel.app/",
    image: "/images/task_management.png",
    highlight: "Next.js & Express.js · JWT Auth",
  },
  {
    id: 3,
    name: "FitPulse AI",
    subtitle: "Full-Stack Fitness, Nutrition & AI Coaching Platform",
    problem:
      "Fitness trackers often lack unified metabolic telemetry, culturally relevant nutrition databases, and context-aware coaching backed by a clean, testable API architecture.",
    architecture:
      "React 18 + TypeScript (Vite) → FastAPI Routers + PyJWT Auth Guard → Domain Services & TTLCache → SQLAlchemy 2.0 Repositories → SQLite / PostgreSQL & Groq (llama-3.1-8b-instant).",
    tech: [
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Groq",
      "Docker",
      "Vercel",
    ],
    decisions: [
      "Strict 4-Layer Python Backend: Engineered clean separation across API Routers → Services → Repositories → SQLAlchemy 2.0 ORM models with Pydantic v2 camelCase schemas and isolated in-memory pytest integration suites.",
      "Metabolic & Nutrition Engine: Built MET × Weight × Intensity calorie burn calculations, Mifflin-St Jeor BMR/TDEE & macro calculators, hydration ring tracking, body metrics SVG trend sync, and a 90+ seeded Indian & global food database.",
      "Cached FitCoach AI & Gamification: Integrated Groq llama-3.1-8b-instant with SHA-256 prompt-keyed TTLCache for context-enriched coaching, alongside an 8-tier Bronze-to-Platinum achievement trophy cabinet and workout streaks.",
    ],
    challenges:
      "Ensuring zero-config local development while remaining production-ready for PostgreSQL/Railway and CI/CD. Solved with dual SQLite/PostgreSQL SQLAlchemy engine configuration, idempotent startup food seeding, and GitHub Actions CI.",
    results:
      "Shipped a full-stack fitness & AI coaching platform featuring live workout/rest timers, 7-day energy balance charts, automated profile BMI/TDEE sync, and full pytest + Vite build CI verification.",
    github: "https://github.com/spidyraj/Fitness-Tracker-Full-Stack-Application",
    demo: "https://fitness-tracker-full-stack-applicat.vercel.app",
    image: "/images/project-fitnesstracker.png",
    highlight: "FastAPI + SQLAlchemy 2.0 · React TS · Groq AI Coach",
  },
]
