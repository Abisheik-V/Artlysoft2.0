import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { LazyMotion, domAnimation, m, useInView } from "motion/react";
import {
  ArrowRight,
  Cloud,
  Code2,
  Compass,
  Cpu,
  ShieldCheck,
  Workflow,
} from "lucide-react";

const CAPABILITIES = [
  {
    number: "01",
    Icon: Code2,
    title: "PRODUCT ENGINEERING",
    description:
      "Full-stack development with modern frameworks, scalable architectures, and best practices for web and mobile applications.",
    gradient: "linear-gradient(135deg, #dbeafe 0%, #eff6ff 55%, #e0f2fe 100%)",
    href: "/services/web",
  },
  {
    number: "02",
    Icon: Cpu,
    title: "DATA & AI",
    description:
      "Advanced analytics, machine learning, and AI-powered solutions to unlock insights from your data.",
    gradient: "linear-gradient(135deg, #e0e7ff 0%, #eef2ff 55%, #f5f3ff 100%)",
    href: "/services/ai",
  },
  {
    number: "03",
    Icon: Workflow,
    title: "INTELLIGENT AUTOMATION",
    description:
      "RPA, process mining, and AI-driven automation to streamline operations and boost efficiency.",
    gradient: "linear-gradient(135deg, #cffafe 0%, #ecfeff 55%, #e0f2fe 100%)",
    href: "/solutions/automations",
  },
  {
    number: "04",
    Icon: Cloud,
    title: "CLOUD SERVICES",
    description:
      "Multi-cloud expertise across AWS, Azure, and GCP for scalable, secure, and cost-effective solutions.",
    gradient: "linear-gradient(135deg, #d1fae5 0%, #ecfdf5 55%, #e0f2fe 100%)",
    href: "/services/cloud",
  },
  {
    number: "05",
    Icon: ShieldCheck,
    title: "CYBERSECURITY",
    description:
      "Comprehensive security solutions to protect your digital assets and ensure compliance.",
    gradient: "linear-gradient(135deg, #fef3c7 0%, #fffbeb 55%, #e0f2fe 100%)",
    href: "/services/devops",
  },
  {
    number: "06",
    Icon: Compass,
    title: "DIGITAL TRANSFORMATION",
    description:
      "End-to-end digital transformation strategies to modernize your business processes.",
    gradient: "linear-gradient(135deg, #dbeafe 0%, #f1f5f9 55%, #e0e7ff 100%)",
    href: "/services/it-consulting",
  },
];

const STATS = [
  { icon: "bi-award", value: 50, label: "Satisfied Clients", suffix: "+" },
  { icon: "bi-people", value: 200, label: "Project", suffix: "+" },
  { icon: "bi-calendar-check", value: 2, label: "Years Experience", suffix: "+" },
  { icon: "bi-graph-up-arrow", value: 50, label: "Export Team Members", suffix: "+" },
];

