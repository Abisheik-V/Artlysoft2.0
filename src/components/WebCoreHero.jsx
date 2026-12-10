import {
    useEffect,
    useId,
    useRef,
    useState,
    useSyncExternalStore,
} from "react";
import { Link } from "react-router-dom";
import {
    LazyMotion,
    animate,
    domAnimation,
    m,
    useInView,
    useMotionValue,
    useReducedMotion,
    useSpring,
    useTransform,
} from "motion/react";
import {
    ArrowRight,
    Cable,
    ChartNoAxesColumnIncreasing,
    FilePen,
    MousePointer2,
    Play,
    ShieldCheck,
    Star,
    Users,
    Workflow,
} from "lucide-react";
import {
    ARTBOARD,
    AI_PLATE,
    BACKDROP_NODES,
    BASE,
    CAP,
    CX,
    CY,
    EASE,
    EXPLODE,
    FACE_MATRIX,
    HERO_MOTION,
    LEAF_OPACITY,
    LEAF_PATH,
    LEAF_TURNS,
    LOGO_SCALE,
    LOGO_SIDE_COLORS,
    MID,
    ORBIT_NODES,
    PLATE_SLABS,
    RING_FLATTEN,
    RING_RX,
    SEAM_GAP,
    SKIRT,
    STAGE_CARDS,
    TECHNICAL_DOTS,
    bodyPath,
    clamp01,
    cornerY,
    facePoint,
    lineEnds,
    plateProgress,
    plateScale,
    plateY,
    projectIso,
    ringPath,
    ringPoint,
    tipX,
    topPath,
} from "./webHeroGeometry";

const ACCENT = "#0ea5e9";
const SEAM_MAIN = "#0b4da2";

const COPY = {
    eyebrow: "Artlysoft Web Engineering",
    headline: ["Build, launch", "and scale modern", "web products with"],
    accentWord: "precision.",
    body: "Artlysoft Private Limited architects high-speed SaaS platforms, enterprise portals, and responsive web applications engineered for clarity and cloud scale.",
    primaryCta: "Start Your Project",
    secondaryCta: "See how we build",
};

const METRICS = [
    { value: "99+", label: "Lighthouse score", icon: "users" },
    { value: "120fps", label: "Smooth motion", icon: "star" },
    { value: "99.9%", label: "Uptime SLA", icon: "shield" },
];

const METRIC_ICONS = {
    users: Users,
    star: Star,
    shield: ShieldCheck,
};

const STAGES = [
    {
        title: "UI & Design Systems",
        items: ["Tokens", "Wireframes", "Accessible UI"],
        apps: ["Figma", "Tailwind", "CSS3"],
        icon: "sources",
        side: "right",
    },
    {
        title: "Frontend Engineering",
        items: ["Components", "Routing", "120fps Motion"],
        apps: ["React", "Next.js", "TypeScript"],
        icon: "context",
        side: "left",
    },
    {
        title: "Core Web Engine",
        items: ["APIs", "Auth & RBAC", "Real-Time"],
        apps: ["Node.js", "GraphQL", "Vite"],
        side: "right",
        main: true,
    },
    {
        title: "Cloud Data & Scale",
        items: ["PostgreSQL", "Caching", "Security"],
        apps: ["PostgreSQL", "Supabase", "Redis"],
        icon: "automation",
        side: "left",
    },
    {
        title: "Production Outcomes",
        items: ["Core Vitals", "Edge CDN", "Growth"],
        apps: ["GitHub", "Docker", "AWS"],
        icon: "outcomes",
        side: "right",
    },
];

const isMainStage = (stage) => Boolean(stage.main);

const STAGE_ICONS = {
    sources: Cable,
    context: FilePen,
    automation: Workflow,
    outcomes: ChartNoAxesColumnIncreasing,
};

