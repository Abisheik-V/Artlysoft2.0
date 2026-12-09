import ServicePageLayout from "../components/ServicePageLayout";
import officeImage2 from "../assets/images/Office/office image 2.jpg";

const AI_HERO_COPY = {
    eyebrow: "Artlysoft AI Engineering",
    headline: ["Design, train", "and ship production", "AI systems with"],
    accentWord: "trust.",
    body: "Artlysoft Private Limited builds grounded RAG pipelines, autonomous agent workflows, and custom fine-tuned models engineered for deterministic enterprise scale.",
    primaryCta: "Start Your AI Build",
    secondaryCta: "See how we build",
};

const AI_HERO_METRICS = [
    { value: "98.4%", label: "Grounded accuracy", icon: "shield" },
    { value: "< 380ms", label: "Streaming TTFT", icon: "star" },
    { value: "100%", label: "Audit traceability", icon: "users" },
];

const AI_HERO_STAGES = [
    {
        title: "Enterprise Data & Docs",
        items: ["Chunking", "OCR & PDF", "Embeddings"],
        apps: ["Python", "PostgreSQL", "VectorDB"],
        icon: "sources",
        side: "right",
    },
    {
        title: "Foundation Models",
        items: ["Multi-Model", "Fine-Tuning", "Structured JSON"],
        apps: ["OpenAI", "Anthropic", "Gemini"],
        icon: "context",
        side: "left",
    },
    {
        title: "Artlysoft AI Engine",
        items: ["Hybrid RAG", "Tool Agents", "Guardrails"],
        apps: ["LangChain", "PyTorch", "HuggingFace"],
        side: "right",
        main: true,
    },
    {
        title: "Inference & Runtime",
        items: ["Streaming APIs", "Semantic Cache", "RBAC Isolation"],
        apps: ["Redis", "Docker", "AWS"],
        icon: "automation",
        side: "left",
    },
    {
        title: "Evaluated Outcomes",
        items: ["Evals & Drift", "PII Redaction", "ROI Telemetry"],
        apps: ["Guardrails", "Bedrock", "GitHub"],
        icon: "outcomes",
        side: "right",
    },
];

const AI_CLOUD_BADGES = [
    { title: "AWS Bedrock", icon: "Bedrock" },
    { title: "Google Vertex AI", icon: "GCloud" },
    { title: "Azure OpenAI", icon: "Azure" },
    { title: "AWS Cloud", icon: "AWS" },
];

const AI_ARCH_LAYERS = [
    {
        title: "Data & Vectors",
        tools: [
            { name: "pgvector", icon: "PostgreSQL" },
            { name: "Vector Embeddings", icon: "VectorDB" },
            { name: "Supabase", icon: "Supabase" },
            { name: "Semantic Cache", icon: "Redis" },
        ],
    },
    {
        title: "Foundation LLMs",
        tools: [
            { name: "OpenAI GPT", icon: "OpenAI" },
            { name: "Anthropic Claude", icon: "Anthropic" },
            { name: "Google Gemini", icon: "Gemini" },
            { name: "Hugging Face", icon: "HuggingFace" },
        ],
    },
    {
        title: "ML & Agents",
        tools: [
            { name: "Python", icon: "Python" },
            { name: "PyTorch", icon: "PyTorch" },
            { name: "LangChain & Graph", icon: "LangChain" },
        ],
    },
    {
        title: "Safety & Evals",
        tools: [
            { name: "Guardrails", icon: "Guardrails" },
            { name: "MLflow Evals", icon: "MLflow" },
            { name: "Trace Monitoring", icon: "Sentry" },
        ],
    },
    {
        title: "LLMOps Infra",
        tools: [
            { name: "Docker", icon: "Docker" },
            { name: "GitHub Actions", icon: "GitHub" },
            { name: "Bedrock Private", icon: "Bedrock" },
        ],
    },
];

