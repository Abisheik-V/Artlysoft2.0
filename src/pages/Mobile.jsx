import ServicePageLayout from "../components/ServicePageLayout";
import officeImage2 from "../assets/images/Office/office image 2.jpg";

const MOBILE_HERO_COPY = {
    eyebrow: "Artlysoft Mobile Engineering",
    headline: ["Build, launch", "and scale mobile", "apps with native"],
    accentWord: "fluidity.",
    body: "Artlysoft Private Limited crafts flagship iOS, Android, and cross-platform mobile apps engineered for offline resilience, 120Hz touch gestures, and app store scale.",
    primaryCta: "Start Your App",
    secondaryCta: "See how we build",
};

const MOBILE_HERO_METRICS = [
    { value: "120Hz", label: "Gesture fluidity", icon: "star" },
    { value: "99.9%", label: "Crash-free sessions", icon: "shield" },
    { value: "4.9★", label: "Store rating", icon: "users" },
];

const MOBILE_HERO_STAGES = [
    {
        title: "Mobile UI & Haptics",
        items: ["Gestures", "Design Tokens", "Adaptive UI"],
        apps: ["Figma", "Swift", "Kotlin"],
        icon: "sources",
        side: "right",
    },
    {
        title: "Cross-Platform Core",
        items: ["Shared Logic", "Native Modules", "OTA Updates"],
        apps: ["Flutter", "React Native", "TypeScript"],
        icon: "context",
        side: "left",
    },
    {
        title: "Mobile App Engine",
        items: ["Offline Sync", "Biometrics", "Deep Links"],
        apps: ["Expo", "Firebase", "GraphQL"],
        side: "right",
        main: true,
    },
    {
        title: "Device Data & Security",
        items: ["SQLite Edge", "Keychain", "Realtime Sync"],
        apps: ["SQLite", "Supabase", "PostgreSQL"],
        icon: "automation",
        side: "left",
    },
    {
        title: "Store Release & Scale",
        items: ["App Store", "Play Console", "Telemetry"],
        apps: ["AppStore", "PlayStore", "Fastlane"],
        icon: "outcomes",
        side: "right",
    },
];

const MOBILE_CLOUD_BADGES = [
    { title: "Apple App Store", icon: "AppStore" },
    { title: "Google Play", icon: "PlayStore" },
    { title: "Firebase", icon: "Firebase" },
    { title: "AWS Mobile", icon: "AWS" },
];

const MOBILE_ARCH_LAYERS = [
    {
        title: "Mobile UI",
        tools: [
            { name: "Figma", icon: "Figma" },
            { name: "SwiftUI", icon: "Swift" },
            { name: "Jetpack Compose", icon: "Kotlin" },
        ],
    },
    {
        title: "App Frameworks",
        tools: [
            { name: "Flutter", icon: "Flutter" },
            { name: "React Native", icon: "ReactLogo" },
            { name: "Expo EAS", icon: "Expo" },
            { name: "TypeScript", icon: "TypeScript" },
        ],
    },
    {
        title: "Device & APIs",
        tools: [
            { name: "GraphQL", icon: "GraphQL" },
            { name: "Node.js APIs", icon: "NodeJS" },
            { name: "Firebase FCM", icon: "Firebase" },
        ],
    },
    {
        title: "Offline & Pay",
        tools: [
            { name: "SQLite Storage", icon: "SQLite" },
            { name: "Supabase", icon: "Supabase" },
            { name: "Redis Cache", icon: "Redis" },
            { name: "Stripe Mobile", icon: "Stripe" },
        ],
    },
    {
        title: "Release & QA",
        tools: [
            { name: "Fastlane", icon: "Fastlane" },
            { name: "GitHub Actions", icon: "GitHub" },
            { name: "Sentry Mobile", icon: "Sentry" },
        ],
    },
];

const MOBILE_OUTCOMES = [
    {
        title: "120Hz Native Fluidity",
        subtitle: "Zero-jank scrolling, haptics & animations",
        delay: "0s",
    },
    {
        title: "Offline-First Sync",
        subtitle: "Encrypted local cache that recovers cleanly",
        delay: "0.4s",
    },
    {
        title: "99.9% Crash-Free",
        subtitle: "Automated device-lab & regression suites",
        delay: "0.8s",
    },
    {
        title: "Faster Store Launches",
        subtitle: "Unified CI/CD for App Store & Google Play",
        delay: "1.2s",
    },
];