const APP_LOGOS = {
    Figma: (props) => (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
            <path fill="#F24E1E" d="M8.5 3h3.5v6H8.5a3 3 0 0 1 0-6z" />
            <path fill="#FF7262" d="M12 3h3.5a3 3 0 0 1 0 6H12V3z" />
            <path fill="#A259FF" d="M8.5 9H12v6H8.5a3 3 0 0 1 0-6z" />
            <path fill="#1ABCFE" d="M15.5 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6z" />
            <path fill="#0ACF83" d="M8.5 15H12v3a3 3 0 1 1-3.5-3z" />
        </svg>
    ),
    Tailwind: (props) => (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
            <path
                fill="#06B6D4"
                d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C13.4 10.85 14.53 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.6 7.15 14.47 6 12 6ZM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.4 16.85 9.53 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.6 13.15 9.47 12 7 12Z"
            />
        </svg>
    ),
    CSS3: (props) => (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
            <path fill="#264DE4" d="M4 3h16l-1.5 16.5L12 21.5l-6.5-2L4 3z" />
            <path
                fill="#FFFFFF"
                d="M7.5 7h9l-.3 3H12l-.2 2h4.1l-.4 4.5-3.5 1-3.5-1-.2-2.3h2.2l.1 1 1.4.4 1.4-.4.2-1.9H7.9L7.5 7z"
            />
        </svg>
    ),
    React: (props) => (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
            <circle cx="12" cy="12" r="2" fill="#0ea5e9" />
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" fill="none" stroke="#0ea5e9" strokeWidth="1.4" />
            <ellipse
                cx="12"
                cy="12"
                rx="9.5"
                ry="3.8"
                transform="rotate(60 12 12)"
                fill="none"
                stroke="#0ea5e9"
                strokeWidth="1.4"
            />
            <ellipse
                cx="12"
                cy="12"
                rx="9.5"
                ry="3.8"
                transform="rotate(120 12 12)"
                fill="none"
                stroke="#0ea5e9"
                strokeWidth="1.4"
            />
        </svg>
    ),
    "Next.js": (props) => (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
            <circle cx="12" cy="12" r="9.5" fill="#09090b" />
            <path
                d="M8.5 16.5V8l8.2 10.2"
                stroke="#ffffff"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
            />
            <path d="M15.5 8v5.5" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
    ),
    TypeScript: (props) => (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
            <rect x="3" y="3" width="18" height="18" rx="3" fill="#3178C6" />
            <path d="M6.8 11.2h5.2M9.4 11.2v6.6" stroke="#fff" strokeWidth="1.7" strokeLinecap="round" />
            <path
                d="M17.5 12c-.5-.5-1.1-.8-1.9-.8-1.2 0-2 .6-2 1.5s.7 1.3 2 1.7c1.3.4 2 .8 2 1.9 0 1.1-.9 1.8-2.3 1.8-1 0-1.9-.4-2.4-1"
                stroke="#fff"
                strokeWidth="1.6"
                strokeLinecap="round"
                fill="none"
            />
        </svg>
    ),
    "Node.js": (props) => (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
            <path fill="#539E43" d="M12 2.5 20.5 7.4v9.2L12 21.5l-8.5-4.9V7.4L12 2.5z" />
            <path
                d="M8.5 15V9l7 6V9"
                stroke="#fff"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
            />
        </svg>
    ),
    GraphQL: (props) => (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
            <polygon
                points="12,3.5 19.4,7.8 19.4,16.2 12,20.5 4.6,16.2 4.6,7.8"
                fill="none"
                stroke="#E10098"
                strokeWidth="1.4"
            />
            <polygon points="12,4 19,16 5,16" fill="none" stroke="#E10098" strokeWidth="1.4" />
            <circle cx="12" cy="3.8" r="1.5" fill="#E10098" />
            <circle cx="19" cy="7.8" r="1.5" fill="#E10098" />
            <circle cx="19" cy="16.2" r="1.5" fill="#E10098" />
            <circle cx="12" cy="20.2" r="1.5" fill="#E10098" />
            <circle cx="5" cy="16.2" r="1.5" fill="#E10098" />
            <circle cx="5" cy="7.8" r="1.5" fill="#E10098" />
        </svg>
    ),
    Vite: (props) => (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
            <path
                d="M20.5 5 12.4 20c-.2.4-.7.4-.9 0L3.5 5c-.2-.4.1-.9.6-.8l7.9 1.8 7.9-1.8c.5-.1.8.4.6.8Z"
                fill="#646CFF"
            />
            <path d="M14 4.2 9.8 12.2h3.1l-1.3 5 5.2-6.8h-3.3l.5-6.2Z" fill="#FFD62E" />
        </svg>
    ),
    PostgreSQL: (props) => (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
            <ellipse cx="12" cy="7" rx="7" ry="2.8" fill="#336791" />
            <path d="M5 7v5c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8V7" fill="none" stroke="#336791" strokeWidth="1.8" />
            <path d="M5 12v5c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8v-5" fill="none" stroke="#0ea5e9" strokeWidth="1.8" />
        </svg>
    ),
    Supabase: (props) => (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
            <path fill="#3ECF8E" d="M13.5 2L4 14h7.5l-1 8L20 10h-7.5l1-8z" />
        </svg>
    ),
    Redis: (props) => (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
            <path fill="#DC382D" d="M12 4 3.5 8 12 12l8.5-4L12 4Z" />
            <path
                fill="#A41E11"
                d="M3.5 11.8 12 15.8l8.5-4-2-.9L12 14l-6.5-3.1-2 .9Zm0 3.7L12 19.5l8.5-4-2-.9L12 17.7l-6.5-3.1-2 .9Z"
            />
        </svg>
    ),
    GitHub: (props) => (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
            <path
                fill="#161614"
                d="M12 2C6.48 2 2 6.58 2 12.26c0 4.5 2.87 8.32 6.84 9.67.5.09.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.38 9.38 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.81 0 .27.18.59.69.49A10.27 10.27 0 0 0 22 12.26C22 6.58 17.52 2 12 2z"
            />
        </svg>
    ),
    Docker: (props) => (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
            <path
                fill="#2496ED"
                d="M13 5h2.5v2.3H13V5Zm-3.2 0h2.5v2.3H9.8V5Zm0 3h2.5v2.3H9.8V8Zm-3.2 0h2.5v2.3H6.6V8Zm6.4 0h2.5v2.3H13V8Zm3.2 0h2.5v2.3h-2.5V8Zm4.4 2.7c-.5-.4-1.6-.5-2.1-.3-.1-.7-.5-1.3-1.1-1.8l-.4-.3-.3.4c-.4.6-.5 1.5-.3 2.2-.3.2-.8.3-1.4.3H2.8c-.4 2.2.2 5 2 6.7 1.4 1.3 3.4 1.9 5.9 1.9 5.1 0 8.9-2.3 10.6-6.6.7 0 2.2 0 3-1.5 0 0 .1-.3.2-.5l-.4-.5Z"
            />
        </svg>
    ),
    AWS: (props) => (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
            <text
                x="12"
                y="13"
                textAnchor="middle"
                fill="#232F3E"
                fontWeight="800"
                fontSize="8.2"
                fontFamily="sans-serif"
            >
                aws
            </text>
            <path
                d="M4.5 16.5 Q12 20.5 19.5 16.5"
                stroke="#FF9900"
                strokeWidth="1.8"
                fill="none"
                strokeLinecap="round"
            />
            <path
                d="M17.5 15.2 L20 16.5 L18.2 18.6"
                stroke="#FF9900"
                strokeWidth="1.6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    ),
    Flutter: (props) => (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
            <path fill="#54C5F8" d="M14.3 3L5.5 11.8l2.7 2.7L19.7 3h-5.4Z" />
            <path fill="#54C5F8" d="M14.3 11.1L9.6 15.8l2.7 2.7 7.4-7.4h-5.4Z" />
            <path fill="#01579B" d="M12.3 18.5l2 2h5.4l-4.7-4.7-2.7 2.7Z" />
            <path fill="#29B6F6" d="M9.6 15.8l2.7-2.7 2.7 2.7-2.7 2.7-2.7-2.7Z" />
        </svg>
    ),
    "React Native": (props) => (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
            <circle cx="12" cy="12" r="2" fill="#087EA4" />
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" fill="none" stroke="#087EA4" strokeWidth="1.4" />
            <ellipse
                cx="12"
                cy="12"
                rx="9.5"
                ry="3.8"
                transform="rotate(60 12 12)"
                fill="none"
                stroke="#087EA4"
                strokeWidth="1.4"
            />
            <ellipse
                cx="12"
                cy="12"
                rx="9.5"
                ry="3.8"
                transform="rotate(120 12 12)"
                fill="none"
                stroke="#087EA4"
                strokeWidth="1.4"
            />
        </svg>
    ),
    Swift: (props) => (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
            <rect x="2.5" y="2.5" width="19" height="19" rx="5" fill="#F05138" />
            <path
                d="M17.2 14.3c.7-2.4-.5-5.6-3-7.4 1.1 2 1.2 4.3.2 5.7-1.6-1.3-3.7-3.3-5.2-5 .9 1.6 2.1 3.3 3.4 4.5-1.5-.8-3.4-2.3-4.8-3.7 1 1.7 2.8 3.6 4.7 4.7-1.7.7-4 .4-5.7-.9 1.4 2.3 4.6 3.7 7.6 3.1 1.1-.2 2.1.2 2.9 1.1.3-1 .1-1.7-.1-2.1Z"
                fill="#FFFFFF"
            />
        </svg>
    ),
    Kotlin: (props) => (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
            <path fill="#7F52FF" d="M4 4h16L12 12l8 8H4V4Z" />
            <path fill="#C711E1" d="M4 4h8L4 12.2V4Z" />
            <path fill="#E44857" d="M12 4h8l-8 8-8 8v-7.8L12 4Z" opacity="0.85" />
        </svg>
    ),
    Expo: (props) => (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
            <rect x="2.5" y="2.5" width="19" height="19" rx="5" fill="#09090b" />
            <path
                d="M11.1 6.7c.4-.7 1.4-.7 1.8 0l4.6 8.2c.4.7-.1 1.5-.9 1.5-.5 0-.9-.3-1.1-.7l-3.5-6.2-3.5 6.2c-.2.4-.6.7-1.1.7-.8 0-1.3-.8-.9-1.5l4.6-8.2Z"
                fill="#FFFFFF"
            />
        </svg>
    ),
    Firebase: (props) => (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
            <path fill="#FFA000" d="M5.5 18.2 7.8 4.4c.1-.5.8-.7 1.1-.2l2.6 4.9-6 9.1Z" />
            <path fill="#F57C00" d="M5.5 18.2 14.5 9.1l-3-2.5-6 11.6Z" />
            <path fill="#FFCA28" d="M5.5 18.2 16 7.8c.4-.4 1.1-.2 1.2.4l1.3 10L12 21.8l-6.5-3.6Z" />
        </svg>
    ),
    SQLite: (props) => (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
            <rect x="3" y="3" width="18" height="18" rx="4" fill="#0F80CC" />
            <path d="M7 8.5h10M7 12h10M7 15.5h6.5" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
    ),
    AppStore: (props) => (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
            <rect x="2.5" y="2.5" width="19" height="19" rx="5" fill="#0D96F6" />
            <path
                d="M12 6.5 7.4 15.2M12 6.5l4.6 8.7M6.5 13.5h11"
                stroke="#FFFFFF"
                strokeWidth="1.8"
                strokeLinecap="round"
            />
        </svg>
    ),
    PlayStore: (props) => (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
            <path fill="#00C853" d="M5.2 4.2 14.4 12 5.2 19.8c-.4-.3-.7-.8-.7-1.4V5.6c0-.6.3-1.1.7-1.4Z" />
            <path fill="#00B0FF" d="M5.2 4.2 14.4 12l2.9-2.8-11-6.1c-.4-.2-.8.5-1.1 1.1Z" />
            <path fill="#FFD600" d="M17.3 9.2 14.4 12l2.9 2.8 2.4-1.4c.8-.5.8-1.9 0-2.4l-2.4-1.8Z" />
            <path fill="#FF3D00" d="M5.2 19.8 14.4 12l2.9 2.8-11 6.1c-.4.2-.8-.5-1.1-1.1Z" />
        </svg>
    ),
    Fastlane: (props) => (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
            <circle cx="12" cy="12" r="9.5" fill="#0B4DA2" />
            <path d="M7.5 13.5 12 7.5l4.5 6h-2.8v3.5h-3.4v-3.5H7.5Z" fill="#38BDF8" />
        </svg>
    ),
    Python: (props) => (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
            <path
                fill="#3776AB"
                d="M11.9 3C8.8 3 9 4.4 9 4.4V6h3.1v.6H7.6S5 6.3 5 9.8c0 3.5 2.2 3.4 2.2 3.4h1.3v-1.7s-.1-2.2 2.2-2.2h3.7s2.1 0 2.1-2V4.7S16.8 3 11.9 3Zm-1.5 1.3a.65.65 0 1 1 0 1.3.65.65 0 0 1 0-1.3Z"
            />
            <path
                fill="#FFD43B"
                d="M12.1 21c3.1 0 2.9-1.4 2.9-1.4V18h-3.1v-.6h4.5s2.6.3 2.6-3.2c0-3.5-2.2-3.4-2.2-3.4h-1.3v1.7s.1 2.2-2.2 2.2H9.6s-2.1 0-2.1 2v2.6S7.2 21 12.1 21Zm1.5-1.3a.65.65 0 1 1 0-1.3.65.65 0 0 1 0 1.3Z"
            />
        </svg>
    ),
    OpenAI: (props) => (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
            <path
                fill="none"
                stroke="#10A37F"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 4.2a4 4 0 0 1 3.7 2.5l-5.6 3.2V4.7A4 4 0 0 1 12 4.2Zm6.8 3.9a4 4 0 0 1 .1 4.4l-5.6-3.2 4.5-2.6a4 4 0 0 1 1 1.4Zm0 7.8a4 4 0 0 1-3.8 2.1v-6.4l4.5 2.6a4 4 0 0 1-.7 1.7ZM12 19.8a4 4 0 0 1-3.7-2.5l5.6-3.2v5.2a4 4 0 0 1-1.9.5Zm-6.8-3.9a4 4 0 0 1-.1-4.4l5.6 3.2-4.5 2.6a4 4 0 0 1-1-1.4Zm0-7.8A4 4 0 0 1 9 6v6.4L4.5 9.8a4 4 0 0 1 .7-1.7Z"
            />
        </svg>
    ),
    Anthropic: (props) => (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
            <rect x="2.5" y="2.5" width="19" height="19" rx="5" fill="#18181B" />
            <path
                fill="#D97757"
                d="M14.2 6.5h2.2L20 17.5h-2.1l-.8-2.6h-3.4l.7-1.8h2.2l-1.3-4.2-1.2 4.2h-2l2.1-6.6Zm-5.7 0h2.2l3.6 11h-2.1l-.8-2.6H7.8l-.8 2.6H4.9l3.6-11Zm.2 6.6h2.1l-1-3.5-1.1 3.5Z"
            />
        </svg>
    ),
    Gemini: (props) => (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
            <path
                fill="#4285F4"
                d="M12 2.5c.6 5.2 4.3 8.9 9.5 9.5-5.2.6-8.9 4.3-9.5 9.5-.6-5.2-4.3-8.9-9.5-9.5 5.2-.6 8.9-4.3 9.5-9.5Z"
            />
        </svg>
    ),
    PyTorch: (props) => (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
            <path
                fill="#EE4C2C"
                d="M16.9 7.1 15.2 8.8a4.7 4.7 0 1 1-6.6 0L12 5.4V2L6.9 7.1a7.1 7.1 0 1 0 10 0Z"
            />
            <circle cx="15.2" cy="5.6" r="1.2" fill="#EE4C2C" />
        </svg>
    ),
    HuggingFace: (props) => (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
            <circle cx="12" cy="12" r="9.2" fill="#FFD21E" />
            <circle cx="9.1" cy="10.4" r="1.15" fill="#18181B" />
            <circle cx="14.9" cy="10.4" r="1.15" fill="#18181B" />
            <path
                d="M8.5 14c1 1.6 2.2 2.3 3.5 2.3s2.5-.7 3.5-2.3"
                stroke="#18181B"
                strokeWidth="1.6"
                strokeLinecap="round"
                fill="none"
            />
        </svg>
    ),
    LangChain: (props) => (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
            <rect x="2.5" y="2.5" width="19" height="19" rx="5" fill="#1C3C3C" />
            <path
                d="M7.5 12a2.6 2.6 0 0 1 2.6-2.6h2.2M16.5 12a2.6 2.6 0 0 1-2.6 2.6h-2.2M9.5 12h5"
                stroke="#34D399"
                strokeWidth="2"
                strokeLinecap="round"
                fill="none"
            />
        </svg>
    ),
    VectorDB: (props) => (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
            <path fill="#0EA5E9" d="M12 2.8 20 7.4v9.2l-8 4.6-8-4.6V7.4l8-4.6Z" opacity="0.18" />
            <path
                d="M12 3.2 19.6 7.6v8.8L12 20.8l-7.6-4.4V7.6L12 3.2Zm0 0v8.8m0 0 7.6-4.4M12 12l-7.6-4.4"
                stroke="#0B4DA2"
                strokeWidth="1.7"
                strokeLinejoin="round"
                fill="none"
            />
            <circle cx="12" cy="12" r="1.8" fill="#0EA5E9" />
        </svg>
    ),
    Bedrock: (props) => (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
            <path fill="#1B66C9" d="M12 2.5 3.5 7.4v9.2L12 21.5l8.5-4.9V7.4L12 2.5Zm0 2.3L18.2 8.2 12 11.7 5.8 8.2 12 4.8ZM5.3 9.9l5.8 3.3v6l-5.8-3.3v-6Zm7.6 9.3v-6l5.8-3.3v6l-5.8 3.3Z" />
        </svg>
    ),
    Guardrails: (props) => (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
            <path
                fill="#059669"
                d="M12 2.8 19.5 6v5.8c0 4.6-3.2 8.2-7.5 9.4-4.3-1.2-7.5-4.8-7.5-9.4V6L12 2.8Z"
            />
            <path
                d="m8.8 12.1 2.2 2.2 4.3-4.5"
                stroke="#FFFFFF"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
            />
        </svg>
    ),
    GCloud: (props) => (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
            <path
                fill="#EA4335"
                d="M12.3 7.6l2.5-2.5C13.4 3.8 11.5 3 9.5 3 5.6 3 2.4 5.9 2 9.7c.7-.3 1.5-.5 2.3-.5 1.1 0 2.1.3 3 .9.8-1.5 2.4-2.5 4.2-2.5h.8z"
            />
            <path
                fill="#4285F4"
                d="M19.8 10.2C19.3 7.8 17.5 5.9 15.1 5.2l-2.5 2.5c1.7.4 3 1.9 3 3.8v.5h2c1.4 0 2.5 1.1 2.5 2.5s-1.1 2.5-2.5 2.5h-4v3h4c3 0 5.5-2.5 5.5-5.5 0-2.7-2-5-4.3-5.3z"
            />
            <path
                fill="#34A853"
                d="M7.5 20h6v-3h-6c-1.4 0-2.5-1.1-2.5-2.5 0-.8.4-1.5 1-2l-2.1-2.1C2.7 11.4 2 12.9 2 14.5 2 17.5 4.5 20 7.5 20z"
            />
            <path
                fill="#FBBC05"
                d="M7.5 9c-3 0-5.5 2.5-5.5 5.5 0 1.6.7 3.1 1.9 4.1l2.1-2.1c-.6-.5-1-1.2-1-2 0-1.4 1.1-2.5 2.5-2.5.8 0 1.5.4 2 1l2.1-2.1C10.6 9.7 9.1 9 7.5 9z"
            />
        </svg>
    ),
    Azure: (props) => (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
            <path
                fill="#0078D4"
                d="M13.2 3L6.5 16.5h4.2L14 9.5l3.8 8.5H5L3 21h18L13.2 3z"
            />
        </svg>
    ),
    Kubernetes: (props) => (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
            <path
                fill="#326CE5"
                d="M12 2.4 19.6 6.1l1.9 8.3-5.3 6.6H7.8L2.5 14.4l1.9-8.3L12 2.4Z"
            />
            <circle cx="12" cy="12" r="2.2" fill="#FFFFFF" />
            <path
                d="M12 6.2v3.6m0 4.4v3.6M7 9.1l3.1 1.8m3.8 2.2 3.1 1.8M17 9.1l-3.1 1.8m-3.8 2.2L7 14.9"
                stroke="#FFFFFF"
                strokeWidth="1.4"
                strokeLinecap="round"
            />
        </svg>
    ),
    Terraform: (props) => (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
            <path fill="#7B42BC" d="M3.5 4.2 8.7 7.2v6l-5.2-3v-6Z" />
            <path fill="#7B42BC" d="M9.6 7.7 14.8 10.7v6l-5.2-3v-6Z" />
            <path fill="#5C4EE5" d="M15.7 10.7 20.9 7.7v6l-5.2 3v-6Z" />
            <path fill="#7B42BC" d="M9.6 14.7 14.8 17.7v5.5l-5.2-3v-5.5Z" />
        </svg>
    ),
    Cloudflare: (props) => (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
            <path
                fill="#F38020"
                d="M16.9 15.8c.2-.6.1-1.2-.3-1.6-.4-.4-1-.6-1.7-.6l-7.2-.1c-.2 0-.3-.1-.4-.2-.1-.1-.1-.3 0-.4.1-.2.3-.4.5-.4l7.3-.1c.9 0 1.8-.7 2.2-1.6l.4-1c0-.1 0-.2 0-.3-.5-2-2.3-3.5-4.4-3.5-2 0-3.7 1.3-4.3 3.1-.4-.3-.9-.5-1.5-.4-1 .1-1.8.9-1.9 1.9v.5C3.9 11.4 2.5 12.8 2.5 14.6c0 1.8 1.5 3.3 3.4 3.3h10.4c.3 0 .5-.2.6-.5v-1.6Z"
            />
            <path
                fill="#FAAE40"
                d="M18.3 11.3h-.5l-.1.1-.4 1.3c-.2.6-.1 1.2.3 1.6.4.4 1 .6 1.7.6h1.3c.2 0 .3.1.4.2.1.1.1.3 0 .4-.1.2-.3.4-.5.4l-1.4.1c-.9 0-1.9.7-2.2 1.6l-.1.4h4.4c1.3 0 2.3-1 2.3-2.3 0-1.2-.9-2.2-2.1-2.3-.1-1.2-1.2-2.1-2.6-2.1Z"
            />
        </svg>
    ),
    Prometheus: (props) => (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
            <circle cx="12" cy="12" r="9.5" fill="#E6522C" />
            <path
                d="M12 5.4c.5 1.8-1 2.6-.3 4.3.7 1.7 2.3.9 2.6 2.8.2 1.4-.6 2.6-1.6 3.2h2.8v1.8H8.5v-1.8h2.8c-1.3-.7-2.2-2-2-3.7.2-1.8 1.6-2.3 1.4-4-.2-1.1.7-2 1.3-2.6Z"
                fill="#FFFFFF"
            />
        </svg>
    ),
    Grafana: (props) => (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
            <path
                fill="#F46800"
                d="M19.8 10.7c.2 1.3-.1 2.6-.7 3.8l1.2 1.1-.9 1.6-1.5-.6c-.9.9-2 1.6-3.3 2l.1 1.6-1.8.3-.7-1.4c-1.3.1-2.6-.2-3.8-.9l-1 1.2-1.5-1 .6-1.4c-.9-.9-1.5-2.1-1.8-3.4l-1.6.1-.3-1.8 1.5-.7c0-1.3.3-2.6 1-3.7L4.7 6.5l1-1.5 1.4.7c1-.8 2.2-1.4 3.5-1.6l-.1-1.6 1.8-.2.7 1.4c1.3 0 2.6.4 3.7 1.1l1.1-1.2 1.4 1.1-.7 1.4c.8 1 1.4 2.2 1.6 3.5l1.5-.1.2 1.8-1.5.4Z"
            />
            <circle cx="12" cy="12" r="4.2" fill="#FFFFFF" />
            <circle cx="12" cy="12" r="2.1" fill="#F46800" />
        </svg>
    ),
    GitLab: (props) => (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
            <path fill="#E24329" d="M12 20.8 15.6 9.8H8.4L12 20.8Z" />
            <path fill="#FC6D26" d="M12 20.8 8.4 9.8H3.3L12 20.8Z" />
            <path fill="#FCA326" d="M3.3 9.8 2.2 13.2c-.1.3 0 .7.3.9L12 20.8 3.3 9.8Z" />
            <path fill="#E24329" d="M3.3 9.8h5.1L6.2 3.1c-.1-.3-.6-.3-.7 0L3.3 9.8Z" />
            <path fill="#FC6D26" d="M12 20.8 15.6 9.8h5.1L12 20.8Z" />
            <path fill="#FCA326" d="M20.7 9.8l1.1 3.4c.1.3 0 .7-.3.9L12 20.8l8.7-11Z" />
            <path fill="#E24329" d="M20.7 9.8h-5.1l2.2-6.7c.1-.3.6-.3.7 0l2.2 6.7Z" />
        </svg>
    ),
    ArgoCD: (props) => (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
            <circle cx="12" cy="12" r="9.5" fill="#EF7B4D" />
            <path
                d="M7.5 11a4.8 4.8 0 0 1 8.4-2.1M16.5 13a4.8 4.8 0 0 1-8.4 2.1"
                stroke="#FFFFFF"
                strokeWidth="1.9"
                strokeLinecap="round"
                fill="none"
            />
            <polygon points="16.8,6.6 17,10.2 13.8,9" fill="#FFFFFF" />
            <polygon points="7.2,17.4 7,13.8 10.2,15" fill="#FFFFFF" />
        </svg>
    ),
    Ansible: (props) => (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
            <circle cx="12" cy="12" r="9.5" fill="#18181B" />
            <path
                d="M12.2 6.2 7.5 17.5h1.9l1.3-3.2 4.9 3.6c.4.3.9 0 .9-.5V17l-4.3-10.8Zm-.3 3.7 2.2 5.4-3.1-2.3.9-3.1Z"
                fill="#FFFFFF"
            />
        </svg>
    ),
    Vault: (props) => (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
            <path fill="#111827" d="M3 4h18l-9 16.5L3 4Z" />
            <circle cx="12" cy="8.5" r="1.1" fill="#FFD814" />
            <circle cx="9.8" cy="10.2" r="1.1" fill="#FFFFFF" />
            <circle cx="14.2" cy="10.2" r="1.1" fill="#FFFFFF" />
            <circle cx="12" cy="12" r="1.1" fill="#FFD814" />
        </svg>
    ),
    Datadog: (props) => (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
            <rect x="2.5" y="2.5" width="19" height="19" rx="5" fill="#632CA6" />
            <path
                d="M6.2 13h2.4l1.5-4 2.4 6.5 1.8-4.5 1.3 2h2.2"
                stroke="#FFFFFF"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
            />
        </svg>
    ),
    Jira: (props) => (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
            <path fill="#2684FF" d="M11.6 3.2 4.2 10.6a1.1 1.1 0 0 0 0 1.6l4.1 4.1 8.8-8.8-3.9-4.3c-.4-.4-1.2-.4-1.6 0Z" />
            <path fill="#0052CC" d="m12.4 20.8 7.4-7.4a1.1 1.1 0 0 0 0-1.6l-4.1-4.1-8.8 8.8 3.9 4.3c.4.4 1.2.4 1.6 0Z" />
        </svg>
    ),
    Confluence: (props) => (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
            <path
                fill="#0052CC"
                d="M4.3 15.8c-.3.5-.1 1.1.4 1.4l4.1 2.2c.5.3 1.2.1 1.5-.4 1.3-2.3 2.8-2.2 5.4-1l4 1.9c.5.2 1.1 0 1.4-.5l1.3-2.9c.2-.5 0-1.1-.5-1.3l-4.1-1.9c-5-2.3-9.3-2.2-12.5 2.5Z"
            />
            <path
                fill="#2684FF"
                d="M19.7 8.2c.3-.5.1-1.1-.4-1.4L15.2 4.6c-.5-.3-1.2-.1-1.5.4-1.3 2.3-2.8 2.2-5.4 1L4.3 4.1c-.5-.2-1.1 0-1.4.5L1.6 7.5c-.2.5 0 1.1.5 1.3l4.1 1.9c5 2.3 9.3 2.2 12.5-2.5Z"
            />
        </svg>
    ),
    Miro: (props) => (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
            <rect x="2.5" y="2.5" width="19" height="19" rx="4.5" fill="#FFD02F" />
            <path
                fill="#050038"
                d="M16.2 6.5h-2.1l2.2 3.7-4-3.7H10.2l2.2 4.4-4-4.4H6.3l2.2 5.2-2.2 6h2.1l2.2-5.3 1.7 5.3h2.1l2.2-6.1 1.7 6.1h2.1L16.2 6.5Z"
            />
        </svg>
    ),
    Snowflake: (props) => (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
            <path
                d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9M9.5 4.8 12 7.2l2.5-2.4M9.5 19.2 12 16.8l2.5 2.4M5 10.6l3-.9-.8-3M19 13.4l-3 .9.8 3M19 10.6l-3-.9.8-3M5 13.4l3 .9-.8 3"
                stroke="#29B5E8"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
            />
        </svg>
    ),
    Salesforce: (props) => (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
            <path
                fill="#00A1E0"
                d="M10.1 6.3a4.1 4.1 0 0 1 7 1.3 3.4 3.4 0 0 1 4.4 3.3 3.4 3.4 0 0 1-3 3.4 3.2 3.2 0 0 1-3 3.2 3.3 3.3 0 0 1-2-.7 3.6 3.6 0 0 1-6-.4A3.7 3.7 0 0 1 3 12.8a3.7 3.7 0 0 1 3.5-3.7 4 4 0 0 1 3.6-2.8Z"
            />
        </svg>
    ),
    SAP: (props) => (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
            <path fill="#0070F2" d="M3 5.5h18L13.8 18.5H3V5.5Z" />
            <text
                x="9.8"
                y="14.6"
                textAnchor="middle"
                fill="#FFFFFF"
                fontWeight="800"
                fontSize="6.6"
                fontFamily="sans-serif"
            >
                SAP
            </text>
        </svg>
    ),
    Okta: (props) => (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
            <path
                fill="#007DC1"
                d="M12 3.2a8.8 8.8 0 1 0 8.8 8.8A8.8 8.8 0 0 0 12 3.2Zm0 13.1a4.3 4.3 0 1 1 4.3-4.3 4.3 4.3 0 0 1-4.3 4.3Z"
            />
        </svg>
    ),
};

function PinwheelLeaves({ fill, fades = false, stroke }) {
    return (
        <>
            {LEAF_TURNS.map((turn, i) => (
                <path
                    key={turn}
                    d={LEAF_PATH}
                    transform={`rotate(${turn}) translate(-25 -25)`}
                    fill={fill}
                    stroke={stroke}
                    strokeWidth={stroke ? 0.6 : undefined}
                    opacity={fades ? LEAF_OPACITY[i] : 1}
                />
            ))}
        </>
    );
}

function FaceMark({ slab, side, u, v, w, h, fill, glow, blurSmId }) {
    const [x, y] = facePoint(slab, side, u, v);
    return (
        <g transform={`translate(${x.toFixed(2)} ${y.toFixed(2)}) matrix(${FACE_MATRIX[side]} 0 0)`}>
            {glow && (
                <rect
                    x={-w / 2 - 2}
                    y={-h / 2 - 3}
                    width={w + 4}
                    height={h + 6}
                    rx={h}
                    fill={fill}
                    filter={`url(#${blurSmId})`}
                    opacity="0.75"
                />
            )}
            <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill={fill} />
        </g>
    );
}

function PanelLine({ slab, side, v, from = 0.14, to = 0.86 }) {
    const [x1, y1] = facePoint(slab, side, from, v);
    const [x2, y2] = facePoint(slab, side, to, v);
    return (
        <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#94a3b8" strokeWidth="0.9" opacity="0.55" />
    );
}

function Fastener({ slab, x, y, prefix }) {
    const [px, py] = projectIso(x, y, CX, slab.top);
    return (
        <g transform={`translate(${px.toFixed(2)} ${py.toFixed(2)}) matrix(${FACE_MATRIX.top} 0 0)`}>
            <circle r="6.5" fill={`url(#${prefix}-hole)`} stroke="#cbd5e1" strokeWidth="1" />
        </g>
    );
}

function SlabBody({ slab, prefix }) {
    return (
        <g>
            <path d={bodyPath(slab)} fill={`url(#${prefix}-side)`} />
            <path d={bodyPath(slab)} fill={`url(#${prefix}-side-shade)`} />
            <path d={bodyPath(slab)} fill="none" stroke="#cbd5e1" strokeWidth="1" opacity="0.85" />
        </g>
    );
}

function SlabTop({ slab, groove, prefix }) {
    return (
        <g>
            <path d={topPath(slab)} fill={`url(#${prefix}-bevel)`} stroke="#dbe2ef" strokeWidth="1" />
            <path d={topPath(slab, 4.5)} fill={`url(#${prefix}-top)`} stroke="#fff" strokeWidth="1" />
            {groove !== undefined && (
                <path d={topPath(slab, groove)} fill="none" stroke="#cbd5e1" strokeWidth="1.2" />
            )}
        </g>
    );
}

function CoreLogo({ x, y, prefix }) {
    const plane = (lift) =>
        `translate(${x} ${y - lift}) matrix(${FACE_MATRIX.top} 0 0) scale(${LOGO_SCALE})`;
    const top = LOGO_SIDE_COLORS.length;
    return (
        <g>
            <g transform={`${plane(0)} translate(2.4 2.4)`} opacity="0.22" filter={`url(#${prefix}-blur-sm)`}>
                <PinwheelLeaves fill="#334155" />
            </g>
            {LOGO_SIDE_COLORS.map((fill, k) => (
                <g key={fill} transform={plane(k)}>
                    <PinwheelLeaves fill={fill} />
                </g>
            ))}
            <g transform={plane(top)}>
                <rect
                    x="-27"
                    y="-27"
                    width="54"
                    height="54"
                    fill={`url(#${prefix}-logo-top)`}
                    clipPath={`url(#${prefix}-mark-clip)`}
                />
                <PinwheelLeaves fill="none" stroke="#bae6fd" />
            </g>
        </g>
    );
}

function CoreDefs({ prefix }) {
    return (
        <defs>
            <linearGradient id={`${prefix}-side`} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#f1f5f9" />
                <stop offset="0.46" stopColor="#e2e8f0" />
                <stop offset="0.5" stopColor="#cbd5e1" />
                <stop offset="1" stopColor="#dce5f2" />
            </linearGradient>
            <linearGradient id={`${prefix}-side-shade`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0.45" stopColor="#475569" stopOpacity="0" />
                <stop offset="1" stopColor="#334155" stopOpacity="0.16" />
            </linearGradient>
            <linearGradient id={`${prefix}-bevel`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#ffffff" />
                <stop offset="1" stopColor="#e2e8f0" />
            </linearGradient>
            <linearGradient id={`${prefix}-top`} x1="0.1" y1="0" x2="0.9" y2="1">
                <stop offset="0" stopColor="#ffffff" />
                <stop offset="1" stopColor="#eef4fc" />
            </linearGradient>
            <linearGradient id={`${prefix}-inlay`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#e8f0fb" />
                <stop offset="1" stopColor="#ffffff" />
            </linearGradient>
            <linearGradient id={`${prefix}-seam`} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#7dd3fc" />
                <stop offset="0.5" stopColor={SEAM_MAIN} />
                <stop offset="1" stopColor="#38bdf8" />
            </linearGradient>
            <linearGradient id={`${prefix}-slot`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#334155" />
                <stop offset="1" stopColor="#64748b" />
            </linearGradient>
            <linearGradient id={`${prefix}-logo-top`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#57d2f4" />
                <stop offset="0.55" stopColor="#1d6fe0" />
                <stop offset="1" stopColor="#0b4da2" />
            </linearGradient>
            <clipPath id={`${prefix}-mark-clip`}>
                <PinwheelLeaves fill="#000" />
            </clipPath>
            <radialGradient id={`${prefix}-hole`} cx="0.5" cy="0.4" r="0.7">
                <stop offset="0" stopColor="#cbd5e1" />
                <stop offset="1" stopColor="#f1f5f9" />
            </radialGradient>
            <filter id={`${prefix}-blur-sm`} x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="3.5" />
            </filter>
            <filter id={`${prefix}-blur-glow`} x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="9" />
            </filter>
            <filter id={`${prefix}-blur-spill`} x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="18" />
            </filter>
        </defs>
    );
}

function CoreObject({ prefix, ...props }) {
    const seam = {
        half: MID.half - 2,
        radius: MID.radius - 2,
        top: MID.top + MID.depth - 1,
        depth: SEAM_GAP + 1,
    };
    const spillDy = BASE.top - MID.top;
    return (
        <svg viewBox="0 0 1000 1000" role="img" aria-label="Artlysoft web engineering core" {...props}>
            <CoreDefs prefix={prefix} />
            <SlabBody slab={BASE} prefix={prefix} />
            <SlabTop slab={BASE} groove={10} prefix={prefix} />
            <PanelLine slab={BASE} side="left" v={0.3} />
            <PanelLine slab={BASE} side="right" v={0.3} />
            <FaceMark slab={BASE} side="right" u={0.5} v={0.62} w={4.5} h={4.5} fill={`url(#${prefix}-slot)`} blurSmId={`${prefix}-blur-sm`} />
            <FaceMark slab={BASE} side="right" u={0.58} v={0.62} w={4.5} h={4.5} fill={`url(#${prefix}-slot)`} blurSmId={`${prefix}-blur-sm`} />
            <FaceMark slab={BASE} side="right" u={0.66} v={0.62} w={4.5} h={4.5} fill={`url(#${prefix}-slot)`} blurSmId={`${prefix}-blur-sm`} />
            <FaceMark slab={BASE} side="left" u={0.32} v={0.62} w={4.5} h={4.5} fill={`url(#${prefix}-slot)`} blurSmId={`${prefix}-blur-sm`} />
            <FaceMark slab={BASE} side="left" u={0.4} v={0.62} w={4.5} h={4.5} fill={`url(#${prefix}-slot)`} blurSmId={`${prefix}-blur-sm`} />

            <g className="artly-whero-seam-pulse">
                <path
                    d={topPath(MID, 4, CX, spillDy)}
                    fill={ACCENT}
                    opacity="0.24"
                    filter={`url(#${prefix}-blur-spill)`}
                />
                <path
                    d={bodyPath(seam)}
                    fill={ACCENT}
                    opacity="0.6"
                    filter={`url(#${prefix}-blur-glow)`}
                />
            </g>
            <path d={bodyPath(seam)} fill={`url(#${prefix}-seam)`} />

            <SlabBody slab={MID} prefix={prefix} />
            <SlabTop slab={MID} groove={11} prefix={prefix} />
            <PanelLine slab={MID} side="left" v={0.78} />
            <PanelLine slab={MID} side="right" v={0.78} />
            <FaceMark slab={MID} side="left" u={0.62} v={0.42} w={34} h={7.5} fill={`url(#${prefix}-slot)`} blurSmId={`${prefix}-blur-sm`} />
            <FaceMark slab={MID} side="left" u={0.34} v={0.42} w={5} h={5} fill={`url(#${prefix}-slot)`} blurSmId={`${prefix}-blur-sm`} />
            <FaceMark slab={MID} side="left" u={0.42} v={0.42} w={5} h={5} fill={`url(#${prefix}-slot)`} blurSmId={`${prefix}-blur-sm`} />
            <FaceMark slab={MID} side="right" u={0.44} v={0.42} w={5} h={5} fill={`url(#${prefix}-slot)`} blurSmId={`${prefix}-blur-sm`} />
            <FaceMark slab={MID} side="right" u={0.52} v={0.42} w={5} h={5} fill={`url(#${prefix}-slot)`} blurSmId={`${prefix}-blur-sm`} />
            <FaceMark slab={MID} side="right" u={0.68} v={0.42} w={22} h={4.5} fill={`url(#${prefix}-slot)`} blurSmId={`${prefix}-blur-sm`} />
            <g className="artly-whero-seam-pulse">
                <FaceMark slab={MID} side="left" u={0.2} v={0.42} w={7} h={2.6} fill={ACCENT} glow blurSmId={`${prefix}-blur-sm`} />
            </g>

            <Fastener slab={MID} x={0} y={-MID.half + 28} prefix={prefix} />
            <Fastener slab={MID} x={-MID.half + 28} y={0} prefix={prefix} />
            <Fastener slab={MID} x={MID.half - 28} y={0} prefix={prefix} />
            <Fastener slab={MID} x={0} y={MID.half - 28} prefix={prefix} />

            <SlabBody slab={CAP} prefix={prefix} />
            <SlabTop slab={CAP} prefix={prefix} />
            <path d={topPath(CAP, 19)} fill={`url(#${prefix}-inlay)`} stroke="#cbd5e1" strokeWidth="1.2" />
            <path d={topPath(CAP, 20.5)} fill="none" stroke="#fff" strokeWidth="1" opacity="0.9" />

            <CoreLogo x={CX} y={CAP.top} prefix={prefix} />
        </svg>
    );
}

function Plate({ index, progress, prefix, children }) {
    const y = useTransform(progress, (v) => plateY(index, v));
    const scale = useTransform(progress, (v) => plateScale(index, v));
    const apart = useTransform(progress, (v) => plateProgress(index, v));
    const shadow = useTransform(apart, (v) => v * 0.16);
    const slab = PLATE_SLABS[index];
    const skirt = SKIRT[index];

    return (
        <m.g style={{ y, scale }}>
            {index > 0 && (
                <m.path
                    d={topPath(slab, -6, CX, slab.depth + 34)}
                    fill="#334155"
                    filter={`url(#${prefix}-blur-spill)`}
                    style={{ opacity: shadow }}
                />
            )}
            {skirt > 0 && (
                <m.g style={{ opacity: apart }}>
                    <SlabBody
                        slab={{ ...slab, top: slab.top + slab.depth - 1, depth: skirt + 1 }}
                        prefix={prefix}
                    />
                </m.g>
            )}
            {children}
        </m.g>
    );
}

function PlateNumber({ slab, n, main = false }) {
    const k = slab.half * 0.56;
    const [x, y] = projectIso(k, k, CX, slab.top);
    const plane = `matrix(${FACE_MATRIX.top} 0 0) rotate(-45)`;
    const label = String(n).padStart(2, "0");
    return (
        <g transform={`translate(${x.toFixed(2)} ${y.toFixed(2)})`} aria-hidden="true">
            <text
                textAnchor="middle"
                dominantBaseline="central"
                fontSize={25}
                fontWeight={500}
                letterSpacing={2.5}
                transform={`translate(0 0.9) ${plane}`}
                fill="#FFFFFF"
                opacity="0.95"
            >
                {label}
            </text>
            <text
                textAnchor="middle"
                dominantBaseline="central"
                fontSize={25}
                fontWeight={500}
                letterSpacing={2.5}
                transform={plane}
                fill={main ? "#0b4da2" : "#94a3b8"}
            >
                {label}
            </text>
        </g>
    );
}

function AiEmphasis({ progress, prefix }) {
    const on = useTransform(progress, (v) => clamp01((v - 0.5) / 0.4));
    const rim = useTransform(on, (v) => v * 0.9);
    const halo = useTransform(on, (v) => v * 0.55);
    const spill = useTransform(halo, (v) => v * 0.35);

    return (
        <g transform={`translate(${CX} ${MID.top}) matrix(${FACE_MATRIX.top} 0 0)`}>
            <m.circle r="86" fill={ACCENT} filter={`url(#${prefix}-blur-spill)`} style={{ opacity: spill }} />
            <m.circle r="56" fill="none" stroke={SEAM_MAIN} strokeWidth="1.4" style={{ opacity: rim }} />
            <m.circle
                r="38"
                fill="none"
                stroke={ACCENT}
                strokeWidth="1"
                strokeDasharray="3 6"
                style={{ opacity: halo }}
            />
            <m.circle r="9" fill={SEAM_MAIN} style={{ opacity: rim }} />
        </g>
    );
}

function ExplodedCore({ progress, prefix, ...props }) {
    const strongGlow = useTransform(progress, (v) => clamp01((v - 0.4) / 0.5) * 0.6);
    const seam = {
        half: MID.half - 2,
        radius: MID.radius - 2,
        top: MID.top + MID.depth - 1,
        depth: SEAM_GAP + 1,
    };
    const renderInlay = (slab) => (
        <>
            <path d={topPath(slab, 19)} fill={`url(#${prefix}-inlay)`} stroke="#cbd5e1" strokeWidth="1.2" />
            <path d={topPath(slab, 20.5)} fill="none" stroke="#fff" strokeWidth="1" opacity="0.9" />
        </>
    );

    return (
        <svg viewBox="0 0 1000 1000" aria-hidden="true" {...props}>
            <CoreDefs prefix={prefix} />
            <Plate index={0} progress={progress} prefix={prefix}>
                <SlabBody slab={PLATE_SLABS[0]} prefix={prefix} />
                <SlabTop slab={PLATE_SLABS[0]} groove={10} prefix={prefix} />
                <PlateNumber slab={PLATE_SLABS[0]} n={1} />
                <FaceMark slab={BASE} side="right" u={0.5} v={0.62} w={4.5} h={4.5} fill={`url(#${prefix}-slot)`} blurSmId={`${prefix}-blur-sm`} />
                <FaceMark slab={BASE} side="right" u={0.58} v={0.62} w={4.5} h={4.5} fill={`url(#${prefix}-slot)`} blurSmId={`${prefix}-blur-sm`} />
                <FaceMark slab={BASE} side="right" u={0.66} v={0.62} w={4.5} h={4.5} fill={`url(#${prefix}-slot)`} blurSmId={`${prefix}-blur-sm`} />
                <FaceMark slab={BASE} side="left" u={0.32} v={0.62} w={4.5} h={4.5} fill={`url(#${prefix}-slot)`} blurSmId={`${prefix}-blur-sm`} />
                <FaceMark slab={BASE} side="left" u={0.4} v={0.62} w={4.5} h={4.5} fill={`url(#${prefix}-slot)`} blurSmId={`${prefix}-blur-sm`} />
            </Plate>

            <Plate index={1} progress={progress} prefix={prefix}>
                <SlabBody slab={PLATE_SLABS[1]} prefix={prefix} />
                <SlabTop slab={PLATE_SLABS[1]} groove={10} prefix={prefix} />
                <PlateNumber slab={PLATE_SLABS[1]} n={2} />
                <PanelLine slab={BASE} side="left" v={0.3} />
                <PanelLine slab={BASE} side="right" v={0.3} />
            </Plate>

            <Plate index={AI_PLATE} progress={progress} prefix={prefix}>
                <g className="artly-whero-seam-pulse">
                    <path
                        d={topPath(MID, 4, CX, BASE.top - MID.top)}
                        fill={ACCENT}
                        opacity="0.24"
                        filter={`url(#${prefix}-blur-spill)`}
                    />
                    <path d={bodyPath(seam)} fill={ACCENT} opacity="0.6" filter={`url(#${prefix}-blur-glow)`} />
                </g>
                <m.path
                    d={bodyPath(seam)}
                    fill={ACCENT}
                    filter={`url(#${prefix}-blur-glow)`}
                    style={{ opacity: strongGlow }}
                />
                <path d={bodyPath(seam)} fill={`url(#${prefix}-seam)`} />
                <SlabBody slab={MID} prefix={prefix} />
                <SlabTop slab={MID} groove={11} prefix={prefix} />
                <PlateNumber slab={MID} n={3} main />
                <PanelLine slab={MID} side="left" v={0.78} />
                <PanelLine slab={MID} side="right" v={0.78} />
                <FaceMark slab={MID} side="left" u={0.62} v={0.42} w={34} h={7.5} fill={`url(#${prefix}-slot)`} blurSmId={`${prefix}-blur-sm`} />
                <FaceMark slab={MID} side="left" u={0.34} v={0.42} w={5} h={5} fill={`url(#${prefix}-slot)`} blurSmId={`${prefix}-blur-sm`} />
                <FaceMark slab={MID} side="left" u={0.42} v={0.42} w={5} h={5} fill={`url(#${prefix}-slot)`} blurSmId={`${prefix}-blur-sm`} />
                <FaceMark slab={MID} side="right" u={0.44} v={0.42} w={5} h={5} fill={`url(#${prefix}-slot)`} blurSmId={`${prefix}-blur-sm`} />
                <FaceMark slab={MID} side="right" u={0.52} v={0.42} w={5} h={5} fill={`url(#${prefix}-slot)`} blurSmId={`${prefix}-blur-sm`} />
                <FaceMark slab={MID} side="right" u={0.68} v={0.42} w={22} h={4.5} fill={`url(#${prefix}-slot)`} blurSmId={`${prefix}-blur-sm`} />
                <g className="artly-whero-seam-pulse">
                    <FaceMark slab={MID} side="left" u={0.2} v={0.42} w={7} h={2.6} fill={ACCENT} glow blurSmId={`${prefix}-blur-sm`} />
                </g>
                <Fastener slab={MID} x={0} y={-MID.half + 28} prefix={prefix} />
                <Fastener slab={MID} x={-MID.half + 28} y={0} prefix={prefix} />
                <Fastener slab={MID} x={MID.half - 28} y={0} prefix={prefix} />
                <Fastener slab={MID} x={0} y={MID.half - 28} prefix={prefix} />
                <AiEmphasis progress={progress} prefix={prefix} />
            </Plate>

            <Plate index={3} progress={progress} prefix={prefix}>
                <SlabBody slab={PLATE_SLABS[3]} prefix={prefix} />
                <SlabTop slab={PLATE_SLABS[3]} prefix={prefix} />
                {renderInlay(PLATE_SLABS[3])}
                <PlateNumber slab={PLATE_SLABS[3]} n={4} />
            </Plate>

            <Plate index={4} progress={progress} prefix={prefix}>
                <SlabBody slab={PLATE_SLABS[4]} prefix={prefix} />
                <SlabTop slab={PLATE_SLABS[4]} prefix={prefix} />
                {renderInlay(CAP)}
                <CoreLogo x={CX} y={CAP.top} prefix={prefix} />
            </Plate>
        </svg>
    );
}

function CoreShadow(props) {
    const uid = useId().replace(/[^\w-]/g, "");
    const floor = { ...BASE, top: BASE.top + BASE.depth + 30 };
    return (
        <svg viewBox="0 0 1000 1000" aria-hidden="true" {...props}>
            <defs>
                <filter id={`${uid}-lg`} x="-30%" y="-30%" width="160%" height="160%">
                    <feGaussianBlur stdDeviation="26" />
                </filter>
                <filter id={`${uid}-md`} x="-30%" y="-30%" width="160%" height="160%">
                    <feGaussianBlur stdDeviation="9" />
                </filter>
            </defs>
            <path d={topPath(floor, -14)} fill="#64748b" opacity="0.2" filter={`url(#${uid}-lg)`} />
            <path d={topPath(floor, 6)} fill="#334155" opacity="0.22" filter={`url(#${uid}-md)`} />
        </svg>
    );
}

function DepthBackdrop(props) {
    const uid = useId().replace(/[^\w-]/g, "");
    return (
        <svg viewBox="0 0 1000 1000" aria-hidden="true" {...props}>
            <defs>
                <linearGradient id={`${uid}-glass`} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#fff" stopOpacity="0.7" />
                    <stop offset="1" stopColor="#fff" stopOpacity="0.12" />
                </linearGradient>
            </defs>
            <g fill={`url(#${uid}-glass)`} stroke="#cbd5e1" strokeWidth="1" opacity="0.45">
                <rect width="290" height="250" rx="22" transform="matrix(0.866 -0.5 0 1 232 300)" />
                <rect width="290" height="250" rx="22" transform="matrix(0.866 0.5 0 1 520 150)" />
            </g>
            <g fill="#fff" stroke="#cbd5e1" strokeWidth="1">
                {BACKDROP_NODES.map(([x, y], i) => (
                    <circle key={`${x}-${y}`} cx={x} cy={y} r={i % 3 === 0 ? 4 : 3} opacity="0.85" />
                ))}
            </g>
        </svg>
    );
}

function TechnicalBackdrop(props) {
    const uid = useId().replace(/[^\w-]/g, "");
    return (
        <svg viewBox="0 0 1000 1000" aria-hidden="true" {...props}>
            <defs>
                <linearGradient id={`${uid}-v`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#94a3b8" stopOpacity="0" />
                    <stop offset="0.5" stopColor="#94a3b8" stopOpacity="0.45" />
                    <stop offset="1" stopColor="#94a3b8" stopOpacity="0" />
                </linearGradient>
                <linearGradient id={`${uid}-h`} x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0" stopColor="#94a3b8" stopOpacity="0" />
                    <stop offset="0.5" stopColor="#94a3b8" stopOpacity="0.7" />
                    <stop offset="1" stopColor="#94a3b8" stopOpacity="0" />
                </linearGradient>
            </defs>
            <rect x={CX - 0.5} y="110" width="1" height="780" fill={`url(#${uid}-v)`} />
            <rect x="70" y={CY - 0.5} width="860" height="1" fill={`url(#${uid}-h)`} />
            <g fill="#94a3b8">
                {TECHNICAL_DOTS.map(([x, y, r], i) => (
                    <circle key={`${x}-${y}`} cx={x} cy={y} r={r} opacity={0.35 + (i % 4) * 0.12} />
                ))}
            </g>
            <g stroke="#94a3b8" strokeWidth="1" opacity="0.5">
                {[
                    [212, 292],
                    [790, 690],
                    [860, 430],
                    [150, 560],
                ].map(([x, y]) => (
                    <path key={`${x}-${y}`} d={`M${x - 5} ${y}h10M${x} ${y - 5}v10`} />
                ))}
            </g>
        </svg>
    );
}

function OrbitalSystem(props) {
    return (
        <svg viewBox="0 0 1000 1000" aria-hidden="true" {...props}>
            <g fill="none" stroke="rgba(11, 77, 162, 0.22)" strokeWidth="1">
                <ellipse cx={CX} cy={CY} rx={RING_RX[0]} ry={RING_RX[0] * RING_FLATTEN} opacity="0.85" />
                <ellipse cx={CX} cy={CY} rx={RING_RX[1]} ry={RING_RX[1] * RING_FLATTEN} opacity="0.65" />
            </g>
        </svg>
    );
}

function Particles({ half, animate: shouldAnimate, paused = false, ...props }) {
    const uid = useId().replace(/[^\w-]/g, "");
    const ref = useRef(null);
    const clipId = `${uid}-clip-${half}`;

    useEffect(() => {
        const svg = ref.current;
        if (!svg) return;
        if (paused && typeof svg.pauseAnimations === "function") svg.pauseAnimations();
        else if (!paused && typeof svg.unpauseAnimations === "function") svg.unpauseAnimations();
    }, [paused]);

    return (
        <svg ref={ref} viewBox="0 0 1000 1000" aria-hidden="true" {...props}>
            <defs>
                <clipPath id={clipId}>
                    {half === "back" ? (
                        <rect x="-200" y="-200" width="1400" height={CY + 200} />
                    ) : (
                        <rect x="-200" y={CY} width="1400" height="700" />
                    )}
                </clipPath>
                <linearGradient id={`${uid}-body`} x1="0.15" y1="0.1" x2="0.85" y2="0.95">
                    <stop offset="0" stopColor="#e0f2fe" stopOpacity="0.95" />
                    <stop offset="0.5" stopColor="#38bdf8" stopOpacity="0.9" />
                    <stop offset="1" stopColor="#0b4da2" stopOpacity="0.95" />
                </linearGradient>
                <radialGradient id={`${uid}-refract`} cx="0.6" cy="0.78" r="0.45">
                    <stop offset="0" stopColor="#f0f9ff" stopOpacity="0.85" />
                    <stop offset="1" stopColor="#f0f9ff" stopOpacity="0" />
                </radialGradient>
                <linearGradient id={`${uid}-rim`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.95" />
                    <stop offset="1" stopColor="#0b4da2" stopOpacity="0.55" />
                </linearGradient>
                <radialGradient id={`${uid}-halo`} cx="0.5" cy="0.5" r="0.5">
                    <stop offset="0.5" stopColor="#0ea5e9" stopOpacity="0.16" />
                    <stop offset="1" stopColor="#0ea5e9" stopOpacity="0" />
                </radialGradient>
                <filter id={`${uid}-shadow`} x="-80%" y="-80%" width="260%" height="260%">
                    <feDropShadow dx="0" dy="2.5" stdDeviation="2.5" floodColor="#0b4da2" floodOpacity="0.28" />
                </filter>
            </defs>

            <g clipPath={`url(#${clipId})`}>
                {ORBIT_NODES.map((node) => {
                    const rx = RING_RX[node.ring];
                    const [x, y] = ringPoint(rx, node.angle);
                    const dur = HERO_MOTION.orbitSeconds[node.ring];
                    const reverse = node.ring === 1;
                    const start = node.angle / 360;
                    const begin = -dur * (reverse ? 1 - start : start);

                    return (
                        <g
                            key={`${node.ring}-${node.angle}`}
                            transform={
                                shouldAnimate
                                    ? undefined
                                    : `translate(${x.toFixed(1)} ${y.toFixed(1)})`
                            }
                        >
                            <g filter={`url(#${uid}-shadow)`}>
                                <circle r={node.size * 1.55} fill={`url(#${uid}-halo)`} />
                                <circle r={node.size} fill={`url(#${uid}-body)`} />
                                <circle r={node.size} fill={`url(#${uid}-refract)`} />
                                <circle
                                    r={node.size - 0.5}
                                    fill="none"
                                    stroke={`url(#${uid}-rim)`}
                                    strokeWidth="1"
                                />
                                <ellipse
                                    cx={-node.size * 0.32}
                                    cy={-node.size * 0.4}
                                    rx={node.size * 0.36}
                                    ry={node.size * 0.2}
                                    transform={`rotate(-30 ${-node.size * 0.32} ${-node.size * 0.4})`}
                                    fill="#FFFFFF"
                                    opacity="0.95"
                                />
                            </g>
                            {shouldAnimate && (
                                <animateMotion
                                    dur={`${dur}s`}
                                    begin={`${begin}s`}
                                    repeatCount="indefinite"
                                    path={ringPath(rx)}
                                    {...(reverse && {
                                        keyPoints: "1;0",
                                        keyTimes: "0;1",
                                        calcMode: "linear",
                                    })}
                                />
                            )}
                        </g>
                    );
                })}
            </g>
        </svg>
    );
}

function AppLogos({ stage, tiles }) {
    return (
        <div className={`artly-whero-stage-apps ${tiles ? "is-tiles" : ""}`}>
            {stage.apps.map((app) => {
                const Logo = APP_LOGOS[app];
                return tiles ? (
                    <span key={app} className="artly-whero-app-tile" title={app}>
                        <Logo className="artly-whero-app-svg is-tile" />
                    </span>
                ) : (
                    <Logo key={app} className="artly-whero-app-svg" />
                );
            })}
            <span className="visually-hidden">Works with {stage.apps.join(", ")}</span>
        </div>
    );
}

function StageCardBody({ stage, index }) {
    const main = isMainStage(stage);
    const Icon = stage.icon ? STAGE_ICONS[stage.icon] : null;

    return (
        <div className={`artly-whero-card-grid ${main ? "is-main" : ""}`}>
            <span className="artly-whero-card-num">{String(index + 1).padStart(2, "0")}</span>
            <div className={`artly-whero-card-head ${main ? "is-span" : ""}`}>
                <p className="artly-whero-card-title">{stage.title}</p>
                {main && <span className="artly-whero-main-tag">Core layer</span>}
            </div>

            {Icon && (
                <span className="artly-whero-card-icon-wrap">
                    <Icon className="artly-whero-card-icon" strokeWidth={1.7} aria-hidden="true" />
                </span>
            )}
            <div className={`artly-whero-card-items-wrap ${main ? "is-span" : ""}`}>
                <p className="artly-whero-card-items">{stage.items.join(" · ")}</p>
                {main && (
                    <div className="artly-whero-main-logos">
                        <AppLogos stage={stage} tiles />
                    </div>
                )}
            </div>

            {!main && (
                <div className="artly-whero-card-logos-col">
                    <AppLogos stage={stage} tiles={false} />
                </div>
            )}
        </div>
    );
}

function StageCard({ stage, index, progress, open, lit, onHover }) {
    const opacity = useTransform(progress, [0.35, 0.9], [0, 1]);
    const dir = stage.side === "left" ? -1 : 1;
    const x = useTransform(
        progress,
        [0, 1],
        [-dir * STAGE_CARDS.restInset, dir * STAGE_CARDS.outward]
    );
    const { edge, width } = STAGE_CARDS[stage.side];
    const left = stage.side === "left" ? edge : 100 - edge - width;

    return (
        <li
            style={{
                top: `${(cornerY(index) / ARTBOARD) * 100}%`,
                left: `${left}%`,
                width: `${width}%`,
            }}
            className="artly-whero-stage-li"
        >
            <m.div
                style={{ opacity, x }}
                onPointerEnter={(e) => {
                    if (e.pointerType === "mouse") onHover(index);
                }}
                onPointerLeave={() => onHover(null)}
                className={`artly-whero-stage-card ${open ? "is-open" : ""} ${lit ? "is-lit" : ""}`}
            >
                <StageCardBody stage={stage} index={index} />
            </m.div>
        </li>
    );
}

function StageConnector({ plate, card, y, side, index, main, lit, active, progress }) {
    const show = useTransform(progress, [0.55, 0.9], [0, 1]);
    const t = useMotionValue(0);
    const ends = lineEnds(plate, card, side);

    const beadX = useTransform(t, (k) => ends.nodeX + (ends.plateX - ends.nodeX) * k);
    const beadOpacity = useTransform([t, show], ([k, s]) => s * Math.sin(Math.PI * k));

    useEffect(() => {
        if (!active) return;
        const controls = animate(t, [0, 1], {
            duration: STAGE_CARDS.beadSeconds,
            ease: "easeInOut",
            repeat: Infinity,
            repeatDelay: 1.4,
            delay: 0.5 + index * 0.25,
        });
        return () => {
            controls.stop();
            t.set(0);
        };
    }, [active, index, t]);

    return (
        <m.svg
            aria-hidden="true"
            viewBox={`0 0 ${ARTBOARD} ${ARTBOARD}`}
            style={{ opacity: show }}
            className="artly-whero-connector-svg"
        >
            <line x1={ends.plateX} x2={ends.nodeX} y1={y} y2={y} stroke="#cbd5e1" strokeWidth="1" />
            <m.line
                x1={ends.plateX}
                x2={ends.nodeX}
                y1={y}
                y2={y}
                stroke={ACCENT}
                strokeWidth="1.2"
                initial={false}
                animate={{ opacity: lit ? 0.9 : 0 }}
                transition={{ duration: 0.25 }}
            />
            <circle cx={ends.plateX} cy={y} r="2.6" fill="#94a3b8" />
            <m.circle
                cx={ends.nodeX}
                cy={y}
                r={main ? 10 : 8}
                fill={ACCENT}
                initial={false}
                animate={{ opacity: lit || main ? 0.22 : 0.12 }}
                transition={{ duration: 0.25 }}
            />
            <circle cx={ends.nodeX} cy={y} r="3.6" fill={SEAM_MAIN} />
            <m.circle cx={beadX} cy={y} r="2.6" fill={ACCENT} style={{ opacity: beadOpacity }} />
        </m.svg>
    );
}

const subscribeToVisibility = (onChange) => {
    document.addEventListener("visibilitychange", onChange);
    return () => document.removeEventListener("visibilitychange", onChange);
};
const isPageVisible = () => !document.hidden;
const isPageVisibleOnServer = () => true;

function ParallaxLayer({ x, y, reach, children }) {
    const tx = useTransform(x, (v) => v * reach);
    const ty = useTransform(y, (v) => v * reach);
    return (
        <m.div style={{ x: tx, y: ty }} className="artly-whero-abs-layer">
            {children}
        </m.div>
    );
}

function TiltedLayer({ rotateX, rotateY, children }) {
    return (
        <div className="artly-whero-abs-layer is-persp">
            <m.div style={{ rotateX, rotateY }} className="artly-whero-abs-full">
                <div className="artly-whero-float">{children}</div>
            </m.div>
        </div>
    );
}

const MOBILE_STAGE_VARIANTS = {
    hidden: {
        opacity: 0,
        y: 18,
        scale: 0.96,
        transition: {
            duration: 0.22,
            ease: EASE,
        },
    },
    visible: (index) => ({
        opacity: 1,
        y: 0,
        scale: 1,
        transition: {
            duration: 0.42,
            delay: index * 0.16,
            ease: EASE,
        },
    }),
};

function CoreVisual({ stages, visualLabel, inspectLabel }) {
    const [open, setOpen] = useState(false);
    const [revealed, setRevealed] = useState(false);
    const pointerType = useRef("mouse");
    const [hovered, setHovered] = useState(null);
    const visualRef = useRef(null);
    const reduce = useReducedMotion() ?? false;
    const onScreen = useInView(visualRef, { initial: true, margin: "40px" });
    const pageVisible = useSyncExternalStore(
        subscribeToVisibility,
        isPageVisible,
        isPageVisibleOnServer
    );

    const px = useMotionValue(0);
    const py = useMotionValue(0);
    const x = useSpring(px, { stiffness: 55, damping: 18, mass: 0.9 });
    const y = useSpring(py, { stiffness: 55, damping: 18, mass: 0.9 });
    const rotateY = useTransform(x, (v) => v * HERO_MOTION.tiltDegrees);

    const target = useMotionValue(0);
    const progress = useSpring(target, reduce ? { duration: 0.01 } : EXPLODE.spring);
    const rotateX = useTransform(
        [y, progress],
        ([v, p]) => v * -HERO_MOTION.tiltDegrees + p * 4
    );
    const restOpacity = useTransform(progress, [0, 0.04], [1, 0]);
    const explodedOpacity = useTransform(progress, [0, 0.03], [0, 1]);
    const shadowOpacity = useTransform(progress, [0, 1], [1, 0.55]);
    const orbitOpacity = useTransform(progress, [0, 0.6], [1, HERO_MOTION.orbitOpenOpacity]);
    const hintOpacity = useTransform(progress, [0, 0.25], [1, 0]);

    const beadsPaused = open || !onScreen || !pageVisible;

    useEffect(() => {
        const updateTarget = () => {
            const isMobile = window.innerWidth < 768;
            if (!isMobile || reduce) {
                target.set(open ? 1 : 0);
                return;
            }
            if (open) {
                target.set(1);
                return;
            }
            const scrollY = window.scrollY || window.pageYOffset || 0;
            const scrollExplode = clamp01((scrollY - 16) / 240);
            target.set(scrollExplode);
        };

        let rafId = 0;
        const onScrollOrResize = () => {
            if (rafId === 0) {
                rafId = requestAnimationFrame(() => {
                    rafId = 0;
                    updateTarget();
                });
            }
        };

        updateTarget();
        window.addEventListener("scroll", onScrollOrResize, { passive: true });
        window.addEventListener("resize", onScrollOrResize, { passive: true });

        return () => {
            cancelAnimationFrame(rafId);
            window.removeEventListener("scroll", onScrollOrResize);
            window.removeEventListener("resize", onScrollOrResize);
        };
    }, [open, reduce, target]);

    useEffect(() => {
        if (reduce) return undefined;
        return progress.on("change", (latest) => {
            if (window.innerWidth >= 768) return;
            if (latest >= 0.35) {
                setRevealed(true);
            } else if (latest < 0.08) {
                setRevealed(false);
            }
        });
    }, [progress, reduce]);

    const mobileStackVisible = revealed || reduce;

    return (
        <LazyMotion features={domAnimation}>
            <>
                <div
                    ref={visualRef}
                    onPointerMove={(e) => {
                        if (reduce || e.pointerType !== "mouse") return;
                        const box = e.currentTarget.getBoundingClientRect();
                        px.set(((e.clientX - box.left) / box.width - 0.5) * 2);
                        py.set(((e.clientY - box.top) / box.height - 0.5) * 2);
                    }}
                    onPointerLeave={() => {
                        px.set(0);
                        py.set(0);
                        setOpen(false);
                    }}
                    className="artly-whero-enter artly-whero-visual"
                >
                    <div className="artly-whero-abs-full">
                        <div aria-hidden="true" className="artly-whero-halo" />

                        <div className="artly-whero-fade-edge artly-whero-abs-full">
                            <ParallaxLayer x={x} y={y} reach={-HERO_MOTION.backdropParallax}>
                                <DepthBackdrop className="artly-whero-svg-fill" />
                                <TechnicalBackdrop className="artly-whero-svg-fill" />
                            </ParallaxLayer>
                        </div>

                        <ParallaxLayer x={x} y={y} reach={HERO_MOTION.ringParallax}>
                            <m.div style={{ opacity: orbitOpacity }} className="artly-whero-abs-full">
                                <OrbitalSystem className="artly-whero-svg-fill" />
                                <Particles
                                    half="back"
                                    animate={!reduce}
                                    paused={beadsPaused}
                                    className="artly-whero-svg-fill"
                                />
                            </m.div>
                        </ParallaxLayer>

                        <m.div style={{ opacity: shadowOpacity }} className="artly-whero-abs-full">
                            <CoreShadow className="artly-whero-svg-fill is-no-ptr" />
                        </m.div>

                        <TiltedLayer rotateX={rotateX} rotateY={rotateY}>
                            <m.div style={{ opacity: restOpacity }} className="artly-whero-abs-full">
                                <CoreObject prefix="wh-rest" className="artly-whero-svg-fill" />
                            </m.div>
                            <m.div style={{ opacity: explodedOpacity }} className="artly-whero-abs-full">
                                <ExplodedCore
                                    prefix="wh-exp"
                                    progress={progress}
                                    className="artly-whero-svg-fill"
                                />
                            </m.div>
                            <div className="artly-whero-connectors">
                                {stages.map((stage, i) => {
                                    const { edge, width } = STAGE_CARDS[stage.side];
                                    const cardEdge =
                                        stage.side === "left"
                                            ? (edge + width) * 10
                                            : (100 - edge - width) * 10;
                                    return (
                                        <StageConnector
                                            key={stage.title}
                                            plate={tipX(i, stage.side)}
                                            card={cardEdge}
                                            y={cornerY(i)}
                                            side={stage.side}
                                            index={i}
                                            main={isMainStage(stage)}
                                            lit={hovered === i}
                                            active={open && !reduce}
                                            progress={progress}
                                        />
                                    );
                                })}
                            </div>
                        </TiltedLayer>

                        <ParallaxLayer x={x} y={y} reach={HERO_MOTION.ringParallax}>
                            <m.div style={{ opacity: orbitOpacity }} className="artly-whero-abs-full">
                                <Particles
                                    half="front"
                                    animate={!reduce}
                                    paused={beadsPaused}
                                    className="artly-whero-svg-fill"
                                />
                            </m.div>
                        </ParallaxLayer>

                        <TiltedLayer rotateX={rotateX} rotateY={rotateY}>
                            <ul
                                aria-label={visualLabel}
                                aria-hidden={!open}
                                className="artly-whero-stage-cards"
                            >
                                {stages.map((stage, i) => (
                                    <StageCard
                                        key={stage.title}
                                        stage={stage}
                                        index={i}
                                        progress={progress}
                                        open={open}
                                        lit={hovered === i}
                                        onHover={(idx) => {
                                            setHovered(idx);
                                            if (idx !== null && !reduce) setOpen(true);
                                        }}
                                    />
                                ))}
                            </ul>
                        </TiltedLayer>
                    </div>

                    <m.p aria-hidden="true" style={{ opacity: hintOpacity }} className="artly-whero-hint">
                        <MousePointer2 className="artly-whero-hint-icon" strokeWidth={1.8} />
                        <span className="artly-whero-hint-hover">Hover to explore stack layers</span>
                        <span className="artly-whero-hint-tap">Scroll or tap to explore stack layers</span>
                    </m.p>

                    <button
                        type="button"
                        aria-expanded={open}
                        aria-label={inspectLabel}
                        onPointerDown={(e) => {
                            pointerType.current = e.pointerType;
                        }}
                        onPointerEnter={(e) => {
                            if (e.pointerType === "mouse" && !reduce) setOpen(true);
                        }}
                        onClick={(e) => {
                            if (e.detail === 0 || pointerType.current !== "mouse") {
                                setOpen((v) => !v);
                            }
                        }}
                        onBlur={() => setOpen(false)}
                        className="artly-whero-hit-btn"
                    />
                </div>

                <m.ul
                    initial={false}
                    animate={mobileStackVisible ? "visible" : "hidden"}
                    style={{ pointerEvents: mobileStackVisible ? "auto" : "none" }}
                    aria-label={visualLabel}
                    aria-hidden={!mobileStackVisible}
                    className="artly-whero-mobile-list"
                >
                    {stages.map((stage, i) => (
                        <m.li
                            key={stage.title}
                            variants={MOBILE_STAGE_VARIANTS}
                            custom={i}
                            className="artly-whero-stage-card is-mobile"
                        >
                            <StageCardBody stage={stage} index={i} />
                        </m.li>
                    ))}
                </m.ul>
            </>
        </LazyMotion>
    );
}

function FloorGrid({ id, stroke = "#cbd5e1", strokeWidth = 0.8, className }) {
    return (
        <svg aria-hidden="true" width="100%" height="100%" className={className}>
            <defs>
                <pattern id={id} width={84} height={48} patternUnits="userSpaceOnUse">
                    <path
                        d="M0 24L42 0L84 24M0 24L42 48L84 24"
                        fill="none"
                        stroke={stroke}
                        strokeWidth={strokeWidth}
                    />
                </pattern>
            </defs>
            <rect width="100%" height="100%" fill={`url(#${id})`} />
        </svg>
    );
}

function HeroFloor() {
    const ref = useRef(null);
    const spotRef = useRef(null);
    const litRef = useRef(null);
    const uid = useId().replace(/[^\w-]/g, "");

    useEffect(() => {
        const el = ref.current;
        const spot = spotRef.current;
        const lit = litRef.current;
        const section = el?.parentElement;
        if (!el || !spot || !lit || !section) return;

        const resize = new ResizeObserver(([entry]) => {
            lit.style.width = `${entry.contentRect.width}px`;
            lit.style.height = `${entry.contentRect.height}px`;
        });
        resize.observe(section);

        let frame = 0;
        const onMove = (e) => {
            if (e.pointerType !== "mouse") return;
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(() => {
                const box = section.getBoundingClientRect();
                const x = e.clientX - box.left - 170;
                const y = e.clientY - box.top - 170;
                spot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
                lit.style.transform = `translate3d(${-x}px, ${-y}px, 0)`;
                el.dataset.spot = "on";
            });
        };
        const onLeave = () => {
            cancelAnimationFrame(frame);
            el.dataset.spot = "off";
        };

        section.addEventListener("pointermove", onMove);
        section.addEventListener("pointerleave", onLeave);
        return () => {
            cancelAnimationFrame(frame);
            resize.disconnect();
            section.removeEventListener("pointermove", onMove);
            section.removeEventListener("pointerleave", onLeave);
        };
    }, []);

    return (
        <div ref={ref} aria-hidden="true" data-spot="off" className="artly-whero-floor-wrap">
            <FloorGrid id={`${uid}-floor`} className="artly-whero-floor" />
            <div ref={spotRef} className="artly-whero-floor-spot">
                <div ref={litRef} className="artly-whero-floor-lit">
                    <FloorGrid id={`${uid}-floor-lit`} stroke="#0b4da2" strokeWidth={1.1} />
                </div>
            </div>
        </div>
    );
}

function FlipLabel({ children }) {
    return (
        <span className="artly-whero-flip-box">
            <span className="artly-whero-flip-face">{children}</span>
            <span aria-hidden="true" className="artly-whero-flip-face is-back">
                {children}
            </span>
        </span>
    );
}

export default function WebCoreHero({
    copy = COPY,
    metrics = METRICS,
    stages = STAGES,
    titleId = "web-hero-title",
    secondaryHref = "#web-architecture",
    visualLabel = "How Artlysoft builds web products",
    inspectLabel = "Inspect Artlysoft web architecture layers",
}) {
    const motionVars = {
        "--artly-whero-float": HERO_MOTION.floatDistance,
        "--artly-whero-float-seconds": `${HERO_MOTION.floatSeconds}s`,
    };

    return (
        <section
            id="top"
            style={motionVars}
            aria-labelledby={titleId}
            className="artly-whero-section"
        >
            <HeroFloor />

            <div className="artly-whero-grid">
                <div className="artly-whero-copy">
                    <p style={{ animationDelay: "0.08s" }} className="artly-whero-rise artly-whero-eyebrow">
                        <span aria-hidden="true" className="artly-whero-dot" />
                        <span>{copy.eyebrow}</span>
                    </p>

                    <h1
                        id={titleId}
                        style={{ animationDelay: "0.16s" }}
                        className="artly-whero-rise artly-whero-h1"
                    >
                        {copy.headline.map((line, i) => (
                            <span key={line} className="artly-whero-line">
                                {line}
                                {i === copy.headline.length - 1 && (
                                    <span className="artly-whero-accent"> {copy.accentWord}</span>
                                )}
                            </span>
                        ))}
                    </h1>

                    <p style={{ animationDelay: "0.26s" }} className="artly-whero-rise artly-whero-body">
                        {copy.body}
                    </p>

                    <div style={{ animationDelay: "0.34s" }} className="artly-whero-rise artly-whero-ctas">
                        <Link to="/contact/enquiry" className="artly-whero-flip artly-whero-btn-primary">
                            <FlipLabel>
                                {copy.primaryCta}
                                <ArrowRight className="artly-whero-btn-icon" strokeWidth={1.8} aria-hidden="true" />
                            </FlipLabel>
                        </Link>

                        <a href={secondaryHref} className="artly-whero-flip artly-whero-btn-secondary">
                            <FlipLabel>
                                <span className="artly-whero-play-ring" aria-hidden="true">
                                    <Play className="artly-whero-play-icon" strokeWidth={0} />
                                </span>
                                {copy.secondaryCta}
                            </FlipLabel>
                        </a>
                    </div>

                    <dl style={{ animationDelay: "0.48s" }} className="artly-whero-rise artly-whero-metrics">
                        {metrics.map(({ value, label, icon }, i) => {
                            const Icon = METRIC_ICONS[icon];
                            return (
                                <div key={label} className={`artly-whero-metric ${i > 0 ? "is-sep" : ""}`}>
                                    <Icon className="artly-whero-metric-icon" strokeWidth={1.3} aria-hidden="true" />
                                    <div>
                                        <dd>{value}</dd>
                                        <dt>{label}</dt>
                                    </div>
                                </div>
                            );
                        })}
                    </dl>
                </div>

                <CoreVisual
                    stages={stages}
                    visualLabel={visualLabel}
                    inspectLabel={inspectLabel}
                />
            </div>
        </section>
    );
}