const CARD_VARIANTS = {
  hidden: { opacity: 0, y: 40 },
  visible: (index) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      delay: index * 0.08,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

function ServiceCard({ service, index }) {
  const Icon = service.Icon;

  return (
    <m.div
      custom={index}
      variants={CARD_VARIANTS}
      className="artly-scard-wrap"
      style={{ "--artly-card-index": index }}
    >
      <Link
        to={service.href}
        className="artly-scard"
        style={{ backgroundImage: service.gradient }}
      >
        <div className="artly-scard-top">
          <span className="artly-scard-num">( {service.number} )</span>
          <Icon className="artly-scard-icon" strokeWidth={1.6} aria-hidden="true" />
        </div>

        <div className="artly-scard-bottom">
          <h3 className="artly-scard-title">{service.title}</h3>
          <p className="artly-scard-desc">{service.description}</p>
          <span className="artly-scard-link">
            <span>Explore capability</span>
            <ArrowRight size={15} aria-hidden="true" />
          </span>
        </div>

        <div className="artly-scard-overlay" aria-hidden="true" />
      </Link>
    </m.div>
  );
}

function ServiceCarousel({ services, children }) {
  const runwayRef = useRef(null);
  const stickyRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const metricsRef = useRef({
    maxShift: 0,
    maxScroll: 0,
    stickyTop: 88,
    offsetWithinRunway: 0,
  });
  const isInView = useInView(viewportRef, { once: true, amount: 0.05 });

  useEffect(() => {
    const runway = runwayRef.current;
    const sticky = stickyRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!runway || !sticky || !viewport || !track) return;

    const stickyLayer = runway.closest(".artly-sticky-layer");
    const capSection = runway.closest(".artly-cap-section");

    const clearPinBottom = () => {
      if (stickyLayer && stickyLayer.dataset.pinBottom) {
        delete stickyLayer.dataset.pinBottom;
        window.dispatchEvent(new Event("artly:sticky-recalc"));
      }
    };

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      runway.style.removeProperty("--artly-cap-runway-h");
      track.style.transform = "translate3d(0, 0, 0)";
      clearPinBottom();
      return;
    }

    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const { maxShift, maxScroll, stickyTop, offsetWithinRunway } =
        metricsRef.current;
      if (maxShift <= 0 || maxScroll <= 0) {
        track.style.transform = window.innerWidth < 768 ? "" : "translate3d(0, 0, 0)";
        return;
      }

      const rect = runway.getBoundingClientRect();
      const traveled = Math.max(
        0,
        Math.min(maxScroll, stickyTop - offsetWithinRunway - rect.top)
      );
      const progress = traveled / maxScroll;

      track.style.transform = `translate3d(${-progress * maxShift}px, 0, 0)`;
    };

    const measure = () => {
      const isMobile = window.innerWidth < 768;
      if (isMobile) {
        runway.style.removeProperty("--artly-cap-runway-h");
        track.style.transform = "";
        metricsRef.current = {
          maxShift: 0,
          maxScroll: 0,
          stickyTop: 88,
          offsetWithinRunway: 0,
        };

        const lastCard = track.lastElementChild;
        if (lastCard && stickyLayer) {
          const lastCardTop =
            parseFloat(window.getComputedStyle(lastCard).top) || 144;
          const trackBottomPad =
            parseFloat(window.getComputedStyle(track).paddingBottom) || 0;
          const capBottomPad = capSection
            ? parseFloat(window.getComputedStyle(capSection).paddingBottom) || 0
            : 0;
          const pinBottom = Math.min(
            window.innerHeight,
            Math.round(
              lastCardTop + lastCard.offsetHeight + trackBottomPad + capBottomPad
            )
          );
          if (stickyLayer.dataset.pinBottom !== String(pinBottom)) {
            stickyLayer.dataset.pinBottom = String(pinBottom);
            window.dispatchEvent(new Event("artly:sticky-recalc"));
          }
        } else {
          clearPinBottom();
        }
        return;
      }

      const isDesktop = window.innerWidth >= 992;
      const activeSticky = isDesktop ? sticky : viewport;
      const maxShift = Math.max(0, track.scrollWidth - viewport.clientWidth);
      const stickyHeight = activeSticky.offsetHeight;
      const statsEl = sticky.firstElementChild;
      const offsetWithinRunway = isDesktop
        ? 0
        : statsEl
          ? statsEl.offsetHeight
          : 0;
      const stickyTop =
        parseFloat(window.getComputedStyle(activeSticky).top) || 88;
      const runwayHeight = offsetWithinRunway + stickyHeight + maxShift;
      runway.style.setProperty("--artly-cap-runway-h", `${runwayHeight}px`);

      const capBottomPad = capSection
        ? parseFloat(window.getComputedStyle(capSection).paddingBottom) || 0
        : 0;
      const desiredPinBottom = Math.round(stickyTop + stickyHeight + capBottomPad);
      const pinBottom = Math.min(window.innerHeight, desiredPinBottom);

      if (stickyLayer && stickyLayer.dataset.pinBottom !== String(pinBottom)) {
        stickyLayer.dataset.pinBottom = String(pinBottom);
        window.dispatchEvent(new Event("artly:sticky-recalc"));
      }

      const reachableTravel =
        maxShift + stickyHeight - (pinBottom - capBottomPad - stickyTop);

      metricsRef.current = {
        maxShift,
        maxScroll: maxShift > 0 ? Math.max(1, reachableTravel) : 0,
        stickyTop,
        offsetWithinRunway,
      };
      updateProgress();
    };

    const onScroll = () => {
      if (rafId === 0) rafId = requestAnimationFrame(updateProgress);
    };

    measure();
    const observer =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    observer?.observe(sticky);
    observer?.observe(viewport);
    observer?.observe(track);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      observer?.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      clearPinBottom();
    };
  }, []);

  return (
    <LazyMotion features={domAnimation}>
      <div ref={runwayRef} className="artly-cap-hscroll-runway">
        <div ref={stickyRef} className="artly-cap-hscroll-sticky">
          {children}
          <div
            ref={viewportRef}
            className="artly-cap-hscroll-viewport"
            role="region"
            aria-roledescription="carousel"
            aria-label="Core capabilities"
          >
            <m.div
              ref={trackRef}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className="artly-cap-hscroll-track"
            >
              {services.map((service, index) => (
                <ServiceCard key={service.number} service={service} index={index} />
              ))}
            </m.div>
          </div>
        </div>
      </div>
    </LazyMotion>
  );
}

