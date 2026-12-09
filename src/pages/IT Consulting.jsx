import ServicePageLayout from "../components/ServicePageLayout";
import officeImage2 from "../assets/images/Office/office image 2.jpg";

const CONSULTING_HERO_COPY = {
    eyebrow: "Artlysoft IT Advisory",
    headline: ["Align architecture,", "cloud strategy and", "delivery with"],
    accentWord: "clarity.",
    body: "Artlysoft Private Limited partners with CTOs, founders, and enterprise leaders to audit legacy systems, architect modernization roadmaps, and accelerate high-ROI transformation.",
    primaryCta: "Book Advisory Call",
    secondaryCta: "See our methodology",
};

const CONSULTING_HERO_METRICS = [
    { value: "3x", label: "Delivery acceleration", icon: "star" },
    { value: "-35%", label: "IT & cloud TCO", icon: "users" },
    { value: "100%", label: "Compliance clarity", icon: "shield" },
];

const CONSULTING_HERO_STAGES = [
    {
        title: "Discovery & System Audits",
        items: ["Architecture", "Code Review", "Cost Mapping"],
        apps: ["Miro", "Jira", "Confluence"],
        icon: "sources",
        side: "right",
    },
    {
        title: "Target Blueprints",
        items: ["Domain Design", "API Contracts", "Build vs Buy"],
        apps: ["Figma", "Terraform", "AWS"],
        icon: "context",
        side: "left",
    },
    {
        title: "Transformation Strategy",
        items: ["Cloud Roadmap", "Data & AI", "Zero-Trust IAM"],
        apps: ["Azure", "Snowflake", "Okta"],
        side: "right",
        main: true,
    },
    {
        title: "Governance & ERP",
        items: ["SOC 2 Controls", "CRM & ERP Sync", "Risk Audits"],
        apps: ["Guardrails", "Salesforce", "SAP"],
        icon: "automation",
        side: "left",
    },
    {
        title: "Execution & Outcomes",
        items: ["Engineering KPIs", "Squad Topology", "Lower TCO"],
        apps: ["Grafana", "Datadog", "GitHub"],
        icon: "outcomes",
        side: "right",
    },
];

const CONSULTING_CLOUD_BADGES = [
    { title: "AWS", icon: "AWS" },
    { title: "Microsoft Azure", icon: "Azure" },
    { title: "Google Cloud", icon: "GCloud" },
    { title: "Snowflake Data", icon: "Snowflake" },
];

const CONSULTING_ARCH_LAYERS = [
    {
        title: "Strategy & Docs",
        tools: [
            { name: "Miro Architecture", icon: "Miro" },
            { name: "Jira Delivery", icon: "Jira" },
            { name: "Confluence Specs", icon: "Confluence" },
        ],
    },
    {
        title: "Enterprise Core",
        tools: [
            { name: "SAP ERP", icon: "SAP" },
            { name: "Salesforce CRM", icon: "Salesforce" },
            { name: "PostgreSQL Data", icon: "PostgreSQL" },
        ],
    },
    {
        title: "Data & AI Roadmap",
        tools: [
            { name: "Snowflake Lake", icon: "Snowflake" },
            { name: "Enterprise AI", icon: "OpenAI" },
            { name: "Python Automation", icon: "Python" },
        ],
    },
    {
        title: "Risk & Identity",
        tools: [
            { name: "Okta Zero-Trust", icon: "Okta" },
            { name: "SOC 2 Guardrails", icon: "Guardrails" },
            { name: "Vault Governance", icon: "Vault" },
        ],
    },
    {
        title: "Platform KPIs",
        tools: [
            { name: "Terraform Blueprints", icon: "Terraform" },
            { name: "Kubernetes", icon: "Kubernetes" },
            { name: "Executive Telemetry", icon: "Grafana" },
        ],
    },
];

const CONSULTING_OUTCOMES = [
    {
        title: "Clear Build vs. Buy",
        subtitle: "Data-backed vendor & platform decisions",
        delay: "0s",
    },
    {
        title: "Lower Total TCO",
        subtitle: "Eliminate redundant licenses & legacy bloat",
        delay: "0.4s",
    },
    {
        title: "Audit-Ready Security",
        subtitle: "SOC 2, ISO 27001 & zero-trust alignment",
        delay: "0.8s",
    },
    {
        title: "Predictable Execution",
        subtitle: "Empowered teams shipping on clear roadmaps",
        delay: "1.2s",
    },
];