const MOBILE_TECH_STACK = [
    {
        id: "flutter",
        name: "Flutter",
        role: "Cross-Platform Engine",
        desc: "Pixel-consistent iOS and Android apps compiled directly to ARM native code from a single Dart codebase.",
    },
    {
        id: "react-native",
        name: "React Native",
        role: "Native & JS Fabric",
        desc: "Fabric architecture and native UI views pairing rapid React velocity with authentic platform feel.",
    },
    {
        id: "swift",
        name: "Swift & SwiftUI",
        role: "Native iOS Platform",
        desc: "Deep Apple ecosystem integration across Face ID, CoreLocation, Apple Pay, Widgets, and Metal rendering.",
    },
    {
        id: "kotlin",
        name: "Kotlin & Compose",
        role: "Native Android Core",
        desc: "Declarative Jetpack Compose UIs, WorkManager background sync, and Material You adaptive theming.",
    },
    {
        id: "typescript",
        name: "TypeScript",
        role: "Shared Business Contracts",
        desc: "End-to-end type safety linking mobile state stores, offline models, and cloud API responses.",
    },
    {
        id: "firebase",
        name: "Firebase",
        role: "Push, Auth & Crashlytics",
        desc: "Reliable cross-platform push notifications, real-time messaging, remote config, and crash diagnostics.",
    },
    {
        id: "graphql",
        name: "GraphQL & REST",
        role: "Lean Mobile Payloads",
        desc: "Battery-friendly API queries, normalized client caches, and optimistic offline mutation queues.",
    },
    {
        id: "expo",
        name: "Expo & EAS",
        role: "OTA Updates & Builds",
        desc: "Automated App Store / Play Store builds, signed binaries, and instant over-the-air patch releases.",
    },
];

const MOBILE_SOLUTIONS = [
    {
        id: "consumer",
        title: "Consumer iOS & Android Apps",
        desc: "Polished flagship mobile experiences with fluid gesture physics, biometric sign-in, and intuitive onboarding built for daily retention.",
        tag: "Native & Cross-Platform",
        points: ["Face ID & Passkey sign-in", "120Hz gesture navigation", "Apple Pay & Google Pay checkout"],
    },
    {
        id: "ondemand",
        title: "On-Demand & Marketplace Apps",
        desc: "Real-time booking, live driver and service tracking, smart dispatch, and instant notifications connecting buyers and providers seamlessly.",
        tag: "Real-Time Mobility",
        points: ["Live GPS & map telemetry", "In-app chat & push alerts", "Automated split payouts"],
    },
    {
        id: "field",
        title: "Enterprise Field & Workforce",
        desc: "Rugged offline-capable mobile apps for inspections, logistics, healthcare rounds, and retail floor teams operating anywhere.",
        tag: "Offline-First",
        points: ["Encrypted local SQLite sync", "Barcode, QR & NFC scanning", "Enterprise SSO & MDM policies"],
    },
    {
        id: "fintech",
        title: "Fintech & Digital Banking",
        desc: "High-assurance mobile wallets, KYC verification flows, and real-time portfolio dashboards guarded by device-level security.",
        tag: "Security & Trust",
        points: ["Hardware Keychain / Keystore", "Certificate pinning & jailbreak checks", "Audit-ready transaction ledgers"],
    },
    {
        id: "iot",
        title: "IoT, BLE & Connected Hardware",
        desc: "Low-latency companion apps pairing reliably with smart wearables, medical sensors, and connected devices over Bluetooth LE.",
        tag: "Edge Connectivity",
        points: ["BLE GATT pairing & firmware OTA", "Live sensor waveform charts", "Background health & sync tasks"],
    },
    {
        id: "modernization",
        title: "App Modernization & Store Audits",
        desc: "Upgrade aging Objective-C, Java, or slow hybrid apps into maintainable Flutter or React Native codebases built for 4.9★ ratings.",
        tag: "Performance",
        points: ["Cold-start & memory profiling", "Crashlytics stabilization sprints", "Store policy & review readiness"],
    },
];

