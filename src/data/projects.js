export const projects = [
  {
    id: 1,
    name: "Query Vault 2.0",
    subtitle: "Agentic Multimodal RAG & MCP Platform",
    period: "Dec 2025 – Mar 2026",
    problem:
      "Enterprise AI assistants lacked strict defense-in-depth guardrails, multi-tenant vector isolation, and reusable tool orchestration—making it risky to process sensitive documents, audio, and live code execution in one workspace.",
    architecture:
      "Next.js 14 Modular UI → FastAPI Async Backend + OWASP Middleware → LangGraph StateGraph → Reusable MCP Server & Dual RAG (Pinecone + FAISS) → Groq LLaMA 3.3-70B & Whisper STT.",
    tech: [
      "FastAPI",
      "LangGraph",
      "MCP",
      "PostgreSQL",
      "Pinecone",
      "LangChain",
      "Groq",
      "Whisper",
      "Next.js",
    ],
    decisions: [
      "LangGraph StateGraph & MCP Server: Built conditional guardrail, routing, tool-dispatch, RAG, and chat nodes backed by a standalone MCP server (chart, PDF, Excel, Word, and sandboxed -I Python tools) reusable by external MCP clients.",
      "Defense-in-Depth Security: Implemented prompt-injection detection, PII masking before LLM calls, upload validation, JWT authentication, OWASP headers, and per-user / per-project Pinecone namespace isolation.",
      "Dual RAG & Regression Evals: Designed Pinecone retrieval for persistent PDF/DOCX/TXT docs and FAISS for timestamp-windowed Whisper audio (English/Hindi), covered by pytest and DeepEval faithfulness/retrieval test suites.",
    ],
    challenges:
      "Preventing arbitrary code execution and cross-tenant data bleed while keeping tool routing sub-second. Solved with isolated -I subprocess sandboxing (blocking os/subprocess/sys/socket with 5–10s timeouts) and strict namespace-scoped vector queries.",
    results:
      "Delivered an enterprise multimodal platform with dual-engine RAG, Whisper speech-to-text, 20+ free MCP document/media tools, interactive Canvas, and Studio + 8-Bit Pixel themes deployed on Vercel.",
    github: "https://github.com/spidyraj/multimodal_chatbot_multiluinguial",
    demo: "https://multimodal-chatbot-multiluinguial.vercel.app/",
    image: "/images/chatbot.png",
    highlight: "LangGraph + MCP · Dual RAG · DeepEval",
  },
  {
    id: 2,
    name: "FitPulse AI",
    subtitle: "AI-Powered Full-Stack Fitness & Coaching Platform",
    period: "Nov 2025 – Feb 2026",
    problem:
      "Fitness trackers often lack unified metabolic telemetry, culturally relevant nutrition databases, and context-aware coaching backed by a clean, testable API architecture.",
    architecture:
      "React 18 + TypeScript (Vite) → FastAPI Routers + PyJWT Auth Guard → Domain Services & TTLCache → SQLAlchemy 2.0 Repositories → PostgreSQL / SQLite & Groq (LLaMA 3).",
    tech: [
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "PostgreSQL",
      "React",
      "TypeScript",
      "Groq",
      "Docker",
    ],
    decisions: [
      "Layered FastAPI Architecture: Engineered clean separation across API Routers → Services → Repositories → SQLAlchemy 2.0 ORM models with Pydantic v2 schemas, stateless JWT auth, and isolated pytest integration suites.",
      "Metabolic & Nutrition Engine: Built MET × Weight × Intensity calorie burn calculations, Mifflin-St Jeor BMR/TDEE & macro calculators, hydration ring tracking, body metrics SVG trend sync, and a 90+ seeded Indian & global food database.",
      "Cached FitCoach AI & Gamification: Integrated Groq LLaMA 3 with SHA-256 prompt-keyed TTLCache to cut redundant AI requests, alongside an 8-tier achievement trophy cabinet and workout streaks.",
    ],
    challenges:
      "Ensuring zero-config local development while remaining production-ready for PostgreSQL/Docker and CI/CD. Solved with dual SQLite/PostgreSQL SQLAlchemy engine configuration, idempotent startup seeding, and GitHub Actions CI.",
    results:
      "Shipped a containerized full-stack fitness & AI coaching platform featuring live workout/rest timers, 7-day energy balance charts, automated profile BMI/TDEE sync, and full pytest + Vite build verification.",
    github: "https://github.com/spidyraj/Fitness-Tracker-Full-Stack-Application",
    demo: "https://fitness-tracker-full-stack-applicat.vercel.app",
    image: "/images/project-fitnesstracker.png",
    highlight: "FastAPI + SQLAlchemy 2.0 · React TS · Groq AI",
  },
  {
    id: 3,
    name: "Task Management System",
    subtitle: "Enterprise Full-Stack Application",
    period: "2025",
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
]