const CONSULTING_TECH_STACK = [
    {
        id: "aws",
        name: "AWS Well-Architected",
        role: "Cloud Strategy",
        desc: "Workload reviews across reliability, operational excellence, security, and multi-region cost optimization.",
    },
    {
        id: "azure",
        name: "Microsoft Azure",
        role: "Enterprise Hybrid",
        desc: "Seamless Microsoft Entra federation, hybrid cloud migration plans, and regulated enterprise readiness.",
    },
    {
        id: "snowflake",
        name: "Snowflake Data Cloud",
        role: "Data & Analytics Strategy",
        desc: "Unified data lakehouse roadmaps, clean governance boundaries, and BI warehouse consolidation.",
    },
    {
        id: "salesforce",
        name: "Salesforce Ecosystem",
        role: "CRM Architecture",
        desc: "Clean CRM data modeling, custom API bridges, and automated lead-to-cash workflow modernization.",
    },
    {
        id: "sap",
        name: "SAP & Core ERPs",
        role: "Enterprise Integration",
        desc: "Decoupled API layers bridging legacy ERP ledgers cleanly with modern web, mobile, and AI tools.",
    },
    {
        id: "okta",
        name: "Okta & Zero-Trust IAM",
        role: "Identity & Governance",
        desc: "Organization-wide SSO, SCIM provisioning, least-privilege RBAC policies, and audit trails.",
    },
    {
        id: "jira",
        name: "Jira & Confluence",
        role: "Delivery Governance",
        desc: "RFC architecture templates, sprint velocity rituals, and clear cross-squad dependency tracking.",
    },
    {
        id: "terraform",
        name: "Terraform & FinOps",
        role: "Cloud Economics",
        desc: "Standardized infrastructure blueprints paired with transparent unit-cost and license optimization.",
    },
];

const CONSULTING_SOLUTIONS = [
    {
        id: "strategy",
        title: "IT Strategy & Digital Transformation",
        desc: "Translate executive growth goals into phased, budget-aligned engineering roadmaps with clear milestones and measurable ROI.",
        tag: "Executive Advisory",
        points: ["Multi-quarter architecture roadmaps", "Build-vs-buy vendor evaluations", "Board-ready ROI & TCO models"],
    },
    {
        id: "modernization",
        title: "Legacy Modernization Blueprints",
        desc: "De-risk transitions away from brittle monoliths and aging databases through incremental strangler patterns and clean domain boundaries.",
        tag: "System Evolution",
        points: ["Monolith-to-modular decomposition", "Zero-downtime migration phases", "Technical debt prioritization"],
    },
    {
        id: "diligence",
        title: "Technical Due Diligence & Audits",
        desc: "Independent architecture, security, codebase, and scalability assessments for investors, acquisitions, and high-growth scale-ups.",
        tag: "Risk & M&A Review",
        points: ["Architecture & bottleneck audits", "Security & SLA risk scoring", "Engineering capacity assessment"],
    },
    {
        id: "integration",
        title: "Enterprise Integration Architecture",
        desc: "Connect ERP, CRM, billing, and data warehouses through event-driven APIs that eliminate manual spreadsheets and data silos.",
        tag: "CRM, ERP & APIs",
        points: ["ERP & CRM event-driven bridges", "Master data schema governance", "API gateway standardization"],
    },
    {
        id: "governance",
        title: "Security, SOC 2 & Cloud Governance",
        desc: "Establish practical compliance controls, zero-trust identity architecture, and vendor governance without slowing product teams down.",
        tag: "Compliance Readiness",
        points: ["SOC 2 Type II & ISO 27001 readiness", "Zero-trust SSO & RBAC design", "SaaS & cloud license consolidation"],
    },
    {
        id: "fractional-cto",
        title: "Fractional CTO & Engineering Leadership",
        desc: "Hands-on principal guidance on squad topology, hiring rubrics, vendor oversight, and DORA metrics to elevate internal velocity.",
        tag: "Team Acceleration",
        points: ["Squad structure & hiring scorecards", "Agile & DORA delivery coaching", "External vendor QA oversight"],
    },
];

