import { motion } from "motion/react";

export function ContainerScroll({ children, className = "", style, ref, ...props }) {
    return (
        <div
            ref={ref}
            className={`artly-cards-scroll ${className}`.trim()}
            style={{ perspective: "1000px", ...style }}
            {...props}
        >
            {children}
        </div>
    );
}

export function CardSticky({
    index,
    baseTop = 92,
    incrementY = 16,
    incrementZ = 10,
    children,
    className = "",
    style,
    ref,
    ...props
}) {
    const y = baseTop + index * incrementY;
    const zIndex = (index + 1) * incrementZ;

    return (
        <motion.div
            ref={ref}
            layout="position"
            style={{
                top: y,
                zIndex,
                backfaceVisibility: "hidden",
                ...style,
            }}
            className={`artly-card-sticky ${className}`.trim()}
            {...props}
        >
            {children}
        </motion.div>
    );
}