const AI_OUTCOMES = [
    {
        title: "Citation-Grounded RAG",
        subtitle: "Answers verified against internal documents",
        delay: "0s",
    },
    {
        title: "Guardrail Protected",
        subtitle: "PII masking, policy checks & safe schemas",
        delay: "0.4s",
    },
    {
        title: "Sub-Second Streaming",
        subtitle: "Low-latency inference with semantic caching",
        delay: "0.8s",
    },
    {
        title: "Measurable Ops ROI",
        subtitle: "Faster decisions & automated workflows",
        delay: "1.2s",
    },
];

const AI_TECH_STACK = [
    {
        id: "openai",
        name: "OpenAI GPT",
        role: "Frontier Reasoning",
        desc: "Structured tool calling, multimodal synthesis, and deterministic JSON outputs for complex business workflows.",
    },
    {
        id: "anthropic",
        name: "Anthropic Claude",
        role: "Long-Context Agents",
        desc: "Deep document analysis, nuanced multi-file reasoning, and reliable enterprise agent orchestration.",
    },
    {
        id: "gemini",
        name: "Google Gemini",
        role: "Multimodal Intelligence",
        desc: "Native understanding across documents, images, audio, and long-context knowledge repositories.",
    },
    {
        id: "pytorch",
        name: "PyTorch",
        role: "Custom Deep Learning",
        desc: "Task-specific neural architectures, vision pipelines, and domain model training tailored to proprietary data.",
    },
    {
        id: "huggingface",
        name: "Hugging Face",
        role: "Open-Weights & LoRA",
        desc: "Private fine-tuned models, quantized weights, and VPC-hosted embeddings with zero external data leakage.",
    },
    {
        id: "langchain",
        name: "LangGraph & Agents",
        role: "Stateful Orchestration",
        desc: "Cyclic multi-agent state graphs with retries, human approval gates, and persistent workflow memory.",
    },
    {
        id: "python",
        name: "Python & FastAPI",
        role: "Inference Services",
        desc: "Async streaming APIs, document ingestion workers, and low-latency ML model serving pipelines.",
    },
    {
        id: "pgvector",
        name: "pgvector & Hybrid RAG",
        role: "Semantic Retrieval",
        desc: "Transactional vector indexing combined with BM25 keyword search and tenant-level access control.",
    },
];

const AI_SOLUTIONS = [
    {
        id: "rag",
        title: "Enterprise RAG & Knowledge Copilots",
        desc: "Search across millions of SOPs, PDFs, tickets, and internal wikis with inline page citations and strict role-based document permissions.",
        tag: "Retrieval & Search",
        points: ["Hybrid vector + BM25 reranking", "Inline source citations", "Tenant & ACL permission filtering"],
    },
    {
        id: "agents",
        title: "Autonomous Agent Workflows",
        desc: "Multi-step AI agents that plan tasks, query live APIs, update CRM records, and escalate edge cases cleanly to human reviewers.",
        tag: "Agentic AI",
        points: ["Stateful LangGraph workflows", "Human-in-the-loop approvals", "Verified JSON tool execution"],
    },
    {
        id: "documents",
        title: "Document Intelligence & OCR",
        desc: "Extract line items, clauses, compliance fields, and scanned tables from invoices, contracts, and forms directly into ERP systems.",
        tag: "Unstructured Data",
        points: ["Layout-aware table parsing", "Confidence & exception routing", "Direct ERP & webhook sync"],
    },
    {
        id: "finetuning",
        title: "Custom ML & Model Fine-Tuning",
        desc: "Curated domain datasets, LoRA / SFT adaptation, and distilled open-weights models cutting inference latency and per-token spend.",
        tag: "Specialized Models",
        points: ["Private VPC model hosting", "Domain LoRA fine-tuning", "Classification & demand forecasting"],
    },
    {
        id: "voice",
        title: "AI Voice & Support Assistants",
        desc: "Real-time conversational voice and chat systems wired into order history, scheduling APIs, and instant warm human handoff.",
        tag: "Conversational AI",
        points: ["Sub-400ms streaming responses", "Real-time CRM context lookup", "Seamless agent escalation"],
    },
    {
        id: "llmops",
        title: "LLMOps, Evals & Guardrail Audits",
        desc: "Continuous evaluation pipelines testing every prompt and model upgrade against hallucinations, PII leaks, and latency regressions.",
        tag: "AI Governance",
        points: ["Golden-dataset CI/CD evals", "Prompt injection & PII shields", "Multi-provider fallback routing"],
    },
];