const CONSULTING_BENCHMARKS = [
    {
        tag: "Engineering Velocity",
        label: "Delivery Acceleration",
        value: "3x",
        percent: 95,
        detail: "Removing architectural bottlenecks, unclear ownership, and manual handoffs triples feature throughput.",
        standard: "DORA & sprint cadence tracked",
    },
    {
        tag: "Cost Optimization",
        label: "IT & Cloud TCO Savings",
        value: "-35%",
        percent: 92,
        detail: "Consolidating overlapping SaaS tools, right-sizing infrastructure, and retiring legacy servers cuts waste.",
        standard: "Itemized TCO baseline report",
    },
    {
        tag: "Compliance & Risk",
        label: "Audit Readiness Score",
        value: "100%",
        percent: 100,
        detail: "Documented IAM, DR drills, and encryption controls align teams seamlessly with SOC 2 & ISO expectations.",
        standard: "SOC 2 & ISO control mapped",
    },
    {
        tag: "Execution Handover",
        label: "Blueprint Actionability",
        value: "100%",
        percent: 100,
        detail: "No shelfware slide decks — every recommendation ships with ADRs, sequence diagrams, and sprint backlogs.",
        standard: "ADR & Jira roadmap included",
    },
];

function ConsultingTechSvgLogo({ id }) {
    switch (id) {
        case "aws":
            return (
                <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
                    <text
                        x="24"
                        y="24"
                        textAnchor="middle"
                        fill="#232F3E"
                        fontWeight="800"
                        fontSize="16"
                        fontFamily="sans-serif"
                    >
                        aws
                    </text>
                    <path
                        d="M9 30.5 Q24 39 39 30.5"
                        stroke="#FF9900"
                        strokeWidth="3"
                        strokeLinecap="round"
                    />
                    <path
                        d="M35.5 28.2 L40 30.5 L36.6 34.4"
                        stroke="#FF9900"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            );
        case "azure":
            return (
                <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
                    <path
                        fill="#0078D4"
                        d="M26.4 6 13 33h8.4L28 19l7.6 17H10L6 42h36L26.4 6Z"
                    />
                </svg>
            );
        case "snowflake":
            return (
                <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
                    <path
                        d="M24 6v36M8.4 15l31.2 18M39.6 15 8.4 33M19 9.6l5 4.8 5-4.8M19 38.4l5-4.8 5 4.8M10 21.2l6-1.8-1.6-6M38 26.8l-6 1.8 1.6 6M38 21.2l-6-1.8 1.6-6M10 26.8l6 1.8-1.6 6"
                        stroke="#29B5E8"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            );
        case "salesforce":
            return (
                <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
                    <path
                        fill="#00A1E0"
                        d="M20.2 12.6a8.2 8.2 0 0 1 14 2.6 6.8 6.8 0 0 1 8.8 6.6 6.8 6.8 0 0 1-6 6.8 6.4 6.4 0 0 1-6 6.4 6.6 6.6 0 0 1-4-1.4 7.2 7.2 0 0 1-12-.8A7.4 7.4 0 0 1 6 25.6a7.4 7.4 0 0 1 7-7.4 8 8 0 0 1 7.2-5.6Z"
                    />
                </svg>
            );
        case "sap":
            return (
                <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
                    <path fill="#0070F2" d="M6 11h36L27.6 37H6V11Z" />
                    <text
                        x="19.6"
                        y="29.2"
                        textAnchor="middle"
                        fill="#FFFFFF"
                        fontWeight="800"
                        fontSize="13.2"
                        fontFamily="sans-serif"
                    >
                        SAP
                    </text>
                </svg>
            );
        case "okta":
            return (
                <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
                    <path
                        fill="#007DC1"
                        d="M24 6.4a17.6 17.6 0 1 0 17.6 17.6A17.6 17.6 0 0 0 24 6.4Zm0 26.2a8.6 8.6 0 1 1 8.6-8.6 8.6 8.6 0 0 1-8.6 8.6Z"
                    />
                </svg>
            );
        case "jira":
            return (
                <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
                    <path
                        fill="#2684FF"
                        d="M23.2 6.4 8.4 21.2a2.2 2.2 0 0 0 0 3.2l8.2 8.2L34.2 15l-7.8-8.6c-.8-.8-2.4-.8-3.2 0Z"
                    />
                    <path
                        fill="#0052CC"
                        d="m24.8 41.6 14.8-14.8a2.2 2.2 0 0 0 0-3.2l-8.2-8.2L13.8 33l7.8 8.6c.8.8 2.4.8 3.2 0Z"
                    />
                </svg>
            );
        default:
            return (
                <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
                    <path fill="#7B42BC" d="M7 8.4 17.4 14.4v12L7 20.4v-12Z" />
                    <path fill="#7B42BC" d="M19.2 15.4 29.6 21.4v12l-10.4-6v-12Z" />
                    <path fill="#5C4EE5" d="M31.4 21.4 41.8 15.4v12l-10.4 6v-12Z" />
                    <path fill="#7B42BC" d="M19.2 29.4 29.6 35.4v11l-10.4-6v-11Z" />
                </svg>
            );
    }
}