function StatCounter({ icon, value, label, suffix }) {
  const [displayValue, setDisplayValue] = useState(0);
  const cardRef = useRef(null);
  const animRef = useRef(0);

  useEffect(() => {
    const node = cardRef.current;
    if (!node) return;

    const runAnimation = () => {
      cancelAnimationFrame(animRef.current);
      const duration = 1100;
      const startTime = performance.now();

      const tick = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const next = eased * value;
        setDisplayValue(
          Number.isInteger(value) ? Math.round(next) : Number(next.toFixed(1))
        );
        if (progress < 1) {
          animRef.current = requestAnimationFrame(tick);
        }
      };

      animRef.current = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          runAnimation();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(animRef.current);
    };
  }, [value]);

  return (
    <div ref={cardRef} className="artly-stat-card">
      <div className="artly-stat-icon">
        <i className={`bi ${icon}`} aria-hidden="true" />
      </div>
      <div className="artly-stat-value">
        <span>{displayValue}</span>
        <span>{suffix}</span>
      </div>
      <p className="artly-stat-label">{label}</p>
      <div className="artly-stat-bar" aria-hidden="true" />
    </div>
  );
}

export default function CapabilitiesSection() {
  return (
    <section
      id="capabilities-section"
      className="artly-cap-section"
      aria-labelledby="capabilities-heading"
    >
      <div className="artly-cap-glow artly-cap-glow-left" aria-hidden="true" />
      <div className="artly-cap-glow artly-cap-glow-right" aria-hidden="true" />

      <div className="artly-cap-inner">
        <div className="artly-cap-header" data-aos="fade-up">
          <span className="artly-cap-eyebrow">
            <i className="bi bi-lightning-charge-fill" aria-hidden="true" />
            <span>CORE CAPABILITIES</span>
          </span>
          <h2 id="capabilities-heading" className="artly-cap-title">
            Trusted Technology Capabilities
          </h2>
          <div className="artly-cap-divider" aria-hidden="true" />
          <p className="artly-cap-subtitle">
            We combine deep engineering expertise with modern cloud, AI, and
            security practices to build resilient digital platforms that
            accelerate business growth.
          </p>
        </div>

        <ServiceCarousel services={CAPABILITIES}>
          <div className="artly-stats-grid" data-aos="fade-up" data-aos-delay="80">
            {STATS.map((stat) => (
              <StatCounter
                key={stat.label}
                icon={stat.icon}
                value={stat.value}
                label={stat.label}
                suffix={stat.suffix}
              />
            ))}
          </div>
        </ServiceCarousel>
      </div>
    </section>
  );
}
