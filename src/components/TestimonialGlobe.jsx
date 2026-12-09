import * as React from "react";
import { flushSync } from "react-dom";
import createGlobe from "cobe";

const GLOBE_RADIUS = 0.8;
const THETA = 0.3;
const PIN_ALTITUDE = 0.05;
const DRAG_FRICTION = 0.92;
const RELEASE_GRACE_MS = 80;
const TEXTURE_RETRY_MS = [150, 600, 1500];
const TURN_MS = 1200;
const SWAP_MS = 220;
const HOLD_MS = 7000;
const DRAG_SLOP = 6;
const SWIPE_MIN = 40;
const WIDE_MIN = 620;
const FRONT_MARGIN = 0.06;

const DEFAULT_LABELS = {
  previous: "Previous review",
  next: "Next review",
  pin: "Show the review from",
};

function cx(...classes) {
  return classes.filter(Boolean).join(" ");
}

const clamp01 = (value) => Math.min(1, Math.max(0, value));
const smooth = (t) => t * t * (3 - 2 * t);

function toneOf(item, index) {
  return item.tone ?? (index % 5) + 1;
}

function toCartesian(lat, lng) {
  const la = (lat * Math.PI) / 180;
  const lo = (lng * Math.PI) / 180 - Math.PI;
  const c = Math.cos(la);
  return [-c * Math.cos(lo), Math.sin(la), c * Math.sin(lo)];
}

function project([x, y, z], phi, theta, altitude) {
  const cp = Math.cos(phi);
  const sp = Math.sin(phi);
  const ct = Math.cos(theta);
  const st = Math.sin(theta);
  const radius = GLOBE_RADIUS * (1 + altitude);
  const sx = (cp * x + sp * z) * radius;
  const sy = (sp * st * x + ct * y - cp * st * z) * radius;
  const depth = -sp * ct * x + st * y + cp * ct * z;
  return {
    x: (sx + 1) / 2,
    y: (1 - sy) / 2,
    depth,
    rim: Math.hypot(sx, sy) - GLOBE_RADIUS,
  };
}

function facingPhi(lng) {
  return (3 * Math.PI) / 2 - (lng * Math.PI) / 180;
}

function nearestTurn(from, angle) {
  const tau = Math.PI * 2;
  return angle + tau * Math.round((from - angle) / tau);
}

function pinOpacity(depth, rim) {
  if (depth >= 0) return 0.45 + 0.55 * smooth(clamp01(depth / 0.3));
  const exposed = Math.max(clamp01(rim / 0.04), clamp01(1 + depth * 8));
  return 0.45 * exposed * clamp01(1 + depth * 3);
}

function pinScale(depth) {
  return 0.62 + 0.38 * smooth(clamp01((depth + 0.2) / 0.7));
}

function easeOutExpo(t) {
  return t >= 1 ? 1 : (1 - Math.pow(2, -10 * t)) / (1 - Math.pow(2, -10));
}

