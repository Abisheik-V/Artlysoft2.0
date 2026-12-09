import ServicePageLayout from "../components/ServicePageLayout";
import officeImage2 from "../assets/images/Office/office image 2.jpg";

const TECH_STACK = [
    {
        id: "react",
        name: "React",
        role: "Component UI Engine",
        desc: "Concurrent rendering and modular UI architecture for snappy, stateful web products.",
    },
    {
        id: "nextjs",
        name: "Next.js",
        role: "SSR & Hybrid Routing",
        desc: "Server-rendered pages, edge middleware, and SEO-ready web application delivery.",
    },
    {
        id: "typescript",
        name: "TypeScript",
        role: "End-to-End Type Safety",
        desc: "Strict contracts between UI components, API schemas, and database queries.",
    },
    {
        id: "vite",
        name: "Vite",
        role: "Fast Bundling & HMR",
        desc: "Sub-second local iteration and finely chunked, tree-shaken production builds.",
    },
    {
        id: "nodejs",
        name: "Node.js",
        role: "Scalable API Runtime",
        desc: "Event-driven microservices, real-time WebSockets, and async worker queues.",
    },
    {
        id: "postgres",
        name: "PostgreSQL",
        role: "Relational Data Store",
        desc: "ACID-compliant transactional storage tuned for multi-tenant SaaS workloads.",
    },
    {
        id: "graphql",
        name: "GraphQL & REST",
        role: "API Orchestration",
        desc: "Predictable data fetching, schema validation, and third-party webhook pipelines.",
    },
    {
        id: "cloud",
        name: "Docker & Cloud",
        role: "Container & Edge Infra",
        desc: "Reproducible builds, auto-scaling clusters, and global CDN distribution.",
    },
];

const WEB_SOLUTIONS = [
    {
        id: "saas",
        title: "Multi-Tenant SaaS Platforms",
        desc: "Subscription billing, tenant isolation, role permissions, and usage analytics built from the ground up for rapid B2B growth.",
        tag: "SaaS Engineering",
        points: ["Stripe & usage billing", "Role-based access control", "Real-time tenant analytics"],
    },
    {
        id: "portals",
        title: "Enterprise Web Portals",
        desc: "Unified internal dashboards, CRM workspaces, and partner portals connecting legacy databases cleanly with modern cloud services.",
        tag: "Operations & BI",
        points: ["SSO & audit logging", "Interactive reporting tables", "Legacy API bridges"],
    },
    {
        id: "commerce",
        title: "Custom Storefronts & Booking",
        desc: "High-converting catalog flows, real-time inventory synchronization, and PCI-compliant payment checkouts built for scale.",
        tag: "Digital Commerce",
        points: ["Sub-second page transitions", "Inventory & webhook sync", "Multi-currency checkouts"],
    },
    {
        id: "cms",
        title: "Headless CMS & Brand Sites",
        desc: "Structured editorial workflows paired with edge-rendered frontends, custom SVG choreography, and SEO metadata automation.",
        tag: "Content & Growth",
        points: ["Visual preview workflows", "Core Web Vitals tuning", "Structured schema markup"],
    },
    {
        id: "pwa",
        title: "Progressive Web Apps",
        desc: "Offline-resilient, installable web experiences engineered to stay instant and dependable across varying mobile networks.",
        tag: "Cross-Device",
        points: ["Service worker caching", "Background sync queues", "App-like responsive shell"],
    },
    {
        id: "modernization",
        title: "Web Modernization & Audits",
        desc: "Incremental migration of slow monolithic codebases into clean modular React architectures scoring 95+ on Core Web Vitals.",
        tag: "Performance",
        points: ["Zero-downtime strangler rollout", "Bundle splitting & tree shaking", "Playwright regression coverage"],
    },
];