const MOBILE_BENCHMARKS = [
    {
        tag: "Session Stability",
        label: "Crash-Free Delivery",
        value: "99.9%",
        percent: 99,
        detail: "Automated device-lab suites and Sentry crash guards protect every OS release across viewports.",
        standard: "Real-device QA verified",
    },
    {
        tag: "Display Pacing",
        label: "High-Refresh Fluidity",
        value: "120Hz",
        percent: 96,
        detail: "Off-main-thread animations and native scroll physics deliver tactile, zero-jank gestures.",
        standard: "ProMotion & 120Hz profiled",
    },
    {
        tag: "Startup Latency",
        label: "Instant Cold Launch",
        value: "< 1.2s",
        percent: 95,
        detail: "AOT native binaries, deferred initialization, and local persistence open screens immediately.",
        standard: "Cold-boot telemetry tracked",
    },
    {
        tag: "Store Compliance",
        label: "First-Pass Store Review",
        value: "100%",
        percent: 100,
        detail: "Privacy manifests, keystore signing, and Apple & Google guidelines checked pre-submission.",
        standard: "App Store & Play ready",
    },
];

function MobileTechSvgLogo({ id }) {
    switch (id) {
        case "flutter":
            return (
                <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
                    <path fill="#54C5F8" d="M28.6 6 11 23.6l5.4 5.4L39.4 6H28.6Z" />
                    <path fill="#54C5F8" d="M28.6 22.2 19.2 31.6l5.4 5.4 14.8-14.8H28.6Z" />
                    <path fill="#01579B" d="M24.6 37 28.6 41h10.8L30 31.6 24.6 37Z" />
                    <path fill="#29B6F6" d="M19.2 31.6 24.6 26.2 30 31.6 24.6 37l-5.4-5.4Z" />
                </svg>
            );
        case "react-native":
            return (
                <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
                    <circle cx="24" cy="24" r="3.9" fill="#087EA4" />
                    <ellipse cx="24" cy="24" rx="19" ry="7.3" stroke="#087EA4" strokeWidth="2.1" />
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
        case "swift":
            return (
                <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
                    <defs>
                        <linearGradient
                            id="artly-mtech-swift"
                            x1="8"
                            y1="6"
                            x2="40"
                            y2="42"
                            gradientUnits="userSpaceOnUse"
                        >
                            <stop offset="0%" stopColor="#FA8C3E" />
                            <stop offset="100%" stopColor="#E63B25" />
                        </linearGradient>
                    </defs>
                    <rect x="4" y="4" width="40" height="40" rx="10" fill="url(#artly-mtech-swift)" />
                    <path
                        d="M35.4 29.4c1.5-5-1.1-11.7-6.3-15.4 2.3 4.2 2.6 9 .4 11.9-3.4-2.8-7.7-6.9-10.9-10.5 1.9 3.4 4.5 6.9 7.2 9.4-3.1-1.6-7.1-4.8-10.1-7.8 2.1 3.6 5.9 7.6 9.8 9.9-3.5 1.5-8.4.8-12-1.9 2.9 4.8 9.7 7.8 16 6.5 2.4-.4 4.4.4 6.1 2.3.7-2.1.2-3.5-.2-4.4Z"
                        fill="#FFFFFF"
                    />
                </svg>
            );
        case "kotlin":
            return (
                <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
                    <defs>
                        <linearGradient
                            id="artly-mtech-kotlin"
                            x1="40"
                            y1="8"
                            x2="8"
                            y2="40"
                            gradientUnits="userSpaceOnUse"
                        >
                            <stop offset="0%" stopColor="#E44857" />
                            <stop offset="50%" stopColor="#C711E1" />
                            <stop offset="100%" stopColor="#7F52FF" />
                        </linearGradient>
                    </defs>
                    <path d="M41 41H7V7h34L24 24 41 41Z" fill="url(#artly-mtech-kotlin)" />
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
        case "firebase":
            return (
                <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
                    <path
                        fill="#FFA000"
                        d="M11 36.4 15.6 8.8c.2-1 1.6-1.4 2.2-.4L23 18.2 11 36.4Z"
                    />
                    <path fill="#F57C00" d="M11 36.4 29 18.2l-6-5-12 23.2Z" />
                    <path
                        fill="#FFCA28"
                        d="M11 36.4 32 15.6c.8-.8 2.2-.4 2.4.8L37 36.4 24 43.6l-13-7.2Z"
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
                    <rect x="4" y="4" width="40" height="40" rx="10" fill="#09090b" />
                    <path
                        d="M22.2 13.4c.8-1.4 2.8-1.4 3.6 0l9.2 16.4c.8 1.4-.2 3-1.8 3-1 0-1.8-.6-2.2-1.4L24 19l-7 12.4c-.4.8-1.2 1.4-2.2 1.4-1.6 0-2.6-1.6-1.8-3l9.2-16.4Z"
                        fill="#FFFFFF"
                    />
                </svg>
            );
    }
}

export default function Mobile() {
    return (
        <ServicePageLayout
            hero={{
                copy: MOBILE_HERO_COPY,
                metrics: MOBILE_HERO_METRICS,
                stages: MOBILE_HERO_STAGES,
                titleId: "mobile-hero-title",
                secondaryHref: "#mobile-architecture",
                visualLabel: "How Artlysoft builds mobile applications",
                inspectLabel: "Inspect Artlysoft mobile architecture layers",
            }}
            architecture={{
                sectionId: "mobile-architecture",
                headingId: "mobile-arch-pipeline-heading",
                eyebrow: "Connected Mobile Ecosystem",
                title: "Every Mobile Layer Connects Into One App",
                subtitle:
                    "From native device hardware and offline local storage to cloud APIs, push notifications, and automated store pipelines — see how Artlysoft wires mobile technologies into retention and growth.",
                cloudBadges: MOBILE_CLOUD_BADGES,
                leftPillLines: ["Where", "users run"],
                boxHeader: "Every mobile layer connects",
                layers: MOBILE_ARCH_LAYERS,
                highlightText: "20+ native & cross-platform tools",
                captionMiddle: "wired cleanly into one mobile experience.",
                ctaLabel: "Start an app",
                outcomes: MOBILE_OUTCOMES,
            }}
            techSection={{
                headingId: "mobile-tech-heading",
                eyebrow: "Modern Mobile Stack",
                title: "Proven Technologies Behind Every App",
                subtitle:
                    "Native iOS and Android SDKs, cross-platform UI engines, and resilient mobile backends working together seamlessly.",
                items: MOBILE_TECH_STACK,
                renderLogo: (id) => <MobileTechSvgLogo id={id} />,
            }}
            solutionsSection={{
                headingId: "mobile-solutions-heading",
                eyebrow: "What We Build",
                titleLead: "Mobile Apps Tailored to",
                titleAccent: "Your Users",
                lead: "Great mobile products feel instant in the hand and dependable off the grid. As you scroll through our mobile capabilities, see how Artlysoft engineers tailored iOS and Android applications built for daily engagement and store reliability.",
                ctaLabel: "Discuss Your Mobile App",
                items: MOBILE_SOLUTIONS,
            }}
            benchmarksSection={{
                headingId: "mobile-benchmarks-heading",
                eyebrow: "Quality Standards",
                title: "Built for Speed, Battery & Stability",
                subtitle:
                    "Every iOS and Android build is profiled against strict frame-pacing, cold-start latency, crash resilience, and store review standards.",
                backgroundImage: officeImage2,
                metrics: MOBILE_BENCHMARKS,
            }}
            ctaSection={{
                headingId: "mobile-cta-heading",
                title: "Integrate with your mobile ecosystem",
                subtitle:
                    "Connect native iOS and Android SDKs, cross-platform UI engines, push services, and cloud backends into one app.",
                ctaLabel: "Get Started",
                ctaHref: "/contact/enquiry",
                outerTools: [
                    { id: "flutter", name: "Flutter" },
                    { id: "react-native", name: "React Native" },
                    { id: "swift", name: "Swift" },
                ],
                innerTools: [
                    { id: "kotlin", name: "Kotlin" },
                    { id: "firebase", name: "Firebase" },
                    { id: "graphql", name: "GraphQL" },
                ],
            }}
        />
    );
}
