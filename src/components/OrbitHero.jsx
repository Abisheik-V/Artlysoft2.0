import { Component, Suspense, lazy, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { DEFAULT_ASSET_BASE_URL, createMotion } from "./orbitMotion";

const OrbitScene = lazy(() => import("./OrbitScene"));

function Arrow() {
    return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
                d="M4 12h15m-6-6 6 6-6 6"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

class SceneBoundary extends Component {
    state = { failed: false };

    static getDerivedStateFromError() {
        return { failed: true };
    }

    componentDidCatch(error) {
        if (import.meta.env.DEV) console.error("3D scene failed:", error);
    }

    render() {
        if (this.state.failed) {
            return (
                <div className="scene-fallback">
                    <p>We couldn&rsquo;t load this little world.</p>
                    <button type="button" onClick={() => window.location.reload()}>
                        Try again
                    </button>
                </div>
            );
        }
        return this.props.children;
    }
}

export default function OrbitHero({
    eyebrow = "Artlysoft Private Limited",
    headlineLead = "Building Digital Solutions.",
    headlineAccent = "Empowering Business Growth.",
    body = "Artlysoft Private Limited is a technology-driven company delivering innovative software development, AI solutions, cloud engineering and IT consulting services to help businesses transform and scale.",
    primaryCta = { label: "Explore Our Services", href: "/services/web" },
    secondaryCta = { label: "Talk to Our Experts", href: "/contact/enquiry" },
    assetBaseUrl = DEFAULT_ASSET_BASE_URL,
    paused = false,
}) {
    const assetBase = `${assetBaseUrl.replace(/\/$/, "")}/`;
    const motionRef = useRef(createMotion());
    const interaction = useRef(null);
    const drag = useRef(null);

    const [visible, setVisible] = useState(true);
    const [tabVisible, setTabVisible] = useState(() =>
        typeof document !== "undefined" ? !document.hidden : true
    );
    const [reduced, setReduced] = useState(() =>
        typeof window !== "undefined"
            ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
            : false
    );
    const [sceneMounted, setSceneMounted] = useState(false);
    const [preloaderDone, setPreloaderDone] = useState(() =>
        typeof document !== "undefined"
            ? !document.documentElement.classList.contains("is-preloading")
            : true
    );
    const [dragging, setDragging] = useState(false);
    const [ready, setReady] = useState(false);

    useEffect(() => {
        if (preloaderDone) return;
        const onReveal = () => setPreloaderDone(true);
        window.addEventListener("artly:preloader-reveal", onReveal, { once: true });
        return () => window.removeEventListener("artly:preloader-reveal", onReveal);
    }, [preloaderDone]);

    useEffect(() => {
        const query = matchMedia("(prefers-reduced-motion: reduce)");
        const onMotionChange = () => setReduced(query.matches);
        query.addEventListener("change", onMotionChange);

        const onVisibility = () => {
            setTabVisible(!document.hidden);
            if (document.hidden) {
                motionRef.current.dragging = false;
                drag.current = null;
                setDragging(false);
            }
        };
        document.addEventListener("visibilitychange", onVisibility);

        const observer = new IntersectionObserver(
            ([entry]) => setVisible(entry.isIntersecting),
            { threshold: 0.01 }
        );
        if (interaction.current) observer.observe(interaction.current);

        return () => {
            query.removeEventListener("change", onMotionChange);
            document.removeEventListener("visibilitychange", onVisibility);
            observer.disconnect();
        };
    }, []);

    useEffect(() => {
        let frame = 0;
        let timeout = 0;
        frame = requestAnimationFrame(() => {
            frame = requestAnimationFrame(() => {
                timeout = window.setTimeout(() => setSceneMounted(true), 450);
            });
        });
        return () => {
            cancelAnimationFrame(frame);
            clearTimeout(timeout);
        };
    }, []);

    const release = (id) => {
        if (drag.current?.id !== id) return;
        drag.current = null;
        motionRef.current.dragging = false;
        motionRef.current.lastInteraction = motionRef.current.time;
        setDragging(false);
    };

    const nudge = (direction) => {
        motionRef.current.planetVelocity += direction * 0.65;
        motionRef.current.lastInteraction = motionRef.current.time;
    };

    return (
        <section className="orbit-delivery" aria-labelledby="hero-title">
            <div className="page">
                <div className="hero">
                    <div className="hero-copy">
                        <p className="eyebrow">{eyebrow}</p>
                        <h1 id="hero-title">
                            {headlineLead}
                            <br />
                            <em>{headlineAccent}</em>
                        </h1>
                        <p className="hero-description">{body}</p>
                        <div className="orbit-hero-ctas">
                            <Link to={primaryCta.href} className="explore-button">
                                <span>{primaryCta.label}</span>
                                <Arrow />
                            </Link>
                            {secondaryCta && (
                                <Link to={secondaryCta.href} className="orbit-secondary-link">
                                    <span>{secondaryCta.label}</span>
                                    <Arrow />
                                </Link>
                            )}
                        </div>
                    </div>

                    <div className="visual-column">
                        <div
                            ref={interaction}
                            id="planet"
                            className={`planet-stage ${dragging ? "dragging" : ""}`}
                            tabIndex={0}
                            role="group"
                            aria-roledescription="interactive 3D planet"
                            aria-label="Rotate the planet"
                            aria-describedby="planet-instructions"
                            onPointerDown={(event) => {
                                if (!event.isPrimary || event.button !== 0) return;
                                event.currentTarget.setPointerCapture(event.pointerId);
                                drag.current = {
                                    id: event.pointerId,
                                    x: event.clientX,
                                    y: event.clientY,
                                };
                                const m = motionRef.current;
                                m.dragTarget = m.planetAngle;
                                m.pitchTarget = m.pitchAngle;
                                m.dragging = true;
                                m.lastInteraction = m.time;
                                setDragging(true);
                            }}
                            onPointerMove={(event) => {
                                if (drag.current?.id !== event.pointerId) return;
                                const dx = event.clientX - drag.current.x;
                                const dy = event.clientY - drag.current.y;
                                const sensitivity = 5 / Math.max(360, event.currentTarget.clientWidth);
                                const m = motionRef.current;
                                m.dragTarget = Math.max(
                                    m.planetAngle - 0.5,
                                    Math.min(m.planetAngle + 0.5, m.dragTarget + dx * sensitivity)
                                );
                                m.pitchTarget = Math.max(
                                    m.pitchAngle - 0.4,
                                    Math.min(
                                        m.pitchAngle + 0.4,
                                        m.pitchTarget + dy * sensitivity * 0.7
                                    )
                                );
                                drag.current.x = event.clientX;
                                drag.current.y = event.clientY;
                                m.lastInteraction = m.time;
                            }}
                            onPointerUp={(event) => release(event.pointerId)}
                            onPointerCancel={(event) => release(event.pointerId)}
                            onLostPointerCapture={(event) => release(event.pointerId)}
                            onKeyDown={(event) => {
                                if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
                                    event.preventDefault();
                                    nudge(event.key === "ArrowRight" ? 1 : -1);
                                }
                                if (event.key === "ArrowUp" || event.key === "ArrowDown") {
                                    event.preventDefault();
                                    motionRef.current.pitchVelocity +=
                                        event.key === "ArrowDown" ? 0.4 : -0.4;
                                    motionRef.current.lastInteraction = motionRef.current.time;
                                }
                            }}
                        >
                            {sceneMounted && (
                                <SceneBoundary>
                                    <Suspense fallback={null}>
                                        <OrbitScene
                                            assetBase={assetBase}
                                            motionRef={motionRef}
                                            active={visible && tabVisible && preloaderDone && !paused}
                                            auto={true}
                                            reduced={reduced}
                                            onReady={setReady}
                                        />
                                    </Suspense>
                                </SceneBoundary>
                            )}
                            {!ready && (
                                <div className="loading" role="status">
                                    <span />
                                    Your little world is taking shape&hellip;
                                </div>
                            )}
                        </div>
                    </div>

                    <p id="planet-instructions" className="sr-only">
                        Drag in any direction, or use the arrow keys, to rotate the 3D planet. On
                        touch screens, swipe outside the planet to scroll the page.
                    </p>

                    <div className="cloud-bank" aria-hidden="true">
                        <i />
                        <i />
                        <i />
                        <i />
                        <i />
                    </div>
                </div>

                <div className="orbit-hero-footer">
                    <p className="footer-left">
                        Software &amp; AI
                        <br />
                        Built to scale
                    </p>
                    <p className="footer-right">
                        Strategy
                        <br />
                        Design
                        <br />
                        Engineering
                    </p>
                </div>
            </div>
        </section>
    );
}