const QUALITY_BENCHMARKS = [
    {
        tag: "Core Web Vitals",
        label: "Production Performance",
        value: "99+",
        percent: 99,
        detail: "Edge-cached delivery, code-split chunks, and lean assets keep initial render under a second.",
        standard: "Verified via Lighthouse CI",
    },
    {
        tag: "Runtime Motion",
        label: "Fluid Rendering",
        value: "120fps",
        percent: 96,
        detail: "Hardware-composited transitions and zero-layout-thrash scrolling sustain crisp UI responsiveness.",
        standard: "8.3ms frame budget enforced",
    },
    {
        tag: "Cloud SLA",
        label: "Resilient Availability",
        value: "99.9%",
        percent: 99,
        detail: "Multi-region edge routing, automated health checks, and zero-downtime release rollbacks.",
        standard: "Continuous synthetic monitoring",
    },
    {
        tag: "Inclusive UX",
        label: "Accessible Engineering",
        value: "WCAG AA",
        percent: 100,
        detail: "Semantic landmarks, clear focus order, and contrast-verified tokens across every device.",
        standard: "Automated & screen-reader audited",
    },
];

function TechSvgLogo({ id }) {
    switch (id) {
        case "react":
            return (
                <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
                    <circle cx="24" cy="24" r="3.9" fill="#087EA4" />
                    <ellipse
                        cx="24"
                        cy="24"
                        rx="19"
                        ry="7.3"
                        stroke="#087EA4"
                        strokeWidth="2.1"
                    />
                    <ellipse
                        cx="24"
                        cy="24"
                        rx="19"
                        ry="7.3"
                        transform="rotate(60 24 24)"
                        stroke="#087EA4"
                        strokeWidth="2.1"
                    />
                    <ellipse
                        cx="24"
                        cy="24"
                        rx="19"
                        ry="7.3"
                        transform="rotate(120 24 24)"
                        stroke="#087EA4"
                        strokeWidth="2.1"
                    />
                </svg>
            );
        case "nextjs":
            return (
                <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
                    <defs>
                        <linearGradient
                            id="artly-tech-next-slash"
                            x1="27"
                            y1="28"
                            x2="36.5"
                            y2="40"
                            gradientUnits="userSpaceOnUse"
                        >
                            <stop offset="0%" stopColor="#FFFFFF" />
                            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                        </linearGradient>
                        <linearGradient
                            id="artly-tech-next-bar"
                            x1="31.5"
                            y1="15"
                            x2="31.5"
                            y2="30"
                            gradientUnits="userSpaceOnUse"
                        >
                            <stop offset="0%" stopColor="#FFFFFF" />
                            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                        </linearGradient>
                    </defs>
                    <circle cx="24" cy="24" r="20" fill="#000000" />
                    <path
                        d="M17.2 33.2V15.4h2.5l18.5 23.8a19.8 19.8 0 0 1-2.5 1.9L19.7 20.1v13.1h-2.5Z"
                        fill="url(#artly-tech-next-slash)"
                    />
                    <rect
                        x="30.2"
                        y="15.4"
                        width="2.6"
                        height="14.5"
                        fill="url(#artly-tech-next-bar)"
                    />
                </svg>
            );
        case "typescript":
            return (
                <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
                    <rect x="4" y="4" width="40" height="40" rx="5.5" fill="#3178C6" />
                    <path
                        d="M18.2 25.4h5.6v3.2h-4.1v11.4h-3.6V28.6h-4.1v-3.2h6.2Z"
                        fill="#FFFFFF"
                    />
                    <path
                        d="M25.6 39.2v-3.4c1 .7 2.4 1.3 3.9 1.3 1.7 0 2.5-.6 2.5-1.4 0-.9-.8-1.3-2.9-2-2.8-.9-4.1-2-4.1-4.3 0-2.7 2.2-4.4 5.5-4.4 1.7 0 3.1.3 4.1.8v3.3c-1-.6-2.2-1-3.5-1-1.5 0-2.3.5-2.3 1.3 0 .8.7 1.2 2.7 1.8 2.9 1 4.3 2.1 4.3 4.4 0 2.8-2.2 4.6-5.8 4.6-1.9 0-3.5-.4-4.4-1Z"
                        fill="#FFFFFF"
                    />
                </svg>
            );
        case "vite":
            return (
                <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
                    <defs>
                        <linearGradient
                            id="artly-tech-vite-bg"
                            x1="8"
                            y1="8"
                            x2="36"
                            y2="38"
                            gradientUnits="userSpaceOnUse"
                        >
                            <stop offset="0%" stopColor="#41D1FF" />
                            <stop offset="100%" stopColor="#BD34FE" />
                        </linearGradient>
                        <linearGradient
                            id="artly-tech-vite-bolt"
                            x1="21"
                            y1="6"
                            x2="26"
                            y2="37"
                            gradientUnits="userSpaceOnUse"
                        >
                            <stop offset="0%" stopColor="#FFEA83" />
                            <stop offset="8.3%" stopColor="#FFDD35" />
                            <stop offset="100%" stopColor="#FFA800" />
                        </linearGradient>
                    </defs>
                    <path
                        d="M42.8 11.4 25.1 43c-.4.7-1.4.7-1.8 0L5.2 11.4c-.4-.8.2-1.7 1.1-1.6l17.8 3.2h.4l17.2-3.2c.9-.1 1.5.8 1.1 1.6Z"
                        fill="url(#artly-tech-vite-bg)"
                    />
                    <path
                        d="M32.4 5.6 19.3 8.2c-.2.1-.4.3-.4.5l-.8 13.8c0 .3.3.6.6.5l3.7-.8c.3-.1.6.2.6.6l-1.1 5.4c-.1.4.3.7.6.5l2.3-.7c.4-.1.7.2.6.6l-1.7 8.4c-.1.6.6.9 1 .4l.2-.4 10.7-21.3c.2-.4-.1-.8-.5-.7l-3.8.7c-.3.1-.6-.3-.5-.6l2.5-8.7c.1-.4-.3-.8-.7-.7Z"
                        fill="url(#artly-tech-vite-bolt)"
                    />
                </svg>
            );
        case "nodejs":
            return (
                <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
                    <path
                        d="M24 4.2c-.5 0-1 .1-1.5.4L8.1 12.9c-.9.5-1.5 1.5-1.5 2.6v16.6c0 1.1.6 2.1 1.5 2.6l14.4 8.3c.9.5 2.1.5 3 0l14.4-8.3c.9-.5 1.5-1.5 1.5-2.6V15.5c0-1.1-.6-2.1-1.5-2.6L25.5 4.6c-.5-.3-1-.4-1.5-.4Z"
                        fill="#5FA04E"
                    />
                    <path
                        d="M24 11.2c-6.8 0-10.3 3.7-10.3 7.1 0 3.7 2.8 5.2 7.2 6.1l2.8.6c2.6.5 3.6 1.1 3.6 2.3 0 1.3-1.3 2.2-3.7 2.2-3.4 0-4.9-1.1-5.2-2.8-.1-.4-.4-.7-.9-.7h-2.9c-.5 0-.9.4-.9.9.2 3.4 3.2 6.5 9.9 6.5 5.4 0 8.8-2.4 8.8-6.4 0-3.7-2.4-5.4-7.2-6.3l-2.9-.6c-2.6-.5-3.6-1-3.6-2.1 0-1.1 1-2.1 3.2-2.1 2.9 0 4.3 1 4.6 2.5.1.4.4.7.9.7h2.9c.5 0 .9-.4.9-.9-.3-3.2-3.4-6-7.9-6Z"
                        fill="#FFFFFF"
                    />
                </svg>
            );
        case "postgres":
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
        case "graphql":
            return (
                <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
                    <polygon
                        points="24,8.2 37.7,16.1 37.7,31.9 24,39.8 10.3,31.9 10.3,16.1"
                        stroke="#E10098"
                        strokeWidth="2.4"
                        strokeLinejoin="round"
                    />
                    <polygon
                        points="24,8.6 37.3,31.7 10.7,31.7"
                        stroke="#E10098"
                        strokeWidth="2.4"
                        strokeLinejoin="round"
                    />
                    <circle cx="24" cy="8.2" r="3.2" fill="#E10098" />
                    <circle cx="37.7" cy="16.1" r="3.2" fill="#E10098" />
                    <circle cx="37.7" cy="31.9" r="3.2" fill="#E10098" />
                    <circle cx="24" cy="39.8" r="3.2" fill="#E10098" />
                    <circle cx="10.3" cy="31.9" r="3.2" fill="#E10098" />
                    <circle cx="10.3" cy="16.1" r="3.2" fill="#E10098" />
                </svg>
            );
        default:
            return (
                <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
                    <path
                        d="M25.6 10.5h4.8v4.5h-4.8v-4.5Zm-6 0h4.8v4.5h-4.8v-4.5Zm-6 5.6h4.8v4.5h-4.8v-4.5Zm6 0h4.8v4.5h-4.8v-4.5Zm6 0h4.8v4.5h-4.8v-4.5Zm-12 5.6h4.8v4.5h-4.8v-4.5Zm6 0h4.8v4.5h-4.8v-4.5Zm6 0h4.8v4.5h-4.8v-4.5Zm6 0h4.8v4.5h-4.8v-4.5Zm7.6 5.2c-.9-.7-3-.9-4-.5-.2-1.4-1-2.5-2.1-3.4l-.8-.6-.6.8c-.8 1.2-1 2.9-.6 4.2-.6.4-1.6.6-2.7.6H5.4c-.7 4.2.4 9.5 3.9 12.7 2.7 2.5 6.5 3.7 11.2 3.7 9.7 0 16.9-4.4 20.1-12.6 1.3 0 4.2 0 5.7-2.9 0 0 .2-.6.4-1l-.8-.9Z"
                        fill="#1D63ED"
                    />
                </svg>
            );
    }
}

