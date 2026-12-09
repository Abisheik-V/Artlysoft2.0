import gsap from "gsap";
import lottie from "lottie-web/build/player/lottie_light_canvas";
import { useLayoutEffect, useRef, useState } from "react";
import artlySplashData from "../assets/animations/artly-splash-refined.json";

const REVEAL_FRAME = 278;
const LOTTIE_SPEED = 1.65;

export default function Preloader() {
    const loaderRef = useRef(null);
    const lottieWrapRef = useRef(null);
    const [dismissed, setDismissed] = useState(false);

    useLayoutEffect(() => {
        if (!loaderRef.current || !lottieWrapRef.current) return;

        let rafId = 0;
        let startRafId = 0;
        let maxTimer = 0;
        let started = false;
        let pageReady = false;
        let splashReady = false;
        let ctx = null;
        let anim = null;

        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (!reduced) {
            document.documentElement.classList.add("is-preloading");
        }

        const playReveal = () => {
            if (started || !loaderRef.current || !lottieWrapRef.current) return;
            started = true;
            cancelAnimationFrame(rafId);
            cancelAnimationFrame(startRafId);
            clearTimeout(maxTimer);

            document.documentElement.classList.remove("is-preloading");
            window.dispatchEvent(new Event("artly:preloader-reveal"));
            loaderRef.current.style.pointerEvents = "none";

            ctx = gsap.context(() => {
                const tl = gsap.timeline({
                    onComplete: () => {
                        setDismissed(true);
                    },
                });

                if (reduced) {
                    tl.to(loaderRef.current, {
                        opacity: 0,
                        duration: 0.25,
                        ease: "power2.out",
                    });
                    return;
                }

                // Pure GPU-composited transforms & opacity only — zero layout/filter repaints
                tl.to(
                    loaderRef.current,
                    {
                        yPercent: -116,
                        duration: 1.18,
                        ease: "power4.inOut",
                        force3D: true,
                    },
                    0
                );

                tl.to(
                    lottieWrapRef.current,
                    {
                        y: -44,
                        scale: 0.96,
                        opacity: 0,
                        duration: 0.72,
                        ease: "power2.inOut",
                        force3D: true,
                    },
                    0.08
                );
            }, loaderRef);
        };

        const tryReveal = () => {
            if (!pageReady || !splashReady) return;
            // Wait two animation frames so initial hero paint is settled before lifting curtain
            rafId = requestAnimationFrame(() => {
                rafId = requestAnimationFrame(playReveal);
            });
        };

        anim = lottie.loadAnimation({
            container: lottieWrapRef.current,
            renderer: "canvas",
            loop: false,
            autoplay: false,
            animationData: artlySplashData,
            rendererSettings: {
                preserveAspectRatio: "xMidYMid meet",
                clearCanvas: true,
                dpr: Math.min(window.devicePixelRatio || 1, 2),
            },
        });
        anim.setSubframe(true);

        if (reduced) {
            anim.goToAndStop(REVEAL_FRAME, true);
            splashReady = true;
        } else {
            anim.setSpeed(LOTTIE_SPEED);
            anim.addEventListener("enterFrame", (event) => {
                if (!splashReady && event.currentTime >= REVEAL_FRAME) {
                    splashReady = true;
                    tryReveal();
                }
            });
            anim.addEventListener("complete", () => {
                if (!splashReady) {
                    splashReady = true;
                    tryReveal();
                }
            });
            // Defer playback past initial React mount & WebGL shader compile so frame 0 never stutters
            startRafId = requestAnimationFrame(() => {
                startRafId = requestAnimationFrame(() => {
                    anim?.play();
                });
            });
        }

        const checkReady = () => {
            if (document.readyState === "complete") {
                const fontsPromise = document.fonts?.ready ?? Promise.resolve();
                Promise.race([
                    fontsPromise,
                    new Promise((resolve) => window.setTimeout(resolve, 450)),
                ]).then(() => {
                    pageReady = true;
                    tryReveal();
                });
            } else {
                rafId = requestAnimationFrame(checkReady);
            }
        };

        checkReady();
        window.addEventListener("load", checkReady, { once: true });
        // Safety fallback so splash never blocks even if an asset stalls
        maxTimer = window.setTimeout(playReveal, 4200);

        return () => {
            cancelAnimationFrame(rafId);
            cancelAnimationFrame(startRafId);
            clearTimeout(maxTimer);
            document.documentElement.classList.remove("is-preloading");
            window.removeEventListener("load", checkReady);
            anim?.destroy();
            ctx?.revert();
        };
    }, []);

    if (dismissed) return null;

    return (
        <div
            ref={loaderRef}
            className="artly-preloader"
            role="status"
            aria-label="Loading Artlysoft"
        >
            <span className="visually-hidden">Artlysoft loading</span>
            <div ref={lottieWrapRef} className="artly-preloader-inner" />

            {/* Pre-rendered SVG bottom curve + baked gradient shadow avoids per-frame filter blurs */}
            <svg
                className="artly-preloader-curve"
                viewBox="0 0 1440 190"
                preserveAspectRatio="none"
                aria-hidden="true"
            >
                <defs>
                    <linearGradient id="artlyPreloaderShadowGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#0b4da2" stopOpacity="0.11" />
                        <stop offset="55%" stopColor="#0b4da2" stopOpacity="0.04" />
                        <stop offset="100%" stopColor="#0b4da2" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="artlyPreloaderCurveGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#ffffff" />
                        <stop offset="100%" stopColor="#f8fafc" />
                    </linearGradient>
                </defs>
                <path
                    d="M0,0 L1440,0 L1440,42 Q720,190 0,42 Z"
                    fill="url(#artlyPreloaderShadowGrad)"
                />
                <path
                    d="M0,0 L1440,0 L1440,20 Q720,156 0,20 Z"
                    fill="url(#artlyPreloaderCurveGrad)"
                />
            </svg>
        </div>
    );
}
