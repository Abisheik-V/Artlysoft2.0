import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import artlysoftLogo from "../assets/images/logo/artlysoft-logo.png";

const CAPABILITIES = [
  {
    icon: "bi-code-slash",
    secondaryIcon: "bi-stars",
    title: "PRODUCT ENGINEERING",
    description:
      "Full-stack development with modern frameworks, scalable architectures, and best practices for web and mobile applications.",
    position: "left",
    href: "/services/web",
  },
  {
    icon: "bi-cpu",
    secondaryIcon: "bi-check-circle-fill",
    title: "DATA & AI",
    description:
      "Advanced analytics, machine learning, and AI-powered solutions to unlock insights from your data.",
    position: "left",
    href: "/services/ai",
  },
  {
    icon: "bi-gear-wide-connected",
    secondaryIcon: "bi-lightning-fill",
    title: "INTELLIGENT AUTOMATION",
    description:
      "RPA, process mining, and AI-driven automation to streamline operations and boost efficiency.",
    position: "left",
    href: "/solutions/automations",
  },
  {
    icon: "bi-cloud-check",
    secondaryIcon: "bi-stars",
    title: "CLOUD SERVICES",
    description:
      "Multi-cloud expertise across AWS, Azure, and GCP for scalable, secure, and cost-effective solutions.",
    position: "right",
    href: "/services/cloud",
  },
  {
    icon: "bi-shield-check",
    secondaryIcon: "bi-check-circle-fill",
    title: "CYBERSECURITY",
    description:
      "Comprehensive security solutions to protect your digital assets and ensure compliance.",
    position: "right",
    href: "/services/devops",
  },
  {
    icon: "bi-diagram-3",
    secondaryIcon: "bi-lightning-fill",
    title: "DIGITAL TRANSFORMATION",
    description:
      "End-to-end digital transformation strategies to modernize your business processes.",
    position: "right",
    href: "/services/it-consulting",
  },
];

const STATS = [
  { icon: "bi-award", value: 50, label: "Satisfied Clients", suffix: "+" },
  { icon: "bi-people", value: 200, label: "Project", suffix: "+" },
  { icon: "bi-calendar-check", value: 2, label: "Years Experience", suffix: "+" },
  { icon: "bi-graph-up-arrow", value: 50, label: "Export Team Members", suffix: "+" },
];

function CapabilityItem({ icon, secondaryIcon, title, description, href }) {
  return (
    <Link to={href} className="artly-cap-item">
      <div className="artly-cap-item-head">
        <div className="artly-cap-icon-box">
          <i className={`bi ${icon}`} aria-hidden="true" />
          <span className="artly-cap-badge" aria-hidden="true">
            <i className={`bi ${secondaryIcon}`} />
          </span>
        </div>
        <h3 className="artly-cap-item-title">{title}</h3>
      </div>

      <p className="artly-cap-item-desc">{description}</p>

      <div className="artly-cap-learn-more">
        <span>Learn more</span>
        <i className="bi bi-arrow-right" aria-hidden="true" />
      </div>
    </Link>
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
  const leftCapabilities = CAPABILITIES.filter((c) => c.position === "left");
  const rightCapabilities = CAPABILITIES.filter((c) => c.position === "right");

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

        <div className="artly-cap-grid">
          <div className="artly-cap-col" data-aos="fade-right">
            {leftCapabilities.map((item) => (
              <CapabilityItem
                key={item.title}
                icon={item.icon}
                secondaryIcon={item.secondaryIcon}
                title={item.title}
                description={item.description}
                href={item.href}
              />
            ))}
          </div>

          <div
            className="artly-cap-center"
            data-aos="zoom-in"
            data-aos-delay="100"
          >
            <div className="artly-cap-media-wrap">
              <div className="artly-cap-media-frame artly-cap-logo-frame">
                <img
                  src={artlysoftLogo}
                  alt="Artlysoft logo"
                  loading="lazy"
                  decoding="async"
                  className="artly-cap-logo-img"
                />
              </div>
              <div className="artly-cap-media-outline" aria-hidden="true" />
              <div
                className="artly-cap-orb artly-cap-orb-top"
                aria-hidden="true"
              />
              <div
                className="artly-cap-orb artly-cap-orb-bottom"
                aria-hidden="true"
              />
            </div>
          </div>

          <div className="artly-cap-col" data-aos="fade-left">
            {rightCapabilities.map((item) => (
              <CapabilityItem
                key={item.title}
                icon={item.icon}
                secondaryIcon={item.secondaryIcon}
                title={item.title}
                description={item.description}
                href={item.href}
              />
            ))}
          </div>
        </div>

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

        <div className="artly-cap-cta" data-aos="fade-up" data-aos-delay="120">
          <div className="artly-cap-cta-text">
            <h3 className="artly-cap-cta-title">
              Ready to accelerate your digital transformation?
            </h3>
            <p className="artly-cap-cta-desc">
              Let&apos;s engineer scalable, future-ready solutions together.
            </p>
          </div>
          <Link to="/contact/enquiry" className="artly-cap-cta-btn">
            <span>Get Started</span>
            <i className="bi bi-arrow-right" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
