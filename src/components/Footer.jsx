import { useState } from "react";
import { Link } from "react-router-dom";
import artlysoftLogo from "../assets/images/logo/artlysoft-logo.png";

function BrandIcon({ d, className = "artly-social-svg" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d={d} />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <BrandIcon d="M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57L9 21.07c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.08-.74.09-.73.09-.73 1.2.09 1.83 1.24 1.83 1.24 1.08 1.83 2.81 1.3 3.5 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.42.36.81 1.1.81 2.22l-.01 3.29c0 .31.2.69.82.57A12 12 0 0 0 12 .3" />
  );
}

function LinkedInIcon() {
  return (
    <BrandIcon d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  );
}

function XIcon() {
  return (
    <BrandIcon d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932zM17.61 20.644h2.039L6.486 3.24H4.298z" />
  );
}

function YouTubeIcon() {
  return (
    <BrandIcon d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  );
}

function StatusDot({ pulse = true }) {
  return (
    <span aria-hidden="true" className="artly-status-dot-wrap">
      {pulse && <span className="artly-status-dot-halo" />}
      <span className="artly-status-dot" />
    </span>
  );
}

const FOOTER_COLUMNS = [
  {
    title: "Services",
    links: [
      { label: "Web", href: "/services/web" },
      { label: "Mobile", href: "/services/mobile" },
      { label: "AI", href: "/services/ai" },
      { label: "DevOps", href: "/services/devops" },
      { label: "Cloud", href: "/services/cloud" },
      { label: "IT Consulting", href: "/services/it-consulting" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "Enterprise Software", href: "/solutions/enterprise-software" },
      { label: "SaaS", href: "/solutions/saas" },
      { label: "Automations", href: "/solutions/automations" },
      { label: "TalentOs", href: "/products/talentos" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Home", href: "/" },
      { label: "Company", href: "/about/company" },
      { label: "Leadership", href: "/about/leadership" },
      { label: "Our Journey", href: "/about/our-journey" },
      { label: "Partnerships", href: "/partnerships" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "Open Positions", href: "/careers/open-positions" },
      { label: "Enquiry", href: "/contact/enquiry" },
      { label: "Business Contact", href: "/contact/business-contact" },
    ],
  },
];

const CURRENT_YEAR = new Date().getFullYear();

const SOCIALS = [
  { name: "GitHub", href: "https://github.com", Icon: GitHubIcon },
  { name: "X", href: "https://x.com", Icon: XIcon },
  { name: "LinkedIn", href: "https://linkedin.com", Icon: LinkedInIcon },
  { name: "YouTube", href: "https://youtube.com", Icon: YouTubeIcon },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (event) => {
    event.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="artly-footer">
      <div className="artly-footer-container artly-footer-top">
        <div
          className="artly-footer-grid"
          data-aos="fade-up"
          data-aos-offset="0"
        >
          <div className="artly-footer-brand-col">
            <Link to="/" className="artly-brand">
              <img
                src={artlysoftLogo}
                alt="Artlysoft logo"
                className="artly-brand-logo"
              />
              <span className="artly-brand-name">Artlysoft Private Limited</span>
            </Link>

            <p className="artly-footer-tagline">
              Engineering scalable software, cloud, and AI solutions for modern
              enterprises. Subscribe for product updates and engineering
              insights.
            </p>

            <form className="artly-footer-form" onSubmit={handleSubscribe}>
              <label htmlFor="artly-footer-email" className="visually-hidden">
                Email address
              </label>
              <input
                id="artly-footer-email"
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (subscribed) setSubscribed(false);
                }}
                placeholder="you@company.com"
                autoComplete="email"
                className="artly-footer-input"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="artly-footer-submit"
              >
                <i className="bi bi-arrow-right" aria-hidden="true" />
              </button>
            </form>

            {subscribed && (
              <p className="artly-footer-feedback" role="status">
                Thanks for subscribing to Artlysoft updates.
              </p>
            )}
          </div>

          <nav aria-label="Footer" className="artly-footer-nav">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.title}>
                <h3 className="artly-footer-col-title">{column.title}</h3>
                <ul className="artly-footer-link-list">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link to={link.href} className="artly-footer-link">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="artly-footer-bottom">
          <div className="artly-footer-meta">
            <span>
              &copy; {CURRENT_YEAR} Artlysoft. All rights reserved.
            </span>
            <Link to="/contact/enquiry" className="artly-footer-status">
              <StatusDot />
              <span>All systems operational</span>
            </Link>
          </div>

          <div className="artly-footer-socials">
            {SOCIALS.map(({ name, href, Icon }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={name}
                className="artly-social-link"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div aria-hidden="true" className="artly-footer-watermark-wrap">
        <p className="artly-footer-watermark">Artlysoft</p>
      </div>
    </footer>
  );
}

export default Footer;