function useDevicePixelRatio() {
  const [dpr, setDpr] = React.useState(() =>
    typeof window === "undefined"
      ? 1
      : Math.min(window.devicePixelRatio || 1, 2)
  );
  React.useEffect(() => {
    let query = null;
    const watch = () => {
      query?.removeEventListener("change", watch);
      setDpr(Math.min(window.devicePixelRatio || 1, 2));
      query = window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`);
      query.addEventListener("change", watch);
    };
    watch();
    return () => query?.removeEventListener("change", watch);
  }, []);
  return dpr;
}

function seededStars(count) {
  let seed = 11;
  const rand = () => {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff;
    return seed / 0x7fffffff;
  };
  const stars = [];
  while (stars.length < count) {
    const x = 0.02 + rand() * 0.96;
    const y = 0.02 + rand() * 0.96;
    if (Math.hypot(x - 0.5, y - 0.5) < 0.44) continue;
    stars.push({
      id: stars.length,
      left: x * 100,
      top: y * 100,
      size: rand() < 0.75 ? 2 : 3,
      delay: rand() * 4,
      duration: 2.5 + rand() * 3,
    });
  }
  return stars;
}

const STARS = seededStars(32);

const STAR_POINTS = Array.from({ length: 10 }, (_, k) => {
  const r = k % 2 ? 4.1 : 9.4;
  const a = (k * Math.PI) / 5 - Math.PI / 2;
  return `${(10 + r * Math.cos(a)).toFixed(2)},${(10.6 + r * Math.sin(a)).toFixed(2)}`;
}).join(" ");

function StarIcon({ className }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className={className}>
      <polygon
        points={STAR_POINTS}
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function QuoteMark({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      fill="currentColor"
    >
      <path d="M9.6 5.5C6.4 6.5 4.4 9.3 4.4 12.9v5.6h6.2v-6.2H7.7c.2-2 1.4-3.6 3.2-4.3L9.6 5.5Zm9.4 0c-3.2 1-5.2 3.8-5.2 7.4v5.6H20v-6.2h-2.9c.2-2 1.4-3.6 3.2-4.3L19 5.5Z" />
    </svg>
  );
}

function Chevron({ direction }) {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      className="artly-tg-chevron"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path
        d={direction === "left" ? "M10 3.5 5.5 8l4.5 4.5" : "M6 3.5 10.5 8 6 12.5"}
      />
    </svg>
  );
}

function Portrait({ src, className }) {
  const [failed, setFailed] = React.useState(false);

  if (failed) {
    return (
      <span className={cx("artly-tg-portrait-fallback", className)}>
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
          <circle cx="12" cy="8.5" r="4" />
          <path d="M4.5 21c.8-4.1 3.8-6.4 7.5-6.4s6.7 2.3 7.5 6.4Z" />
        </svg>
      </span>
    );
  }

  return (
    <img
      src={src}
      alt=""
      draggable={false}
      decoding="async"
      className={cx("artly-tg-portrait-img", className)}
      onError={() => setFailed(true)}
    />
  );
}

const QuoteCard = React.memo(function QuoteCard({
  item,
  index,
  tone,
  roomy,
  mode,
  cardRef,
}) {
  const rating =
    item.rating === undefined
      ? null
      : Math.max(0, Math.min(5, Math.round(item.rating)));
  const hidden = mode !== "current";
  const meta = [item.role, item.company].filter(Boolean).join(", ");

  return (
    <figure
      ref={cardRef}
      data-quote-card={mode === "current" ? "" : undefined}
      data-quote-leaving={mode === "leaving" ? "" : undefined}
      data-index={mode === "current" ? index : undefined}
      aria-hidden={hidden || undefined}
      inert={hidden}
      className={cx(
        "artly-tg-card",
        roomy ? "is-roomy" : "is-compact",
        mode === "sizer" && "is-sizer",
        mode === "leaving" && "is-leaving"
      )}
    >
      <div className="artly-tg-card-head">
        <QuoteMark className="artly-tg-quote-mark" />
        {rating !== null && (
          <span
            role="img"
            aria-label={`Rated ${rating} out of 5`}
            className="artly-tg-stars"
          >
            {[0, 1, 2, 3, 4].map((k) => (
              <StarIcon
                key={k}
                className={cx(
                  "artly-tg-star",
                  k < rating ? "is-filled" : "is-empty"
                )}
              />
            ))}
          </span>
        )}
      </div>

      <blockquote className="artly-tg-quote">
        <p>{item.quote}</p>
      </blockquote>

      <figcaption className="artly-tg-figcaption">
        <span className={cx("artly-tg-avatar-wrap", `artly-tg-tone-${tone}`)}>
          {mode !== "sizer" && <Portrait key={item.image} src={item.image} />}
        </span>
        <span className="artly-tg-author">
          <span className="artly-tg-author-name">{item.name}</span>
          {meta && <span className="artly-tg-author-meta">{meta}</span>}
        </span>
        <span className="artly-tg-location">
          <span className="artly-tg-city">{item.city}</span>
          {item.country && (
            <span className="artly-tg-country">{item.country}</span>
          )}
        </span>
      </figcaption>
    </figure>
  );
});

const Pin = React.memo(function Pin({
  item,
  index,
  tone,
  size,
  label,
  featured,
  approaching,
  pressed,
  tabbable,
  register,
  onEnter,
  onLeave,
  onPress,
  onKey,
  onFocusPin,
}) {
  return (
    <button
      ref={(el) => register(index, el)}
      type="button"
      data-pin={index}
      data-featured={featured ? "" : undefined}
      data-target={approaching ? "" : undefined}
      tabIndex={tabbable ? 0 : -1}
      aria-label={label}
      aria-current={featured ? "true" : undefined}
      aria-pressed={pressed}
      className="artly-tg-pin"
      style={{ width: size, height: size }}
      onPointerEnter={(event) => onEnter(index, event)}
      onPointerLeave={(event) => onLeave(index, event)}
      onClick={() => onPress(index)}
      onKeyDown={(event) => onKey(index, event)}
      onFocus={(event) => onFocusPin(index, event.currentTarget)}
    >
      <span
        aria-hidden="true"
        data-ping=""
        className={cx(
          "artly-tg-pin-ping",
          `artly-tg-tone-border-${tone}`,
          featured || approaching ? "is-strong" : "is-subtle"
        )}
        style={{ animationDelay: `${(index % 5) * 0.6}s` }}
      />
      <span
        data-pin-face=""
        className={cx(
          "artly-tg-pin-face",
          `artly-tg-tone-${tone}`,
          featured && "is-featured"
        )}
      >
        <Portrait key={item.image} src={item.image} />
      </span>
    </button>
  );
});

export function TestimonialGlobe({
  items,
  eyebrow,
  heading,
  caption,
  action,
  autoRotate = true,
  rotationSpeed = 0.12,
  autoplay = false,
  interval = 3500,
  active,
  onActiveChange,
  size = 440,
  labels,
  className = "",
  onFocus,
  onBlur,
  ...rest
}) {
  const text = { ...DEFAULT_LABELS, ...labels };
  const count = items.length;
  const headingId = React.useId();
  const rootRef = React.useRef(null);
  const stageRef = React.useRef(null);
  const globeBoxRef = React.useRef(null);
  const canvasHostRef = React.useRef(null);
  const pinRefs = React.useRef([]);
  const regionRef = React.useRef(null);
  const cardRef = React.useRef(null);
  const leavingRef = React.useRef(null);
  const leaderRef = React.useRef(null);
  const lineRef = React.useRef(null);
  const startDotRef = React.useRef(null);
  const endDotRef = React.useRef(null);
  const globeRef = React.useRef(null);
  const kickRef = React.useRef(() => {});
  const swipeRef = React.useRef(null);
  const writtenRef = React.useRef([]);

  const [width, setWidth] = React.useState(0);
  const [glState, setGlState] = React.useState("pending");
  const [glVersion, setGlVersion] = React.useState(0);
  const [reduced, setReduced] = React.useState(false);
  const [visible, setVisible] = React.useState(true);
  const [internal, setInternal] = React.useState(count > 0 ? 0 : null);
  const [pinned, setPinned] = React.useState(false);
  const [hoverPin, setHoverPin] = React.useState(null);
  const [cardHover, setCardHover] = React.useState(false);
  const [keyboard, setKeyboard] = React.useState(false);
  const [interacting, setInteracting] = React.useState(false);
  const [target, setTarget] = React.useState(null);
  const dpr = useDevicePixelRatio();

  const controlled = active !== undefined;
  const requested = controlled ? active : internal;
  const featured =
    requested !== null && requested >= 0 && requested < count
      ? Math.floor(requested)
      : null;

  const pad = 24;
  const inner = Math.max(0, width - pad * 2);
  const wide = inner >= WIDE_MIN;
  const diameter = Math.max(
    0,
    Math.round(
      width === 0
        ? Math.min(size, 300)
        : wide
          ? Math.min(size, inner * 0.44)
          : Math.min(size, 300, inner * 0.72)
    )
  );
  const pinSize = diameter >= 380 ? 44 : diameter >= 300 ? 38 : 34;
  const columnGap = width >= 1024 ? 72 : 36;
  const roomy = wide && Math.min(inner - diameter - columnGap, 560) >= 420;
  const ready = glState !== "pending";
  const running =
    autoplay &&
    !reduced &&
    count > 1 &&
    !pinned &&
    hoverPin === null &&
    !cardHover &&
    !keyboard &&
    !interacting &&
    visible;

  const live = React.useRef({
    phi: 0,
    theta: THETA,
    velocity: 0,
    dragging: false,
    interacting: false,
    pressed: false,
    moved: false,
    pointerId: -1,
    pressX: 0,
    pressY: 0,
    lastX: 0,
    lastMoveAt: 0,
    moveGap: 0,
    turn: null,
    vectors: [],
    longitudes: [],
    depths: [],
    size: diameter,
    pin: pinSize,
    wide,
    featured: null,
    requested: null,
    front: -1,
    spin: false,
    follow: false,
    speed: rotationSpeed,
    reduced: false,
    onScreen: true,
    started: false,
    globeX: 0,
    globeY: 0,
    anchorX: 0,
    anchorY: 0,
    anchored: false,
    leaderShown: false,
    growStart: 0,
    growing: false,
    controlled,
    pinnedNow: false,
    onChange: onActiveChange,
  });

  const handlers = React.useRef({
    arrive: () => {},
    front: () => {},
    settle: () => {},
  });

  const select = React.useCallback((index) => {
    const s = live.current;
    if (index === s.featured) return;
    s.requested = index;
    if (!s.controlled) {
      s.featured = index;
      s.growStart = performance.now();
      setInternal(index);
    }
    s.onChange?.(index);
  }, []);

  const turnTo = React.useCallback((index, commit) => {
    const s = live.current;
    const lng = s.longitudes[index];
    if (lng === undefined) return;
    if (s.turn && s.turn.index === index && s.turn.commit === commit) return;
    const to = nearestTurn(s.phi, facingPhi(lng));
    s.velocity = 0;
    if (s.reduced) {
      s.phi = to;
      s.turn = null;
      if (commit) handlers.current.arrive(index);
    } else {
      s.turn = { from: s.phi, to, start: performance.now(), index, commit };
    }
    kickRef.current();
  }, []);

  const go = React.useCallback(
    (index) => {
      select(index);
      turnTo(index, false);
    },
    [select, turnTo]
  );

  React.useLayoutEffect(() => {
    const s = live.current;
    if (s.vectors.length !== items.length) {
      s.front = -1;
      s.depths.length = items.length;
    }
    s.vectors = items.map((item) => toCartesian(item.lat, item.lng));
    s.longitudes = items.map((item) => item.lng);
    if (!s.started && diameter > 0) {
      s.started = true;
      const first = featured === null ? undefined : items[featured];
      if (first) s.phi = facingPhi(first.lng);
    }
    if (s.featured !== featured) {
      const fromHost = controlled && featured !== s.requested;
      s.featured = featured;
      s.requested = featured;
      s.growStart = performance.now();
      if (fromHost && featured !== null && s.started) turnTo(featured, false);
    }
    s.size = diameter;
    s.pin = pinSize;
    s.wide = wide;
    s.speed = rotationSpeed;
    s.reduced = reduced;
    s.controlled = controlled;
    s.pinnedNow = pinned;
    s.onChange = onActiveChange;
    s.spin = autoRotate && !reduced && !pinned && !keyboard;
    s.follow =
      (!autoplay || interacting) &&
      !pinned &&
      hoverPin === null &&
      !keyboard &&
      !cardHover;
    handlers.current = {
      arrive: (index) => {
        setTarget(null);
        select(index);
      },
      front: (index) => select(index),
      settle: () => setInteracting(false),
    };
    kickRef.current();
  });

  React.useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const measure = () => setWidth(root.clientWidth);
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    measure();
    return () => observer.disconnect();
  }, []);

  const measureAnchor = React.useCallback(() => {
    const stage = stageRef.current;
    const box = globeBoxRef.current;
    const region = regionRef.current;
    const s = live.current;
    if (!stage || !box || !region) {
      s.anchored = false;
      return;
    }
    const sr = stage.getBoundingClientRect();
    const br = box.getBoundingClientRect();
    const rr = region.getBoundingClientRect();
    s.globeX = br.left - sr.left;
    s.globeY = br.top - sr.top;
    s.anchorX = rr.left - sr.left;
    s.anchorY = rr.top - sr.top + Math.min(44, rr.height / 2);
    s.anchored = rr.width > 0;
    kickRef.current();
  }, []);

  React.useLayoutEffect(() => {
    measureAnchor();
    const stage = stageRef.current;
    const region = regionRef.current;
    if (!stage || !region) return;
    const observer = new ResizeObserver(measureAnchor);
    observer.observe(stage);
    observer.observe(region);
    return () => observer.disconnect();
  }, [measureAnchor, wide, diameter]);

  React.useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const s = live.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMotion = () => {
      s.reduced = motion.matches;
      setReduced(motion.matches);
      kickRef.current();
    };
    const sync = () => {
      setVisible(s.onScreen && !document.hidden);
      kickRef.current();
    };
    const observer = new IntersectionObserver((entries) => {
      const entry = entries[entries.length - 1];
      s.onScreen = entry?.isIntersecting ?? true;
      sync();
    });
    onMotion();
    motion.addEventListener("change", onMotion);
    document.addEventListener("visibilitychange", sync);
    observer.observe(root);
    return () => {
      motion.removeEventListener("change", onMotion);
      document.removeEventListener("visibilitychange", sync);
      observer.disconnect();
    };
  }, []);

  const place = React.useCallback((now) => {
    const s = live.current;
    const written = writtenRef.current;
    const { vectors, size: d, phi, theta } = s;
    let front = -1;
    let frontDepth = -Infinity;
    let featuredPoint = null;
    for (let i = 0; i < vectors.length; i++) {
      const vector = vectors[i];
      if (!vector) continue;
      const point = project(vector, phi, theta, PIN_ALTITUDE);
      s.depths[i] = point.depth;
      if (point.depth > frontDepth) {
        frontDepth = point.depth;
        front = i;
      }
      const el = pinRefs.current[i];
      if (!el) continue;
      const isFeatured = i === s.featured;
      const opacity = Math.round(pinOpacity(point.depth, point.rim) * 100) / 100;
      const scale = pinScale(point.depth);
      const z = String((isFeatured ? 100 : 0) + Math.round((point.depth + 1) * 40));
      const hit = opacity > 0.4 ? "auto" : "none";
      const prev = written[i]?.el === el ? written[i] : undefined;
      if (!prev || prev.opacity !== opacity) el.style.opacity = String(opacity);
      if (!prev || prev.z !== z) el.style.zIndex = z;
      if (!prev || prev.hit !== hit) el.style.pointerEvents = hit;
      written[i] = { el, opacity, z, hit };
      if (opacity > 0) {
        el.style.transform = `translate3d(${(point.x * d).toFixed(2)}px, ${(point.y * d).toFixed(2)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
      }
      if (isFeatured) {
        featuredPoint = {
          x: point.x * d,
          y: point.y * d,
          depth: point.depth,
          scale,
        };
      }
    }

    if (front >= 0 && front !== s.front) {
      const current = s.depths[s.front] ?? -Infinity;
      if (s.front < 0) s.front = front;
      else if (frontDepth > current + FRONT_MARGIN) {
        s.front = front;
        if (s.follow && !s.turn) handlers.current.front(front);
      }
    }

    const group = leaderRef.current;
    const line = lineRef.current;
    const startDot = startDotRef.current;
    const endDot = endDotRef.current;
    s.growing = false;
    if (!group || !line || !startDot || !endDot) return;
    const show =
      s.wide && s.anchored && !s.turn && !!featuredPoint && featuredPoint.depth > 0.15;
    if (show !== s.leaderShown) {
      s.leaderShown = show;
      group.style.opacity = show ? "1" : "0";
      if (show) s.growStart = now;
    }
    if (!show || !featuredPoint) return;
    const x0 = s.globeX + featuredPoint.x;
    const y0 = s.globeY + featuredPoint.y;
    const dx = s.anchorX - x0;
    const dy = s.anchorY - y0;
    const distance = Math.hypot(dx, dy) || 1;
    const gap = (s.pin / 2) * 1.35 * featuredPoint.scale + 6;
    const length = Math.max(0, distance - gap);
    const grow = s.reduced ? 1 : smooth(clamp01((now - s.growStart) / 360));
    s.growing = grow < 1;
    const sx = x0 + (dx / distance) * gap;
    const sy = y0 + (dy / distance) * gap;
    line.style.transform = `translate(${sx.toFixed(2)}px, ${sy.toFixed(2)}px) rotate(${Math.atan2(dy, dx).toFixed(4)}rad) scaleX(${Math.max(0.001, length * grow).toFixed(2)})`;
    startDot.style.transform = `translate(${sx.toFixed(2)}px, ${sy.toFixed(2)}px)`;
    endDot.style.transform = `translate(${s.anchorX.toFixed(2)}px, ${s.anchorY.toFixed(2)}px) scale(${grow >= 1 ? 1 : 0})`;
  }, []);

  React.useLayoutEffect(() => {
    place(performance.now());
  }, [place, diameter, pinSize, featured, wide, count]);

  const hasSize = diameter > 0;

  React.useEffect(() => {
    const host = canvasHostRef.current;
    if (!host || !hasSize) return;
    const canvas = document.createElement("canvas");
    canvas.style.cssText = "width:100%;height:100%;display:block";
    host.appendChild(canvas);

    const s = live.current;
    let globe = null;
    try {
      globe = createGlobe(canvas, {
        devicePixelRatio: dpr,
        width: s.size,
        height: s.size,
        phi: s.phi,
        theta: s.theta,
        dark: 0,
        diffuse: 1.0,
        mapSamples: 16000,
        mapBrightness: 2.2,
        baseColor: [0.94, 0.97, 1.0],
        markerColor: [0.04, 0.3, 0.64],
        glowColor: [0.7, 0.86, 0.98],
        markers: [],
        markerElevation: 0,
      });
    } catch {
      globe = null;
    }

    const gl = globe
      ? canvas.getContext("webgl2") ?? canvas.getContext("webgl")
      : null;
    globeRef.current = globe;

    let raf = 0;
    let last = 0;
    let renderedSize = s.size;
    let phiLabel = "";
    const isBusy = () =>
      s.dragging ||
      s.interacting ||
      s.turn !== null ||
      s.growing ||
      Math.abs(s.velocity) > 1e-4 ||
      (s.spin && s.speed !== 0);

    const frame = (now) => {
      raf = 0;
      const dt = last ? Math.min((now - last) / 1000, 0.1) : 0;
      last = now;
      const turn = s.turn;
      if (turn) {
        const t = s.reduced ? 1 : clamp01((now - turn.start) / TURN_MS);
        s.phi = turn.from + (turn.to - turn.from) * easeOutExpo(t);
        s.velocity = 0;
        if (t >= 1) {
          s.turn = null;
          s.phi = turn.to;
          if (turn.commit) handlers.current.arrive(turn.index);
        }
      } else if (!s.dragging) {
        if (Math.abs(s.velocity) > 1e-4) {
          const steps = dt * 60;
          s.phi += s.velocity * steps;
          s.velocity *= Math.pow(DRAG_FRICTION, steps);
        } else {
          s.velocity = 0;
          if (s.spin) s.phi += s.speed * dt;
        }
      }
      if (s.interacting && !s.dragging && s.velocity === 0) {
        s.interacting = false;
        handlers.current.settle();
      }
      if (globe) {
        if (s.size !== renderedSize) {
          renderedSize = s.size;
          globe.update({
            phi: s.phi,
            theta: s.theta,
            width: s.size,
            height: s.size,
          });
        } else {
          globe.update({ phi: s.phi, theta: s.theta });
        }
      }
      place(now);
      const label = s.phi.toFixed(2);
      if (label !== phiLabel) {
        phiLabel = label;
        host.dataset.phi = label;
      }
      if (isBusy() && s.onScreen && !document.hidden) {
        raf = requestAnimationFrame(frame);
      } else {
        last = 0;
      }
    };

    kickRef.current = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };
    kickRef.current();

    const retries = TEXTURE_RETRY_MS.map((ms) =>
      window.setTimeout(() => kickRef.current(), ms)
    );

    const onLost = (event) => {
      event.preventDefault();
      setGlState("unavailable");
    };
    const onRestored = () => setGlVersion((v) => v + 1);
    canvas.addEventListener("webglcontextlost", onLost);
    canvas.addEventListener("webglcontextrestored", onRestored);
    setGlState(gl ? "ready" : "unavailable");

    return () => {
      cancelAnimationFrame(raf);
      retries.forEach((id) => window.clearTimeout(id));
      canvas.removeEventListener("webglcontextlost", onLost);
      canvas.removeEventListener("webglcontextrestored", onRestored);
      kickRef.current = () => {};
      globe?.destroy();
      gl?.getExtension("WEBGL_lose_context")?.loseContext();
      globeRef.current = null;
      host.replaceChildren();
      setGlState("pending");
    };
  }, [hasSize, dpr, glVersion, place]);

  React.useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(() => {
      const next = ((live.current.featured ?? -1) + 1) % count;
      setTarget(next);
      turnTo(next, true);
    }, Math.max(0, interval - TURN_MS));
    return () => window.clearTimeout(id);
  }, [running, featured, interval, count, turnTo]);

  React.useEffect(() => {
    if (running) return;
    const s = live.current;
    if (s.turn?.commit) {
      s.turn = null;
      kickRef.current();
    }
  }, [running]);

  React.useEffect(() => {
    if (!pinned) return;
    const id = window.setTimeout(() => setPinned(false), HOLD_MS);
    const onKey = (event) => {
      if (event.key === "Escape") setPinned(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(id);
      document.removeEventListener("keydown", onKey);
    };
  }, [pinned, featured]);

  const [cards, setCards] = React.useState({
    shown: featured,
    leaving: null,
    key: 0,
  });
  if (cards.shown !== featured) {
    setCards({
      shown: featured,
      leaving: reduced ? null : cards.shown,
      key: cards.key + 1,
    });
  }

  React.useLayoutEffect(() => {
    if (cards.key === 0 || live.current.reduced) return;
    const enter = cardRef.current;
    const exit = leavingRef.current;
    enter?.animate(
      [
        { opacity: 0, transform: "translateY(14px)" },
        { opacity: 1, transform: "translateY(0)" },
      ],
      { duration: SWAP_MS, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)" }
    );
    exit?.animate(
      [
        { opacity: 1, transform: "translateY(0) scale(1)" },
        { opacity: 0, transform: "translateY(12px) scale(0.98)" },
      ],
      { duration: SWAP_MS, easing: "cubic-bezier(0.4, 0, 1, 1)", fill: "forwards" }
    );
    const key = cards.key;
    const id = window.setTimeout(
      () =>
        setCards((c) => (c.key === key ? { ...c, leaving: null } : c)),
      SWAP_MS
    );
    return () => window.clearTimeout(id);
  }, [cards.key]);

  const step = (delta) => {
    if (count === 0) return;
    go((((featured ?? (delta > 0 ? -1 : 0)) + delta) % count + count) % count);
  };

  const registerPin = React.useCallback((index, el) => {
    pinRefs.current[index] = el;
  }, []);

  const onPinEnter = React.useCallback(
    (index, event) => {
      if (event.pointerType === "touch" || live.current.dragging) return;
      flushSync(() => {
        setHoverPin(index);
        select(index);
      });
    },
    [select]
  );

  const onPinLeave = React.useCallback((index, event) => {
    if (event.pointerType === "touch") return;
    setHoverPin((current) => (current === index ? null : current));
  }, []);

  const onPinKey = React.useCallback(
    (index, event) => {
      const total = live.current.vectors.length;
      if (event.altKey || event.ctrlKey || event.metaKey || total === 0) return;
      let next;
      if (event.key === "ArrowRight") next = (index + 1) % total;
      else if (event.key === "ArrowLeft") next = (index - 1 + total) % total;
      else if (event.key === "Home") next = 0;
      else if (event.key === "End") next = total - 1;
      else return;
      event.preventDefault();
      go(next);
      pinRefs.current[next]?.focus({ preventScroll: true });
    },
    [go]
  );

  const onPinPress = React.useCallback(
    (index) => {
      const s = live.current;
      if (s.moved) {
        s.moved = false;
        return;
      }
      if (s.pinnedNow && s.featured === index) {
        setPinned(false);
        return;
      }
      select(index);
      setPinned(true);
      turnTo(index, false);
    },
    [select, turnTo]
  );

  const onPinFocus = React.useCallback(
    (index, targetEl) => {
      if (!targetEl.matches(":focus-visible")) return;
      select(index);
      if ((live.current.depths[index] ?? -1) < 0.55) turnTo(index, false);
    },
    [select, turnTo]
  );

  const beginDrag = (event) => {
    const s = live.current;
    s.dragging = true;
    s.interacting = true;
    s.turn = null;
    event.currentTarget.setPointerCapture(event.pointerId);
    setInteracting(true);
    kickRef.current();
  };

  const endDrag = () => {
    const s = live.current;
    s.dragging = false;
    s.pressed = false;
    s.pointerId = -1;
    kickRef.current();
  };

  const tabStop = featured ?? 0;
  const avg = (() => {
    const rated = items.filter((item) => typeof item.rating === "number");
    if (rated.length === 0) return null;
    return (
      rated.reduce((sum, item) => sum + (item.rating ?? 0), 0) / rated.length
    ).toFixed(1);
  })();
  const countries = new Set(items.map((item) => item.country ?? item.city)).size;
  const shownItem = cards.shown === null ? undefined : items[cards.shown];
  const leavingItem = cards.leaving === null ? undefined : items[cards.leaving];

  return (
    <section
      {...rest}
      ref={rootRef}
      data-slot="testimonial-globe"
      data-layout={wide ? "wide" : "stacked"}
      data-active={featured ?? ""}
      data-paused={pinned ? "true" : "false"}
      data-autoplay={running ? "running" : "held"}
      data-gl={glState}
      aria-labelledby={rest["aria-labelledby"] ?? (heading ? headingId : undefined)}
      className={cx("artly-tg-section", className)}
      onFocus={(event) => {
        onFocus?.(event);
        if (event.target.matches(":focus-visible")) setKeyboard(true);
      }}
      onBlur={(event) => {
        onBlur?.(event);
        const next = event.relatedTarget;
        if (!next || !event.currentTarget.contains(next)) setKeyboard(false);
      }}
    >
      <div
        ref={stageRef}
        className={cx("artly-tg-stage", wide ? "is-wide" : "is-stacked")}
        style={
          wide
            ? {
                gridTemplateColumns: `${diameter}px minmax(0, 36rem)`,
                columnGap,
              }
            : undefined
        }
      >
        <header
          data-aos="fade-up"
          className={cx("artly-tg-header", wide ? "is-wide" : "is-stacked")}
        >
          {eyebrow && <p className="artly-tg-eyebrow">{eyebrow}</p>}
          {heading && (
            <h2 id={headingId} className="artly-tg-heading">
              {heading}
            </h2>
          )}
          {caption && <p className="artly-tg-caption">{caption}</p>}

          <div className="artly-tg-stats-bar">
            <dl className="artly-tg-dl">
              <div className="artly-tg-dl-item">
                <dd className="artly-tg-dd">{count}</dd>
                <dt className="artly-tg-dt">
                  {count === 1 ? "review" : "reviews"}
                </dt>
              </div>
              {avg !== null && (
                <>
                  <span aria-hidden="true" className="artly-tg-sep" />
                  <div className="artly-tg-dl-item">
                    <dd className="artly-tg-dd artly-tg-dd-avg">
                      <StarIcon className="artly-tg-avg-star" />
                      {avg}
                    </dd>
                    <dt className="artly-tg-dt">average</dt>
                  </div>
                </>
              )}
              <span aria-hidden="true" className="artly-tg-sep" />
              <div className="artly-tg-dl-item">
                <dd className="artly-tg-dd">{countries}</dd>
                <dt className="artly-tg-dt">
                  {countries === 1 ? "country" : "countries"}
                </dt>
              </div>
            </dl>
            {action}
          </div>
        </header>

        <div
          ref={globeBoxRef}
          data-globe-box=""
          data-aos="fade"
          data-aos-delay="100"
          className={cx("artly-tg-globe-box", wide && "is-wide")}
          style={{ width: diameter, height: diameter }}
          onPointerDown={(event) => {
            if (
              !event.isPrimary ||
              (event.pointerType === "mouse" && event.button !== 0)
            ) {
              return;
            }
            const s = live.current;
            s.pressed = true;
            s.moved = false;
            s.pointerId = event.pointerId;
            s.pressX = s.lastX = event.clientX;
            s.pressY = event.clientY;
            s.lastMoveAt = event.timeStamp;
            s.moveGap = 0;
            s.velocity = 0;
            if (!event.target.closest("[data-pin]")) beginDrag(event);
          }}
          onPointerMove={(event) => {
            const s = live.current;
            if (!s.pressed || event.pointerId !== s.pointerId) return;
            if (!s.dragging) {
              if (
                Math.hypot(event.clientX - s.pressX, event.clientY - s.pressY) <
                DRAG_SLOP
              ) {
                return;
              }
              s.moved = true;
              beginDrag(event);
            }
            const now = event.timeStamp;
            const delta =
              ((event.clientX - s.lastX) / Math.max(s.size, 1)) * Math.PI;
            const elapsed = Math.max(now - s.lastMoveAt, 1);
            s.moveGap = elapsed;
            s.lastX = event.clientX;
            s.lastMoveAt = now;
            s.phi += delta;
            s.velocity = (delta / elapsed) * (1000 / 60);
            if (Math.abs(event.clientX - s.pressX) > DRAG_SLOP) s.moved = true;
          }}
          onPointerUp={(event) => {
            const s = live.current;
            if (event.pointerId !== s.pointerId) return;
            if (s.dragging) {
              const grace = Math.min(
                250,
                Math.max(RELEASE_GRACE_MS, s.moveGap * 1.5)
              );
              if (s.reduced || event.timeStamp - s.lastMoveAt > grace) {
                s.velocity = 0;
              }
              if (event.currentTarget.hasPointerCapture(event.pointerId)) {
                event.currentTarget.releasePointerCapture(event.pointerId);
              }
            }
            endDrag();
          }}
          onPointerCancel={() => {
            live.current.velocity = 0;
            endDrag();
          }}
          onLostPointerCapture={(event) => {
            if (event.pointerId === live.current.pointerId) endDrag();
          }}
        >
          <div aria-hidden="true" className="artly-tg-stars-bg">
            {STARS.map((star) => (
              <span
                key={star.id}
                className="artly-tg-star-dot"
                style={{
                  left: `${star.left}%`,
                  top: `${star.top}%`,
                  width: star.size,
                  height: star.size,
                  animationDelay: `${star.delay}s`,
                  animationDuration: `${star.duration}s`,
                }}
              />
            ))}
          </div>

          {glState === "unavailable" && (
            <div
              aria-hidden="true"
              data-globe-fallback=""
              className="artly-tg-fallback"
            >
              <svg
                viewBox="0 0 100 100"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.6"
              >
                <ellipse cx="50" cy="50" rx="50" ry="14" />
                <ellipse cx="50" cy="50" rx="50" ry="32" />
                <line x1="0" y1="50" x2="100" y2="50" />
                <ellipse cx="50" cy="50" rx="18" ry="50" />
                <ellipse cx="50" cy="50" rx="36" ry="50" />
                <line x1="50" y1="0" x2="50" y2="100" />
              </svg>
            </div>
          )}

          <div
            ref={canvasHostRef}
            data-globe=""
            aria-hidden="true"
            className={cx("artly-tg-canvas-host", ready && "is-ready")}
          />

          <div className="artly-tg-pins-layer">
            {items.map((item, i) => (
              <Pin
                key={item.id}
                item={item}
                index={i}
                tone={toneOf(item, i)}
                size={pinSize}
                label={`${text.pin} ${item.name}, ${item.city}`}
                featured={i === featured}
                approaching={running && target === i}
                pressed={i === featured && pinned}
                tabbable={i === tabStop}
                register={registerPin}
                onEnter={onPinEnter}
                onLeave={onPinLeave}
                onPress={onPinPress}
                onKey={onPinKey}
                onFocusPin={onPinFocus}
              />
            ))}
          </div>
        </div>

        <div
          data-aos="fade-up"
          data-aos-delay="140"
          className={cx("artly-tg-card-col", wide ? "is-wide" : "is-stacked")}
          onPointerEnter={(event) => {
            if (event.pointerType !== "touch") setCardHover(true);
          }}
          onPointerLeave={(event) => {
            if (event.pointerType !== "touch") setCardHover(false);
          }}
        >
          <span aria-hidden="true" className="artly-tg-card-shadow" />

          <div
            ref={regionRef}
            data-quote-region=""
            aria-live={running ? "off" : "polite"}
            aria-atomic="true"
            className="artly-tg-card-stack"
            onPointerDown={(event) => {
              if (event.pointerType === "mouse") return;
              swipeRef.current = {
                id: event.pointerId,
                x: event.clientX,
                y: event.clientY,
              };
            }}
            onPointerUp={(event) => {
              const swipe = swipeRef.current;
              if (!swipe || swipe.id !== event.pointerId) return;
              swipeRef.current = null;
              const dx = event.clientX - swipe.x;
              const dy = event.clientY - swipe.y;
              if (Math.abs(dx) > SWIPE_MIN && Math.abs(dx) > Math.abs(dy) * 1.5) {
                step(dx < 0 ? 1 : -1);
              }
            }}
            onPointerCancel={() => {
              swipeRef.current = null;
            }}
          >
            {items.map((item, i) => (
              <QuoteCard
                key={`sizer-${item.id}`}
                item={item}
                index={i}
                tone={toneOf(item, i)}
                roomy={roomy}
                mode="sizer"
              />
            ))}
            {leavingItem && cards.leaving !== null && (
              <QuoteCard
                key={`leaving-${cards.key}`}
                cardRef={leavingRef}
                item={leavingItem}
                index={cards.leaving}
                tone={toneOf(leavingItem, cards.leaving)}
                roomy={roomy}
                mode="leaving"
              />
            )}
            {shownItem && cards.shown !== null && (
              <QuoteCard
                key={`card-${cards.key}`}
                cardRef={cardRef}
                item={shownItem}
                index={cards.shown}
                tone={toneOf(shownItem, cards.shown)}
                roomy={roomy}
                mode="current"
              />
            )}
          </div>

          {count > 1 && (
            <div className={cx("artly-tg-controls", roomy && "is-roomy")}>
              <button
                type="button"
                aria-label={text.previous}
                className="artly-tg-nav-btn"
                onClick={() => step(-1)}
              >
                <Chevron direction="left" />
              </button>
              <span className="artly-tg-counter">
                {featured === null ? "–" : featured + 1} / {count}
              </span>
              <button
                type="button"
                aria-label={text.next}
                className="artly-tg-nav-btn"
                onClick={() => step(1)}
              >
                <Chevron direction="right" />
              </button>
            </div>
          )}
        </div>

        {wide && (
          <svg aria-hidden="true" data-leader="" className="artly-tg-leader">
            <g ref={leaderRef} className="artly-tg-leader-group">
              <line
                ref={lineRef}
                x1="0"
                y1="0"
                x2="1"
                y2="0"
                stroke="currentColor"
                strokeOpacity="0.38"
                strokeWidth="1.2"
                vectorEffect="non-scaling-stroke"
              />
              <circle
                ref={startDotRef}
                r="2.5"
                className="artly-tg-leader-start"
              />
              <circle
                ref={endDotRef}
                r="3.5"
                className="artly-tg-leader-end"
                strokeWidth="1.2"
              />
            </g>
          </svg>
        )}
      </div>
    </section>
  );
}

export default TestimonialGlobe;
