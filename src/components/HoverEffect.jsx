import { useState, useCallback } from "react";
import { Link } from "react-router-dom";

export function HoverEffect({ items, className = "" }) {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [highlightStyle, setHighlightStyle] = useState({
    top: 0,
    left: 0,
    width: 0,
    height: 0,
    opacity: 0,
  });

  const handleMouseEnter = useCallback((idx, event) => {
    const el = event.currentTarget;
    setHoveredIndex(idx);
    setHighlightStyle({
      top: el.offsetTop,
      left: el.offsetLeft,
      width: el.offsetWidth,
      height: el.offsetHeight,
      opacity: 1,
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setHoveredIndex(null);
    setHighlightStyle((prev) => ({
      ...prev,
      opacity: 0,
    }));
  }, []);

  return (
    <div
      className={`artly-hover-grid ${className}`}
      onMouseLeave={handleMouseLeave}
    >
      <span
        aria-hidden="true"
        className="artly-hover-bg"
        style={{
          transform: `translate3d(${highlightStyle.left}px, ${highlightStyle.top}px, 0)`,
          width: `${highlightStyle.width}px`,
          height: `${highlightStyle.height}px`,
          opacity: highlightStyle.opacity,
        }}
      />

      {items.map((item, idx) => {
        const isHovered = hoveredIndex === idx;
        const itemClassName = `artly-hover-link ${
          isHovered ? "is-hovered" : ""
        }`;
        const itemKey =
          item.id || (item.link ? item.link + item.title : item.title);
        const cardContent = (
          <Card>
            {item.icon ? (
              <div className="artly-hover-card-icon">{item.icon}</div>
            ) : null}
            {item.eyebrow ? (
              <span className="artly-hover-card-eyebrow">{item.eyebrow}</span>
            ) : null}
            <CardTitle>{item.title}</CardTitle>
            <CardDescription>{item.description}</CardDescription>
          </Card>
        );

        if (item.link) {
          return (
            <Link
              to={item.link}
              key={itemKey}
              className={itemClassName}
              onMouseEnter={(e) => handleMouseEnter(idx, e)}
              onFocus={(e) => handleMouseEnter(idx, e)}
              onBlur={handleMouseLeave}
            >
              {cardContent}
            </Link>
          );
        }

        return (
          <div
            key={itemKey}
            tabIndex={0}
            className={itemClassName}
            onMouseEnter={(e) => handleMouseEnter(idx, e)}
            onFocus={(e) => handleMouseEnter(idx, e)}
            onBlur={handleMouseLeave}
          >
            {cardContent}
          </div>
        );
      })}
    </div>
  );
}

function Card({ className = "", children }) {
  return (
    <div className={`artly-hover-card ${className}`}>
      <div className="artly-hover-card-body">
        <div className="artly-hover-card-inner">{children}</div>
      </div>
    </div>
  );
}

function CardTitle({ className = "", children }) {
  return <h4 className={`artly-hover-card-title ${className}`}>{children}</h4>;
}

function CardDescription({ className = "", children }) {
  return <p className={`artly-hover-card-desc ${className}`}>{children}</p>;
}

export default HoverEffect;
