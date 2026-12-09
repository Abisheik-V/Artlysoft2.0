import { Link } from "react-router-dom";
import artlysoftLogo from "../assets/images/logo/artlysoft-logo.png";

const WebIcons = {
    GCloud: () => (
        <svg viewBox="0 0 24 24" className="artly-warch-icon" aria-hidden="true">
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
    AWS: () => (
        <svg viewBox="0 0 48 28" className="artly-warch-icon is-wide" aria-hidden="true">
            <text
                x="24"
                y="16"
                textAnchor="middle"
                fill="#232F3E"
                fontWeight="800"
                fontSize="14"
                fontFamily="sans-serif"
            >
                aws
            </text>
            <path
                d="M9 20 Q24 27 39 20"
                stroke="#FF9900"
                strokeWidth="2.5"
                fill="none"
                strokeLinecap="round"
            />
            <path
                d="M36 18 L40 20 L37 23"
                stroke="#FF9900"
                strokeWidth="2.2"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    ),
    Azure: () => (
        <svg viewBox="0 0 24 24" className="artly-warch-icon" aria-hidden="true">
            <path
                fill="#0078D4"
                d="M13.2 3L6.5 16.5h4.2L14 9.5l3.8 8.5H5L3 21h18L13.2 3z"
            />
        </svg>
    ),
    Vercel: () => (
        <svg viewBox="0 0 24 24" className="artly-warch-icon" aria-hidden="true">
            <path fill="#09090b" d="M12 4 21 19.5H3L12 4Z" />
        </svg>
    ),
    Figma: () => (
        <svg viewBox="0 0 24 24" className="artly-warch-icon" aria-hidden="true">
            <path fill="#F24E1E" d="M8.5 3h3.5v6H8.5a3 3 0 0 1 0-6z" />
            <path fill="#FF7262" d="M12 3h3.5a3 3 0 0 1 0 6H12V3z" />
            <path fill="#A259FF" d="M8.5 9H12v6H8.5a3 3 0 0 1 0-6z" />
            <path fill="#1ABCFE" d="M15.5 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6z" />
            <path fill="#0ACF83" d="M8.5 15H12v3a3 3 0 1 1-3.5-3z" />
        </svg>
    ),
    Tailwind: () => (
        <svg viewBox="0 0 24 24" className="artly-warch-icon" aria-hidden="true">
            <path
                fill="#06B6D4"
                d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C13.4 10.85 14.53 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.6 7.15 14.47 6 12 6ZM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.4 16.85 9.53 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.6 13.15 9.47 12 7 12Z"
            />
        </svg>
    ),
    CSS3: () => (
        <svg viewBox="0 0 24 24" className="artly-warch-icon" aria-hidden="true">
            <path fill="#264DE4" d="M4 3h16l-1.5 16.5L12 21.5l-6.5-2L4 3z" />
            <path fill="#FFFFFF" d="M7.5 7h9l-.3 3H12l-.2 2h4.1l-.4 4.5-3.5 1-3.5-1-.2-2.3h2.2l.1 1 1.4.4 1.4-.4.2-1.9H7.9L7.5 7z" />
        </svg>
    ),
    ReactLogo: () => (
        <svg viewBox="0 0 24 24" className="artly-warch-icon" aria-hidden="true">
            <circle cx="12" cy="12" r="1.9" fill="#0ea5e9" />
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
    NextJS: () => (
        <svg viewBox="0 0 24 24" className="artly-warch-icon" aria-hidden="true">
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
    TypeScript: () => (
        <svg viewBox="0 0 24 24" className="artly-warch-icon" aria-hidden="true">
            <rect x="3" y="3" width="18" height="18" rx="3" fill="#3178C6" />
            <path
                d="M6.8 11.2h5.2M9.4 11.2v6.6"
                stroke="#fff"
                strokeWidth="1.7"
                strokeLinecap="round"
            />
            <path
                d="M17.5 12c-.5-.5-1.1-.8-1.9-.8-1.2 0-2 .6-2 1.5s.7 1.3 2 1.7c1.3.4 2 .8 2 1.9 0 1.1-.9 1.8-2.3 1.8-1 0-1.9-.4-2.4-1"
                stroke="#fff"
                strokeWidth="1.6"
                strokeLinecap="round"
                fill="none"
            />
        </svg>
    ),
    Vite: () => (
        <svg viewBox="0 0 24 24" className="artly-warch-icon" aria-hidden="true">
            <path
                d="M20.5 5 12.4 20c-.2.4-.7.4-.9 0L3.5 5c-.2-.4.1-.9.6-.8l7.9 1.8 7.9-1.8c.5-.1.8.4.6.8Z"
                fill="#646CFF"
            />
            <path d="M14 4.2 9.8 12.2h3.1l-1.3 5 5.2-6.8h-3.3l.5-6.2Z" fill="#FFD62E" />
        </svg>
    ),
    NodeJS: () => (
        <svg viewBox="0 0 24 24" className="artly-warch-icon" aria-hidden="true">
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
    GraphQL: () => (
        <svg viewBox="0 0 24 24" className="artly-warch-icon" aria-hidden="true">
            <polygon
                points="12,3.5 19.4,7.8 19.4,16.2 12,20.5 4.6,16.2 4.6,7.8"
                fill="none"
                stroke="#E10098"
                strokeWidth="1.4"
            />
            <polygon
                points="12,4 19,16 5,16"
                fill="none"
                stroke="#E10098"
                strokeWidth="1.4"
            />
            <circle cx="12" cy="3.8" r="1.5" fill="#E10098" />
            <circle cx="19" cy="7.8" r="1.5" fill="#E10098" />
            <circle cx="19" cy="16.2" r="1.5" fill="#E10098" />
            <circle cx="12" cy="20.2" r="1.5" fill="#E10098" />
            <circle cx="5" cy="16.2" r="1.5" fill="#E10098" />
            <circle cx="5" cy="7.8" r="1.5" fill="#E10098" />
        </svg>
    ),
    Python: () => (
        <svg viewBox="0 0 24 24" className="artly-warch-icon" aria-hidden="true">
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
    PostgreSQL: () => (
        <svg viewBox="0 0 24 24" className="artly-warch-icon" aria-hidden="true">
            <ellipse cx="12" cy="7" rx="7" ry="2.8" fill="#336791" />
            <path
                d="M5 7v5c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8V7"
                fill="none"
                stroke="#336791"
                strokeWidth="1.8"
            />
            <path
                d="M5 12v5c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8v-5"
                fill="none"
                stroke="#0ea5e9"
                strokeWidth="1.8"
            />
        </svg>
    ),
    Supabase: () => (
        <svg viewBox="0 0 24 24" className="artly-warch-icon" aria-hidden="true">
            <path fill="#3ECF8E" d="M13.5 2L4 14h7.5l-1 8L20 10h-7.5l1-8z" />
        </svg>
    ),
    Redis: () => (
        <svg viewBox="0 0 24 24" className="artly-warch-icon" aria-hidden="true">
            <path fill="#DC382D" d="M12 4 3.5 8 12 12l8.5-4L12 4Z" />
            <path
                fill="#A41E11"
                d="M3.5 11.8 12 15.8l8.5-4-2-.9L12 14l-6.5-3.1-2 .9Zm0 3.7L12 19.5l8.5-4-2-.9L12 17.7l-6.5-3.1-2 .9Z"
            />
        </svg>
    ),
    GitHub: () => (
        <svg viewBox="0 0 24 24" className="artly-warch-icon" aria-hidden="true">
            <path
                fill="#181717"
                d="M12 2C6.48 2 2 6.58 2 12.26c0 4.5 2.87 8.32 6.84 9.67.5.09.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.38 9.38 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.81 0 .27.18.59.69.49A10.27 10.27 0 0 0 22 12.26C22 6.58 17.52 2 12 2z"
            />
        </svg>
    ),
    Docker: () => (
        <svg viewBox="0 0 24 24" className="artly-warch-icon" aria-hidden="true">
            <path
                fill="#2496ED"
                d="M13 5h2.5v2.3H13V5Zm-3.2 0h2.5v2.3H9.8V5Zm0 3h2.5v2.3H9.8V8Zm-3.2 0h2.5v2.3H6.6V8Zm6.4 0h2.5v2.3H13V8Zm3.2 0h2.5v2.3h-2.5V8Zm4.4 2.7c-.5-.4-1.6-.5-2.1-.3-.1-.7-.5-1.3-1.1-1.8l-.4-.3-.3.4c-.4.6-.5 1.5-.3 2.2-.3.2-.8.3-1.4.3H2.8c-.4 2.2.2 5 2 6.7 1.4 1.3 3.4 1.9 5.9 1.9 5.1 0 8.9-2.3 10.6-6.6.7 0 2.2 0 3-1.5 0 0 .1-.3.2-.5l-.4-.5Z"
            />
        </svg>
    ),
    Stripe: () => (
        <svg viewBox="0 0 24 24" className="artly-warch-icon" aria-hidden="true">
            <rect x="3" y="3" width="18" height="18" rx="4" fill="#635BFF" />
            <text
                x="12"
                y="17"
                textAnchor="middle"
                fill="#fff"
                fontWeight="800"
                fontSize="14"
                fontFamily="sans-serif"
            >
                S
            </text>
        </svg>
    ),
    Flutter: () => (
        <svg viewBox="0 0 24 24" className="artly-warch-icon" aria-hidden="true">
            <path fill="#54C5F8" d="M14.3 3L5.5 11.8l2.7 2.7L19.7 3h-5.4Z" />
            <path fill="#54C5F8" d="M14.3 11.1L9.6 15.8l2.7 2.7 7.4-7.4h-5.4Z" />
            <path fill="#01579B" d="M12.3 18.5l2 2h5.4l-4.7-4.7-2.7 2.7Z" />
            <path fill="#29B6F6" d="M9.6 15.8l2.7-2.7 2.7 2.7-2.7 2.7-2.7-2.7Z" />
        </svg>
    ),
    Swift: () => (
        <svg viewBox="0 0 24 24" className="artly-warch-icon" aria-hidden="true">
            <rect x="2.5" y="2.5" width="19" height="19" rx="5" fill="#F05138" />
            <path
                d="M17.2 14.3c.7-2.4-.5-5.6-3-7.4 1.1 2 1.2 4.3.2 5.7-1.6-1.3-3.7-3.3-5.2-5 .9 1.6 2.1 3.3 3.4 4.5-1.5-.8-3.4-2.3-4.8-3.7 1 1.7 2.8 3.6 4.7 4.7-1.7.7-4 .4-5.7-.9 1.4 2.3 4.6 3.7 7.6 3.1 1.1-.2 2.1.2 2.9 1.1.3-1 .1-1.7-.1-2.1Z"
                fill="#FFFFFF"
            />
        </svg>
    ),
    Kotlin: () => (
        <svg viewBox="0 0 24 24" className="artly-warch-icon" aria-hidden="true">
            <path fill="#7F52FF" d="M4 4h16L12 12l8 8H4V4Z" />
            <path fill="#C711E1" d="M4 4h8L4 12.2V4Z" />
            <path fill="#E44857" d="M12 4h8l-8 8-8 8v-7.8L12 4Z" opacity="0.85" />
        </svg>
    ),
    Expo: () => (
        <svg viewBox="0 0 24 24" className="artly-warch-icon" aria-hidden="true">
            <rect x="2.5" y="2.5" width="19" height="19" rx="5" fill="#09090b" />
            <path
                d="M11.1 6.7c.4-.7 1.4-.7 1.8 0l4.6 8.2c.4.7-.1 1.5-.9 1.5-.5 0-.9-.3-1.1-.7l-3.5-6.2-3.5 6.2c-.2.4-.6.7-1.1.7-.8 0-1.3-.8-.9-1.5l4.6-8.2Z"
                fill="#FFFFFF"
            />
        </svg>
    ),
    Firebase: () => (
        <svg viewBox="0 0 24 24" className="artly-warch-icon" aria-hidden="true">
            <path fill="#FFA000" d="M5.5 18.2 7.8 4.4c.1-.5.8-.7 1.1-.2l2.6 4.9-6 9.1Z" />
            <path fill="#F57C00" d="M5.5 18.2 14.5 9.1l-3-2.5-6 11.6Z" />
            <path fill="#FFCA28" d="M5.5 18.2 16 7.8c.4-.4 1.1-.2 1.2.4l1.3 10L12 21.8l-6.5-3.6Z" />
        </svg>
    ),
    SQLite: () => (
        <svg viewBox="0 0 24 24" className="artly-warch-icon" aria-hidden="true">
            <rect x="3" y="3" width="18" height="18" rx="4" fill="#0F80CC" />
            <path d="M7 8.5h10M7 12h10M7 15.5h6.5" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
    ),
    AppStore: () => (
        <svg viewBox="0 0 24 24" className="artly-warch-icon" aria-hidden="true">
            <rect x="2.5" y="2.5" width="19" height="19" rx="5" fill="#0D96F6" />
            <path
                d="M12 6.5 7.4 15.2M12 6.5l4.6 8.7M6.5 13.5h11"
                stroke="#FFFFFF"
                strokeWidth="1.8"
                strokeLinecap="round"
            />
        </svg>
    ),
    PlayStore: () => (
        <svg viewBox="0 0 24 24" className="artly-warch-icon" aria-hidden="true">
            <path fill="#00C853" d="M5.2 4.2 14.4 12 5.2 19.8c-.4-.3-.7-.8-.7-1.4V5.6c0-.6.3-1.1.7-1.4Z" />
            <path fill="#00B0FF" d="M5.2 4.2 14.4 12l2.9-2.8-11-6.1c-.4-.2-.8.5-1.1 1.1Z" />
            <path fill="#FFD600" d="M17.3 9.2 14.4 12l2.9 2.8 2.4-1.4c.8-.5.8-1.9 0-2.4l-2.4-1.8Z" />
            <path fill="#FF3D00" d="M5.2 19.8 14.4 12l2.9 2.8-11 6.1c-.4.2-.8-.5-1.1-1.1Z" />
        </svg>
    ),
    Fastlane: () => (
        <svg viewBox="0 0 24 24" className="artly-warch-icon" aria-hidden="true">
            <circle cx="12" cy="12" r="9.5" fill="#0B4DA2" />
            <path d="M7.5 13.5 12 7.5l4.5 6h-2.8v3.5h-3.4v-3.5H7.5Z" fill="#38BDF8" />
        </svg>
    ),
    Sentry: () => (
        <svg viewBox="0 0 24 24" className="artly-warch-icon" aria-hidden="true">
            <path
                fill="#362D59"
                d="M13.3 4.2c-.6-1-2-1-2.6 0L3.4 16.9c-.6 1 .1 2.3 1.3 2.3h2.6v-2.1H5.5l6.5-11.2 4.1 7.1h-2.2v2.1h3.5l1.6 2.7H11.8v2.1h7.5c1.2 0 1.9-1.3 1.3-2.3L13.3 4.2Z"
            />
            <path
                fill="#E1567C"
                d="M9.6 10.6c-.9 0-1.6.7-1.6 1.6v4.9h2.1v-4.4c1.3.4 2.2 1.6 2.2 3v1.4h2.1v-1.4c0-2.8-2.2-5.1-4.8-5.1Z"
            />
        </svg>
    ),
    OpenAI: () => (
        <svg viewBox="0 0 24 24" className="artly-warch-icon" aria-hidden="true">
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
    Anthropic: () => (
        <svg viewBox="0 0 24 24" className="artly-warch-icon" aria-hidden="true">
            <rect x="2.5" y="2.5" width="19" height="19" rx="5" fill="#18181B" />
            <path
                fill="#D97757"
                d="M14.2 6.5h2.2L20 17.5h-2.1l-.8-2.6h-3.4l.7-1.8h2.2l-1.3-4.2-1.2 4.2h-2l2.1-6.6Zm-5.7 0h2.2l3.6 11h-2.1l-.8-2.6H7.8l-.8 2.6H4.9l3.6-11Zm.2 6.6h2.1l-1-3.5-1.1 3.5Z"
            />
        </svg>
    ),
    Gemini: () => (
        <svg viewBox="0 0 24 24" className="artly-warch-icon" aria-hidden="true">
            <path
                fill="#4285F4"
                d="M12 2.5c.6 5.2 4.3 8.9 9.5 9.5-5.2.6-8.9 4.3-9.5 9.5-.6-5.2-4.3-8.9-9.5-9.5 5.2-.6 8.9-4.3 9.5-9.5Z"
            />
        </svg>
    ),
    PyTorch: () => (
        <svg viewBox="0 0 24 24" className="artly-warch-icon" aria-hidden="true">
            <path
                fill="#EE4C2C"
                d="M16.9 7.1 15.2 8.8a4.7 4.7 0 1 1-6.6 0L12 5.4V2L6.9 7.1a7.1 7.1 0 1 0 10 0Z"
            />
            <circle cx="15.2" cy="5.6" r="1.2" fill="#EE4C2C" />
        </svg>
    ),
    HuggingFace: () => (
        <svg viewBox="0 0 24 24" className="artly-warch-icon" aria-hidden="true">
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
    LangChain: () => (
        <svg viewBox="0 0 24 24" className="artly-warch-icon" aria-hidden="true">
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
    VectorDB: () => (
        <svg viewBox="0 0 24 24" className="artly-warch-icon" aria-hidden="true">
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
    Bedrock: () => (
        <svg viewBox="0 0 24 24" className="artly-warch-icon" aria-hidden="true">
            <path fill="#1B66C9" d="M12 2.5 3.5 7.4v9.2L12 21.5l8.5-4.9V7.4L12 2.5Zm0 2.3L18.2 8.2 12 11.7 5.8 8.2 12 4.8ZM5.3 9.9l5.8 3.3v6l-5.8-3.3v-6Zm7.6 9.3v-6l5.8-3.3v6l-5.8 3.3Z" />
        </svg>
    ),
    MLflow: () => (
        <svg viewBox="0 0 24 24" className="artly-warch-icon" aria-hidden="true">
            <circle cx="12" cy="12" r="9.2" fill="#0194E2" />
            <path
                d="M6.8 13.5c1.8-3 4.6-4.2 8-3.4l2.4-1.6-.9 3.6c-1.8 2.9-4.7 4.2-8.2 3.2l-1.3 1.4v-3.2Z"
                fill="#FFFFFF"
            />
        </svg>
    ),
    Guardrails: () => (
        <svg viewBox="0 0 24 24" className="artly-warch-icon" aria-hidden="true">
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
    Kubernetes: () => (
        <svg viewBox="0 0 24 24" className="artly-warch-icon" aria-hidden="true">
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
    Terraform: () => (
        <svg viewBox="0 0 24 24" className="artly-warch-icon" aria-hidden="true">
            <path fill="#7B42BC" d="M3.5 4.2 8.7 7.2v6l-5.2-3v-6Z" />
            <path fill="#7B42BC" d="M9.6 7.7 14.8 10.7v6l-5.2-3v-6Z" />
            <path fill="#5C4EE5" d="M15.7 10.7 20.9 7.7v6l-5.2 3v-6Z" />
            <path fill="#7B42BC" d="M9.6 14.7 14.8 17.7v5.5l-5.2-3v-5.5Z" />
        </svg>
    ),
    Cloudflare: () => (
        <svg viewBox="0 0 24 24" className="artly-warch-icon" aria-hidden="true">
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
    Prometheus: () => (
        <svg viewBox="0 0 24 24" className="artly-warch-icon" aria-hidden="true">
            <circle cx="12" cy="12" r="9.5" fill="#E6522C" />
            <path
                d="M12 5.4c.5 1.8-1 2.6-.3 4.3.7 1.7 2.3.9 2.6 2.8.2 1.4-.6 2.6-1.6 3.2h2.8v1.8H8.5v-1.8h2.8c-1.3-.7-2.2-2-2-3.7.2-1.8 1.6-2.3 1.4-4-.2-1.1.7-2 1.3-2.6Z"
                fill="#FFFFFF"
            />
        </svg>
    ),
    Grafana: () => (
        <svg viewBox="0 0 24 24" className="artly-warch-icon" aria-hidden="true">
            <path
                fill="#F46800"
                d="M19.8 10.7c.2 1.3-.1 2.6-.7 3.8l1.2 1.1-.9 1.6-1.5-.6c-.9.9-2 1.6-3.3 2l.1 1.6-1.8.3-.7-1.4c-1.3.1-2.6-.2-3.8-.9l-1 1.2-1.5-1 .6-1.4c-.9-.9-1.5-2.1-1.8-3.4l-1.6.1-.3-1.8 1.5-.7c0-1.3.3-2.6 1-3.7L4.7 6.5l1-1.5 1.4.7c1-.8 2.2-1.4 3.5-1.6l-.1-1.6 1.8-.2.7 1.4c1.3 0 2.6.4 3.7 1.1l1.1-1.2 1.4 1.1-.7 1.4c.8 1 1.4 2.2 1.6 3.5l1.5-.1.2 1.8-1.5.4Z"
            />
            <circle cx="12" cy="12" r="4.2" fill="#FFFFFF" />
            <circle cx="12" cy="12" r="2.1" fill="#F46800" />
        </svg>
    ),
    Vault: () => (
        <svg viewBox="0 0 24 24" className="artly-warch-icon" aria-hidden="true">
            <path fill="#111827" d="M3 4h18l-9 16.5L3 4Z" />
            <circle cx="12" cy="8.5" r="1.1" fill="#FFD814" />
            <circle cx="9.8" cy="10.2" r="1.1" fill="#FFFFFF" />
            <circle cx="14.2" cy="10.2" r="1.1" fill="#FFFFFF" />
            <circle cx="12" cy="12" r="1.1" fill="#FFD814" />
        </svg>
    ),
    GitLab: () => (
        <svg viewBox="0 0 24 24" className="artly-warch-icon" aria-hidden="true">
            <path fill="#E24329" d="M12 20.8 15.6 9.8H8.4L12 20.8Z" />
            <path fill="#FC6D26" d="M12 20.8 8.4 9.8H3.3L12 20.8Z" />
            <path fill="#FCA326" d="M3.3 9.8 2.2 13.2c-.1.3 0 .7.3.9L12 20.8 3.3 9.8Z" />
            <path fill="#E24329" d="M3.3 9.8h5.1L6.2 3.1c-.1-.3-.6-.3-.7 0L3.3 9.8Z" />
            <path fill="#FC6D26" d="M12 20.8 15.6 9.8h5.1L12 20.8Z" />
            <path fill="#FCA326" d="M20.7 9.8l1.1 3.4c.1.3 0 .7-.3.9L12 20.8l8.7-11Z" />
            <path fill="#E24329" d="M20.7 9.8h-5.1l2.2-6.7c.1-.3.6-.3.7 0l2.2 6.7Z" />
        </svg>
    ),
    ArgoCD: () => (
        <svg viewBox="0 0 24 24" className="artly-warch-icon" aria-hidden="true">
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
    Ansible: () => (
        <svg viewBox="0 0 24 24" className="artly-warch-icon" aria-hidden="true">
            <circle cx="12" cy="12" r="9.5" fill="#18181B" />
            <path
                d="M12.2 6.2 7.5 17.5h1.9l1.3-3.2 4.9 3.6c.4.3.9 0 .9-.5V17l-4.3-10.8Zm-.3 3.7 2.2 5.4-3.1-2.3.9-3.1Z"
                fill="#FFFFFF"
            />
        </svg>
    ),
    Datadog: () => (
        <svg viewBox="0 0 24 24" className="artly-warch-icon" aria-hidden="true">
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
    Jira: () => (
        <svg viewBox="0 0 24 24" className="artly-warch-icon" aria-hidden="true">
            <path fill="#2684FF" d="M11.6 3.2 4.2 10.6a1.1 1.1 0 0 0 0 1.6l4.1 4.1 8.8-8.8-3.9-4.3c-.4-.4-1.2-.4-1.6 0Z" />
            <path fill="#0052CC" d="m12.4 20.8 7.4-7.4a1.1 1.1 0 0 0 0-1.6l-4.1-4.1-8.8 8.8 3.9 4.3c.4.4 1.2.4 1.6 0Z" />
        </svg>
    ),
    Confluence: () => (
        <svg viewBox="0 0 24 24" className="artly-warch-icon" aria-hidden="true">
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
    Miro: () => (
        <svg viewBox="0 0 24 24" className="artly-warch-icon" aria-hidden="true">
            <rect x="2.5" y="2.5" width="19" height="19" rx="4.5" fill="#FFD02F" />
            <path
                fill="#050038"
                d="M16.2 6.5h-2.1l2.2 3.7-4-3.7H10.2l2.2 4.4-4-4.4H6.3l2.2 5.2-2.2 6h2.1l2.2-5.3 1.7 5.3h2.1l2.2-6.1 1.7 6.1h2.1L16.2 6.5Z"
            />
        </svg>
    ),
    Snowflake: () => (
        <svg viewBox="0 0 24 24" className="artly-warch-icon" aria-hidden="true">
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
    Salesforce: () => (
        <svg viewBox="0 0 24 24" className="artly-warch-icon" aria-hidden="true">
            <path
                fill="#00A1E0"
                d="M10.1 6.3a4.1 4.1 0 0 1 7 1.3 3.4 3.4 0 0 1 4.4 3.3 3.4 3.4 0 0 1-3 3.4 3.2 3.2 0 0 1-3 3.2 3.3 3.3 0 0 1-2-.7 3.6 3.6 0 0 1-6-.4A3.7 3.7 0 0 1 3 12.8a3.7 3.7 0 0 1 3.5-3.7 4 4 0 0 1 3.6-2.8Z"
            />
        </svg>
    ),
    SAP: () => (
        <svg viewBox="0 0 24 24" className="artly-warch-icon" aria-hidden="true">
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
    Okta: () => (
        <svg viewBox="0 0 24 24" className="artly-warch-icon" aria-hidden="true">
            <path
                fill="#007DC1"
                d="M12 3.2a8.8 8.8 0 1 0 8.8 8.8A8.8 8.8 0 0 0 12 3.2Zm0 13.1a4.3 4.3 0 1 1 4.3-4.3 4.3 4.3 0 0 1-4.3 4.3Z"
            />
        </svg>
    ),
};

const DEFAULT_CLOUD_BADGES = [
    { title: "Google Cloud", icon: "GCloud" },
    { title: "AWS", icon: "AWS" },
    { title: "Microsoft Azure", icon: "Azure" },
    { title: "Vercel Edge", icon: "Vercel" },
];

const WEB_LAYERS = [
    {
        title: "UI & Design",
        tools: [
            { name: "Figma", Icon: WebIcons.Figma },
            { name: "Tailwind CSS", Icon: WebIcons.Tailwind },
            { name: "CSS3 & Motion", Icon: WebIcons.CSS3 },
        ],
    },
    {
        title: "Frontend Core",
        tools: [
            { name: "React", Icon: WebIcons.ReactLogo },
            { name: "Next.js", Icon: WebIcons.NextJS },
            { name: "TypeScript", Icon: WebIcons.TypeScript },
            { name: "Vite", Icon: WebIcons.Vite },
        ],
    },
    {
        title: "APIs & Backend",
        tools: [
            { name: "Node.js", Icon: WebIcons.NodeJS },
            { name: "GraphQL", Icon: WebIcons.GraphQL },
            { name: "Python FastAPI", Icon: WebIcons.Python },
        ],
    },
    {
        title: "Data & Billing",
        tools: [
            { name: "PostgreSQL", Icon: WebIcons.PostgreSQL },
            { name: "Supabase", Icon: WebIcons.Supabase },
            { name: "Redis Cache", Icon: WebIcons.Redis },
            { name: "Stripe Payments", Icon: WebIcons.Stripe },
        ],
    },
    {
        title: "CI/CD & Cloud",
        tools: [
            { name: "GitHub Actions", Icon: WebIcons.GitHub },
            { name: "Docker", Icon: WebIcons.Docker },
            { name: "Edge Hosting", Icon: WebIcons.Vercel },
        ],
    },
];

const OUTCOMES = [
    {
        title: "120fps User Experience",
        subtitle: "Snappy interfaces built for effortless flow",
        delay: "0s",
    },
    {
        title: "Scalable Architecture",
        subtitle: "Cleaner deployments, lower cloud overhead",
        delay: "0.4s",
    },
    {
        title: "Core Web Vitals Ready",
        subtitle: "99+ Lighthouse performance & SEO markup",
        delay: "0.8s",
    },
    {
        title: "Higher Customer Growth",
        subtitle: "Faster journeys that convert & retain",
        delay: "1.2s",
    },
];

export default function WebArchitectureDiagram({
    sectionId = "web-architecture",
    headingId = "web-arch-pipeline-heading",
    eyebrow = "Connected Web Ecosystem",
    title = "Every Technology Layer Connects Into One Product",
    subtitle = "From cloud infrastructure and design tokens to APIs, databases, and automated CI/CD — see how Artlysoft wires modern web technologies into measurable business outcomes.",
    cloudBadges = DEFAULT_CLOUD_BADGES,
    leftPillLines = ["Where", "you run"],
    boxHeader = "Every stack layer connects",
    layers = WEB_LAYERS,
    highlightText = "20+ modern web technologies",
    captionMiddle = "integrated cleanly into your product.",
    ctaLabel = "Start a build",
    ctaTo = "/contact/enquiry",
    coreLabelLines = ["Artlysoft", "builds & ships"],
    rightPillLines = ["Results you", "can measure"],
    outcomes = OUTCOMES,
}) {
    return (
        <section
            id={sectionId}
            className="artly-warch-section"
            aria-labelledby={headingId}
        >
            <div className="artly-web-section-inner">
                <div
                    className="artly-web-section-header artly-web-section-header--center"
                    data-aos="fade-up"
                >
                    <span className="artly-web-section-eyebrow">{eyebrow}</span>
                    <h2 id={headingId} className="artly-web-section-title">
                        {title}
                    </h2>
                    <p className="artly-web-section-subtitle">{subtitle}</p>
                </div>

                <div
                    className="artly-warch-wrapper"
                    data-aos="fade-up"
                    data-aos-delay="100"
                >
                    <div className="artly-warch-diagram">
                        {/* STAGE 1: Cloud / Distribution Targets */}
                        <div
                            className="artly-warch-cloud"
                            data-aos="fade-right"
                            data-aos-anchor={`#${sectionId}`}
                            data-aos-delay="100"
                        >
                            <div className="artly-warch-cloud-logos">
                                {cloudBadges.map((badge) => {
                                    const BadgeIcon = badge.Icon || WebIcons[badge.icon];
                                    return (
                                        <div
                                            key={badge.title}
                                            className="artly-warch-cloud-badge"
                                            title={badge.title}
                                        >
                                            <BadgeIcon />
                                        </div>
                                    );
                                })}
                            </div>

                            <div className="artly-warch-pill artly-warch-pill-left">
                                <span>
                                    {leftPillLines[0]}
                                    <br />
                                    {leftPillLines[1]}
                                </span>
                            </div>
                        </div>

                        {/* CONNECTOR 1 -> 2 */}
                        <div className="artly-warch-connector is-c1" aria-hidden="true">
                            <svg viewBox="0 0 60 20" preserveAspectRatio="none">
                                <line
                                    x1="0"
                                    y1="10"
                                    x2="54"
                                    y2="10"
                                    className="artly-warch-base-line"
                                />
                                <line
                                    x1="0"
                                    y1="10"
                                    x2="54"
                                    y2="10"
                                    className="artly-warch-glow-pulse"
                                />
                                <polygon points="52,6 60,10 52,14" className="artly-warch-arrow" />
                            </svg>
                        </div>

                        {/* STAGE 2: Tech Layers Hub */}
                        <div
                            className="artly-warch-layers-wrap"
                            data-aos="zoom-in"
                            data-aos-anchor={`#${sectionId}`}
                            data-aos-delay="180"
                        >
                            <div className="artly-warch-layers-box">
                                <div className="artly-warch-header-pill">{boxHeader}</div>

                                <div className="artly-warch-layers-grid">
                                    {layers.map((layer, idx) => (
                                        <div key={layer.title} className="artly-warch-col">
                                            <div className="artly-warch-col-title">
                                                {layer.title}
                                            </div>
                                            <div className="artly-warch-col-card">
                                                <div
                                                    className="artly-warch-trace"
                                                    style={{ animationDelay: `${idx * 0.45}s` }}
                                                />
                                                {layer.tools.map((tool) => {
                                                    const ToolIcon =
                                                        tool.Icon || WebIcons[tool.icon];
                                                    return (
                                                        <div
                                                            key={tool.name}
                                                            className="artly-warch-tool"
                                                            title={tool.name}
                                                        >
                                                            <ToolIcon />
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <p className="artly-warch-caption">
                                <span className="artly-warch-highlight">
                                    {highlightText}
                                </span>{" "}
                                {captionMiddle}{" "}
                                <Link to={ctaTo} className="artly-warch-link">
                                    {ctaLabel} <span>&rarr;</span>
                                </Link>
                            </p>
                        </div>

                        {/* CONNECTOR 2 -> 3 */}
                        <div className="artly-warch-connector is-c2" aria-hidden="true">
                            <svg viewBox="0 0 60 20" preserveAspectRatio="none">
                                <line
                                    x1="0"
                                    y1="10"
                                    x2="54"
                                    y2="10"
                                    className="artly-warch-base-line"
                                />
                                <line
                                    x1="0"
                                    y1="10"
                                    x2="54"
                                    y2="10"
                                    className="artly-warch-glow-pulse delay-1"
                                />
                                <polygon points="52,6 60,10 52,14" className="artly-warch-arrow" />
                            </svg>
                        </div>

                        {/* STAGE 3: Artlysoft Core Hub */}
                        <div
                            className="artly-warch-core"
                            data-aos="zoom-in"
                            data-aos-anchor={`#${sectionId}`}
                            data-aos-delay="260"
                        >
                            <div className="artly-warch-core-label">
                                {coreLabelLines[0]}
                                <br />
                                {coreLabelLines[1]}
                            </div>

                            <div className="artly-warch-hub">
                                <div className="artly-warch-ring is-outer" />
                                <div className="artly-warch-ring is-middle" />
                                <div className="artly-warch-ring is-inner" />
                                <div className="artly-warch-core-circle">
                                    <img
                                        src={artlysoftLogo}
                                        alt="Artlysoft"
                                        className="artly-warch-core-logo"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* CONNECTOR 3 -> 4 */}
                        <div className="artly-warch-connector is-c3" aria-hidden="true">
                            <svg viewBox="0 0 60 20" preserveAspectRatio="none">
                                <line
                                    x1="0"
                                    y1="10"
                                    x2="54"
                                    y2="10"
                                    className="artly-warch-base-line"
                                />
                                <line
                                    x1="0"
                                    y1="10"
                                    x2="54"
                                    y2="10"
                                    className="artly-warch-glow-pulse delay-2"
                                />
                                <polygon
                                    points="52,6 60,10 52,14"
                                    className="artly-warch-arrow is-end"
                                />
                            </svg>
                        </div>

                        {/* STAGE 4: Result Pill + Branching Outcomes */}
                        <div
                            className="artly-warch-results"
                            data-aos="fade-left"
                            data-aos-anchor={`#${sectionId}`}
                            data-aos-delay="320"
                        >
                            <div className="artly-warch-pill artly-warch-pill-right">
                                <span>
                                    {rightPillLines[0]}
                                    <br />
                                    {rightPillLines[1]}
                                </span>
                            </div>

                            <div className="artly-warch-branches" aria-hidden="true">
                                <svg viewBox="0 0 70 320" preserveAspectRatio="none">
                                    <path
                                        d="M 0 160 C 35 160, 25 36, 66 36"
                                        className="artly-warch-branch-base"
                                    />
                                    <path
                                        d="M 0 160 C 35 160, 25 36, 66 36"
                                        className="artly-warch-branch-glow b1"
                                    />

                                    <path
                                        d="M 0 160 C 35 160, 25 118, 66 118"
                                        className="artly-warch-branch-base"
                                    />
                                    <path
                                        d="M 0 160 C 35 160, 25 118, 66 118"
                                        className="artly-warch-branch-glow b2"
                                    />

                                    <path
                                        d="M 0 160 C 35 160, 25 202, 66 202"
                                        className="artly-warch-branch-base"
                                    />
                                    <path
                                        d="M 0 160 C 35 160, 25 202, 66 202"
                                        className="artly-warch-branch-glow b3"
                                    />

                                    <path
                                        d="M 0 160 C 35 160, 25 284, 66 284"
                                        className="artly-warch-branch-base"
                                    />
                                    <path
                                        d="M 0 160 C 35 160, 25 284, 66 284"
                                        className="artly-warch-branch-glow b4"
                                    />
                                </svg>
                            </div>

                            <div className="artly-warch-outcomes">
                                {outcomes.map((item) => (
                                    <div
                                        key={item.title}
                                        className="artly-warch-outcome-card"
                                        style={{ "--pulse-delay": item.delay }}
                                    >
                                        <h3>{item.title}</h3>
                                        <p>{item.subtitle}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
