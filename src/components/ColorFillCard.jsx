import { useState, useRef, useCallback } from "react";

export function ColorFillCard({
  children,
  title,
  description,
  icon,
  baseColor = "#ffffff",
  fillColor = "#0b4da2",
  textColor = "#09090b",
  fillTextColor = "#ffffff",
  secondaryTextColor = "#475569",
  fillSecondaryTextColor = "#e2e8f0",
  borderColor = "rgba(11, 77, 162, 0.16)",
  fillBorderColor = "#0b4da2",
  glowColor = "rgba(11, 77, 162, 0.25)",
  glow = true,
  duration = 1600,
  easing = "cubic-bezier(0.22, 1, 0.36, 1)",
  origin = "bottom-left",
  lift = -4,
  trigger = "hover",
  isFilled: controlledFilled,
  onFillChange,
  className = "",
  style = {},
  onMouseEnter: propOnMouseEnter,
  onMouseMove: propOnMouseMove,
  onMouseLeave: propOnMouseLeave,
  onClick: propOnClick,
  ...restProps
}) {
  const cardRef = useRef(null);
  const [internalFilled, setInternalFilled] = useState(false);
  const [mouseOrigin, setMouseOrigin] = useState({ x: 0, y: 100 });

  const isFilled =
    controlledFilled !== undefined ? controlledFilled : internalFilled;

  const getStaticOrigin = useCallback(() => {
    switch (origin) {
      case "bottom-left":
        return "0% 100%";
      case "bottom-right":
        return "100% 100%";
      case "top-left":
        return "0% 0%";
      case "top-right":
        return "100% 0%";
      case "center":
        return "50% 50%";
      default:
        return "0% 100%";
    }
  }, [origin]);

  const updateMouseOrigin = useCallback((e) => {
    if (!cardRef.current || !e) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = Math.round(((e.clientX - rect.left) / rect.width) * 100);
    const y = Math.round(((e.clientY - rect.top) / rect.height) * 100);
    setMouseOrigin({ x, y });
  }, []);

  const handleMouseEnter = (e) => {
    if (origin === "mouse") updateMouseOrigin(e);
    if (trigger === "hover") {
      setInternalFilled(true);
      onFillChange?.(true);
    }
    propOnMouseEnter?.(e);
  };

  const handleMouseMove = (e) => {
    if (origin === "mouse" && !isFilled) {
      updateMouseOrigin(e);
    }
    propOnMouseMove?.(e);
  };

  const handleMouseLeave = (e) => {
    if (trigger === "hover") {
      setInternalFilled(false);
      onFillChange?.(false);
    }
    propOnMouseLeave?.(e);
  };

  const handleClick = (e) => {
    if (trigger === "click") {
      if (origin === "mouse" && !isFilled) updateMouseOrigin(e);
      const next = !isFilled;
      setInternalFilled(next);
      onFillChange?.(next);
    }
    propOnClick?.(e);
  };

  const currentOriginStr =
    origin === "mouse"
      ? `${mouseOrigin.x}% ${mouseOrigin.y}%`
      : getStaticOrigin();

  return (
    <div
      ref={cardRef}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      className={`artly-color-fill-card ${isFilled ? "is-filled" : ""} ${className}`}
      style={{
        backgroundColor: baseColor,
        borderColor: isFilled ? fillBorderColor : borderColor,
        transform: isFilled ? `translateY(${lift}px)` : "translateY(0)",
        boxShadow:
          isFilled && glow
            ? `0 16px 40px -10px ${glowColor}, 0 0 24px -4px ${glowColor}`
            : "0 4px 20px -6px rgba(11, 77, 162, 0.08)",
        ...style,
      }}
      {...restProps}
    >
      <div
        className="artly-color-fill-flood"
        style={{
          background: fillColor,
          clipPath: isFilled
            ? `circle(142% at ${currentOriginStr})`
            : `circle(0% at ${currentOriginStr})`,
          transition: `clip-path ${duration}ms ${easing}`,
        }}
        aria-hidden="true"
      />

      <div
        className="artly-color-fill-content"
        style={{
          color: isFilled ? fillTextColor : textColor,
          transition: `color ${duration}ms ${easing}`,
        }}
      >
        {icon && (
          <div
            className="artly-color-fill-icon"
            style={{
              color: isFilled ? fillTextColor : textColor,
              transition: `color ${duration}ms ${easing}`,
            }}
          >
            {icon}
          </div>
        )}
        {title && (
          <h3
            className="artly-color-fill-title"
            style={{
              color: isFilled ? fillTextColor : textColor,
              transition: `color ${duration}ms ${easing}`,
            }}
          >
            {title}
          </h3>
        )}
        {description && (
          <p
            className="artly-color-fill-desc"
            style={{
              color: isFilled ? fillSecondaryTextColor : secondaryTextColor,
              transition: `color ${duration}ms ${easing}`,
            }}
          >
            {description}
          </p>
        )}
        {children}
      </div>
    </div>
  );
}

export default ColorFillCard;