const AI_BENCHMARKS = [
    {
        tag: "Retrieval & Evals",
        label: "Grounded Faithfulness",
        value: "98.4%",
        percent: 98,
        detail: "Hybrid retrieval with cross-encoder reranking anchors responses to verified enterprise sources.",
        standard: "Golden-dataset evals in CI/CD",
    },
    {
        tag: "Streaming Runtime",
        label: "First-Token Latency",
        value: "< 380ms",
        percent: 96,
        detail: "Semantic caching, async FastAPI workers, and regional endpoints keep interactions responsive.",
        standard: "P95 latency budgets monitored",
    },
    {
        tag: "AI Security",
        label: "Guardrail Coverage",
        value: "100%",
        percent: 100,
        detail: "Automated PII redaction, prompt-injection filters, and schema validators protect every payload.",
        standard: "Zero-retention VPC options",
    },
    {
        tag: "Compliance & Logs",
        label: "Audit Traceability",
        value: "100%",
        percent: 100,
        detail: "Full trace logging links every prompt, retrieved chunk, tool invocation, and cost back to user roles.",
        standard: "OpenTelemetry trace capture",
    },
];

function AiTechSvgLogo({ id }) {
    switch (id) {
        case "openai":
            return (
                <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
                    <path
                        stroke="#10A37F"
                        strokeWidth="2.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M24 8.4a8 8 0 0 1 7.4 5l-11.2 6.4V9.4A8 8 0 0 1 24 8.4Zm13.6 7.8a8 8 0 0 1 .2 8.8l-11.2-6.4 9-5.2a8 8 0 0 1 2 2.8Zm0 15.6a8 8 0 0 1-7.6 4.2V23.2l9 5.2a8 8 0 0 1-1.4 3.4ZM24 39.6a8 8 0 0 1-7.4-5l11.2-6.4v10.4a8 8 0 0 1-3.8 1Zm-13.6-7.8a8 8 0 0 1-.2-8.8l11.2 6.4-9 5.2a8 8 0 0 1-2-2.8Zm0-15.6A8 8 0 0 1 18 12v12.8l-9-5.2a8 8 0 0 1 1.4-3.4Z"
                    />
                </svg>
            );
        case "anthropic":
            return (
                <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
                    <rect x="4" y="4" width="40" height="40" rx="10" fill="#18181B" />
                    <path
                        fill="#D97757"
                        d="M28.4 13h4.4L40 35h-4.2l-1.6-5.2h-6.8l1.4-3.6h4.4l-2.6-8.4-2.4 8.4h-4L28.4 13ZM17 13h4.4L28.6 35h-4.2l-1.6-5.2h-7.2L14 35H9.8L17 13Zm.4 13.2h4.2l-2-7-2.2 7Z"
                    />
                </svg>
            );
        case "gemini":
            return (
                <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
                    <defs>
                        <linearGradient
                            id="artly-aitech-gemini"
                            x1="8"
                            y1="8"
                            x2="40"
                            y2="40"
                            gradientUnits="userSpaceOnUse"
                        >
                            <stop offset="0%" stopColor="#1BA1E3" />
                            <stop offset="50%" stopColor="#5489D6" />
                            <stop offset="100%" stopColor="#9B72CB" />
                        </linearGradient>
                    </defs>
                    <path
                        fill="url(#artly-aitech-gemini)"
                        d="M24 5c1.2 10.4 8.6 17.8 19 19-10.4 1.2-17.8 8.6-19 19-1.2-10.4-8.6-17.8-19-19 10.4-1.2 17.8-8.6 19-19Z"
                    />
                </svg>
            );
        case "pytorch":
            return (
                <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
                    <path
                        fill="#EE4C2C"
                        d="M33.8 14.2 30.4 17.6a9.4 9.4 0 1 1-13.2 0L24 10.8V4L13.8 14.2a14.2 14.2 0 1 0 20 0Z"
                    />
                    <circle cx="30.4" cy="11.2" r="2.5" fill="#EE4C2C" />
                </svg>
            );
        case "huggingface":
            return (
                <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
                    <circle cx="24" cy="24" r="18.5" fill="#FFD21E" />
                    <circle cx="17.8" cy="20.5" r="2.3" fill="#18181B" />
                    <circle cx="30.2" cy="20.5" r="2.3" fill="#18181B" />
                    <circle cx="14.5" cy="25.5" r="2.4" fill="#F97316" opacity="0.45" />
                    <circle cx="33.5" cy="25.5" r="2.4" fill="#F97316" opacity="0.45" />
                    <path
                        d="M16.8 27.5c2 3.2 4.4 4.7 7.2 4.7s5.2-1.5 7.2-4.7"
                        stroke="#18181B"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                    />
                </svg>
            );
        case "langchain":
            return (
                <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
                    <rect x="4" y="4" width="40" height="40" rx="10" fill="#1C3C3C" />
                    <path
                        d="M14.5 24a5.2 5.2 0 0 1 5.2-5.2h4.6M33.5 24a5.2 5.2 0 0 1-5.2 5.2h-4.6M18.5 24h11"
                        stroke="#34D399"
                        strokeWidth="3.4"
                        strokeLinecap="round"
                    />
                    <circle cx="14.5" cy="24" r="2.5" fill="#A7F3D0" />
                    <circle cx="33.5" cy="24" r="2.5" fill="#A7F3D0" />
                </svg>
            );
        case "python":
            return (
                <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
                    <path
                        fill="#3776AB"
                        d="M23.8 6c-6.2 0-5.8 2.8-5.8 2.8v3.2h6.2v1.2H15.2S10 12.6 10 19.6c0 7 4.4 6.8 4.4 6.8H17V23s-.2-4.4 4.4-4.4h7.4s4.2 0 4.2-4V9.4S33.6 6 23.8 6Zm-3 2.6a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6Z"
                    />
                    <path
                        fill="#FFD43B"
                        d="M24.2 42c6.2 0 5.8-2.8 5.8-2.8V36h-6.2v-1.2h9s5.2.6 5.2-6.4c0-7-4.4-6.8-4.4-6.8H31V25s.2 4.4-4.4 4.4h-7.4s-4.2 0-4.2 4v5.2S14.4 42 24.2 42Zm3-2.6a1.3 1.3 0 1 1 0-2.6 1.3 1.3 0 0 1 0 2.6Z"
                    />
                </svg>
            );
        default:
            return (
                <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
                    <path
                        d="M34.2 10.6c-2.2-1.8-5.2-2.6-8.3-1.8-.6.2-1.3.4-1.9.4s-1.3-.2-1.9-.4c-3.1-.8-6.1 0-8.3 1.8-3.4 2.8-4.7 7.7-3.4 13.5 1 4.5 3 8.8 5.6 10.4 1.3.8 2.8.8 4 .2.5-.2.9-.7 1.1-1.3l.6 4.7c.2 1.8 1.4 3.4 3.2 3.9 2.4.7 4.7-.9 5-3.3.3-2.5-.1-5.3-.5-7.4 1.4 1 3.2 1.2 4.7.4 2.8-1.5 4.9-6.1 5.6-10.8.8-4.9-.9-8.8-5.5-10.3Z"
                        fill="#336791"
                    />
                    <path
                        d="M15.8 14.3c-1.8 1.5-2.6 4.4-2 7.9.5 2.7 1.7 5.4 3.2 6.6M32.2 14.3c1.8 1.5 2.6 4.4 2 7.9-.5 2.6-1.5 4.9-2.8 6.2"
                        stroke="#FFFFFF"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                    />
                    <path
                        d="M21.2 21.8c.2 4.1 1 8.8 1.2 12.4.1 1.6.9 2.6 2 2.6 1 0 1.4-.9 1.4-2.1 0-2.8-.1-6.9-.1-10.1"
                        stroke="#FFFFFF"
                        strokeWidth="2"
                        strokeLinecap="round"
                    />
                    <circle cx="19.5" cy="18.2" r="1.4" fill="#FFFFFF" />
                    <circle cx="28.5" cy="18.2" r="1.4" fill="#FFFFFF" />
                    <path
                        d="M20.3 25.5c-.8 1.9-1.9 3.3-3.1 4M27.7 25.5c.8 1.9 1.9 3.3 3.1 4"
                        stroke="#FFFFFF"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                    />
                </svg>
            );
    }
}

