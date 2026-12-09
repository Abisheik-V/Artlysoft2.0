import { useEffect, useRef } from "react";

export default function StickyStackSection({
    children,
    className = "",
    showGrid = false,
}) {
    const layerRef = useRef(null);

    useEffect(() => {
        const el = layerRef.current;
        if (!el) return;

        let rafId = 0;
        const updateStickyTop = () => {
            cancelAnimationFrame(rafId);
            rafId = requestAnimationFrame(() => {
                const customPinBottom = Number(el.dataset.pinBottom);
                const targetBottom =
                    Number.isFinite(customPinBottom) && customPinBottom > 0
                        ? Math.min(window.innerHeight, customPinBottom)
                        : window.innerHeight;
                const topOffset = Math.min(0, targetBottom - el.offsetHeight);
                el.style.setProperty("--artly-sticky-top", `${topOffset}px`);
            });
        };

        updateStickyTop();

        let observer = null;
        if (typeof ResizeObserver !== "undefined") {
            observer = new ResizeObserver(updateStickyTop);
            observer.observe(el);
        }
        window.addEventListener("resize", updateStickyTop);
        window.addEventListener("artly:sticky-recalc", updateStickyTop);

        return () => {
            cancelAnimationFrame(rafId);
            observer?.disconnect();
            window.removeEventListener("resize", updateStickyTop);
            window.removeEventListener("artly:sticky-recalc", updateStickyTop);
        };
    }, []);

    return (
        <div ref={layerRef} className={`artly-sticky-layer ${className}`.trim()}>
            {showGrid && <div className="artly-stack-grid-bg" aria-hidden="true" />}
            {children}
        </div>
    );
}