export default function Web() {
    return (
        <ServicePageLayout
            hero={{}}
            architecture={{}}
            techSection={{
                headingId: "web-tech-heading",
                eyebrow: "Modern Engineering Stack",
                title: "Proven Technologies Behind Every Build",
                subtitle:
                    "Clean frontend frameworks, typed APIs, and resilient cloud infrastructure working together seamlessly.",
                items: TECH_STACK,
                renderLogo: (id) => <TechSvgLogo id={id} />,
            }}
            solutionsSection={{
                headingId: "web-solutions-heading",
                eyebrow: "What We Build",
                titleLead: "Web Products Tailored to",
                titleAccent: "Your Business",
                lead: "Every organization has unique operational workflows and growth goals. As you scroll through our core web capabilities, see how Artlysoft engineers tailored digital products that combine durable backend architecture with effortless frontend clarity.",
                ctaLabel: "Discuss Your Product",
                items: WEB_SOLUTIONS,
            }}
            benchmarksSection={{
                headingId: "web-benchmarks-heading",
                eyebrow: "Quality Standards",
                title: "Built for Speed, Reliability & Clarity",
                subtitle:
                    "Every release is benchmarked against measurable Core Web Vitals, uptime SLAs, and accessibility baselines before shipping to production.",
                backgroundImage: officeImage2,
                metrics: QUALITY_BENCHMARKS,
            }}
            ctaSection={{
                headingId: "web-cta-heading",
                title: "Integrate with your favorite web tools",
                subtitle:
                    "Connect modern frontend frameworks, typed APIs, databases, and cloud infrastructure into one cohesive web product.",
                ctaLabel: "Get Started",
                ctaHref: "/contact/enquiry",
                outerTools: [
                    { id: "react", name: "React" },
                    { id: "nextjs", name: "Next.js" },
                    { id: "typescript", name: "TypeScript" },
                ],
                innerTools: [
                    { id: "nodejs", name: "Node.js" },
                    { id: "vite", name: "Vite" },
                    { id: "postgres", name: "PostgreSQL" },
                ],
            }}
        />
    );
}