export default function Ai() {
    return (
        <ServicePageLayout
            hero={{
                copy: AI_HERO_COPY,
                metrics: AI_HERO_METRICS,
                stages: AI_HERO_STAGES,
                titleId: "ai-hero-title",
                secondaryHref: "#ai-architecture",
                visualLabel: "How Artlysoft engineers production AI systems",
                inspectLabel: "Inspect Artlysoft AI architecture layers",
            }}
            architecture={{
                sectionId: "ai-architecture",
                headingId: "ai-arch-pipeline-heading",
                eyebrow: "Connected AI Ecosystem",
                title: "Every Intelligence Layer Connects Into One System",
                subtitle:
                    "From private enterprise documents and vector stores to foundation models, agent orchestration, and guardrail evals — see how Artlysoft wires AI stacks into auditable business outcomes.",
                cloudBadges: AI_CLOUD_BADGES,
                leftPillLines: ["Where", "models run"],
                boxHeader: "Every AI layer connects",
                layers: AI_ARCH_LAYERS,
                highlightText: "20+ AI & MLOps technologies",
                captionMiddle: "unified cleanly into your workflows.",
                ctaLabel: "Build with AI",
                outcomes: AI_OUTCOMES,
            }}
            techSection={{
                headingId: "ai-tech-heading",
                eyebrow: "Modern AI Stack",
                title: "Proven Technologies Behind Every Model",
                subtitle:
                    "Frontier LLMs, open-weights fine-tuning, vector retrieval, and evaluation suites working together safely.",
                items: AI_TECH_STACK,
                renderLogo: (id) => <AiTechSvgLogo id={id} />,
            }}
            solutionsSection={{
                headingId: "ai-solutions-heading",
                eyebrow: "What We Build",
                titleLead: "AI Systems Tailored to",
                titleAccent: "Your Operations",
                lead: "Off-the-shelf prompts break without enterprise permissions and grounded context. As you scroll through our core AI capabilities, see how Artlysoft engineers verifiable intelligence built cleanly around your proprietary data.",
                ctaLabel: "Discuss Your AI Roadmap",
                items: AI_SOLUTIONS,
            }}
            benchmarksSection={{
                headingId: "ai-benchmarks-heading",
                eyebrow: "Quality Standards",
                title: "Built for Accuracy, Safety & Scale",
                subtitle:
                    "Every AI system is evaluated against golden test datasets, streaming latency budgets, PII guardrails, and trace telemetry before production launch.",
                backgroundImage: officeImage2,
                metrics: AI_BENCHMARKS,
            }}
            ctaSection={{
                headingId: "ai-cta-heading",
                title: "Integrate with frontier AI models",
                subtitle:
                    "Connect enterprise knowledge bases, vector pipelines, foundation LLMs, and safety guardrails into one workflow.",
                ctaLabel: "Get Started",
                ctaHref: "/contact/enquiry",
                outerTools: [
                    { id: "openai", name: "OpenAI" },
                    { id: "anthropic", name: "Anthropic" },
                    { id: "gemini", name: "Gemini" },
                ],
                innerTools: [
                    { id: "pytorch", name: "PyTorch" },
                    { id: "langchain", name: "LangChain" },
                    { id: "huggingface", name: "Hugging Face" },
                ],
            }}
        />
    );
}