export default function ITConsulting() {
    return (
        <ServicePageLayout
            hero={{
                copy: CONSULTING_HERO_COPY,
                metrics: CONSULTING_HERO_METRICS,
                stages: CONSULTING_HERO_STAGES,
                titleId: "it-consulting-hero-title",
                secondaryHref: "#it-consulting-architecture",
                visualLabel: "How Artlysoft aligns enterprise IT strategy and architecture",
                inspectLabel: "Inspect Artlysoft IT consulting architecture layers",
            }}
            architecture={{
                sectionId: "it-consulting-architecture",
                headingId: "it-consulting-arch-pipeline-heading",
                eyebrow: "Connected IT Strategy",
                title: "Every Business Function Aligns Through Architecture",
                subtitle:
                    "From executive roadmaps, ERP/CRM integrations, and security governance to cloud platforms and agile delivery — see how Artlysoft connects technology decisions directly to business outcomes.",
                cloudBadges: CONSULTING_CLOUD_BADGES,
                leftPillLines: ["Where", "systems align"],
                boxHeader: "Every strategic pillar connects",
                layers: CONSULTING_ARCH_LAYERS,
                highlightText: "20+ enterprise platforms & frameworks",
                captionMiddle: "evaluated and unified cleanly across teams.",
                ctaLabel: "Schedule a briefing",
                outcomes: CONSULTING_OUTCOMES,
            }}
            techSection={{
                headingId: "consulting-tech-heading",
                eyebrow: "Enterprise Ecosystem",
                title: "Platforms & Toolchains We Architect Around",
                subtitle:
                    "Cloud providers, identity systems, data warehouses, and agile planning suites aligned cleanly with your business roadmap.",
                items: CONSULTING_TECH_STACK,
                renderLogo: (id) => <ConsultingTechSvgLogo id={id} />,
            }}
            solutionsSection={{
                headingId: "consulting-solutions-heading",
                eyebrow: "Advisory Services",
                titleLead: "Technology Strategy Tailored to",
                titleAccent: "Your Growth",
                lead: "Disconnected tools, rising cloud spend, and stalled rewrites drain momentum. As you scroll through our IT consulting engagements, see how Artlysoft turns technical complexity into actionable roadmaps your teams can execute immediately.",
                ctaLabel: "Book an Architecture Review",
                items: CONSULTING_SOLUTIONS,
            }}
            benchmarksSection={{
                headingId: "consulting-benchmarks-heading",
                eyebrow: "Advisory Standards",
                title: "Built for Clarity, ROI & Execution",
                subtitle:
                    "Every advisory engagement delivers architectural decision records, prioritized risk matrices, cost projections, and actionable sprint plans.",
                backgroundImage: officeImage2,
                metrics: CONSULTING_BENCHMARKS,
            }}
            ctaSection={{
                headingId: "consulting-cta-heading",
                title: "Integrate across your enterprise stack",
                subtitle:
                    "Connect ERP, CRM, cloud platforms, identity systems, and data warehouses into one cohesive IT architecture.",
                ctaLabel: "Get Started",
                ctaHref: "/contact/enquiry",
                outerTools: [
                    { id: "aws", name: "AWS" },
                    { id: "salesforce", name: "Salesforce" },
                    { id: "azure", name: "Microsoft Azure" },
                ],
                innerTools: [
                    { id: "snowflake", name: "Snowflake" },
                    { id: "sap", name: "SAP" },
                    { id: "okta", name: "Okta" },
                ],
            }}
        />
    );
}
