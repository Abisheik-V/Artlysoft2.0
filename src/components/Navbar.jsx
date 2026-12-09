import { useState, useEffect, useRef, useCallback } from "react";
import { Link, useLocation } from "react-router-dom";
import artlysoftLogo from "../assets/images/logo/artlysoft-logo.png";

const NAV_ITEMS = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "About Us",
    columns: 1,
    heading: "About Artlysoft",
    items: [
      {
        title: "Company",
        href: "/about/company",
        icon: "bi-building",
        description: "Who we are and what drives us",
      },
      {
        title: "Leadership",
        href: "/about/leadership",
        icon: "bi-people",
        description: "Meet the team leading Artlysoft",
      },
      {
        title: "Our Journey",
        href: "/about/our-journey",
        icon: "bi-signpost-split",
        description: "Milestones and growth over time",
      },
    ],
  },
  {
    label: "Services",
    columns: 2,
    heading: "Our Services",
    items: [
      {
        title: "Web",
        href: "/services/web",
        icon: "bi-globe",
        description: "Modern, scalable web applications",
      },
      {
        title: "Mobile",
        href: "/services/mobile",
        icon: "bi-phone",
        description: "Native and cross-platform apps",
      },
      {
        title: "AI",
        href: "/services/ai",
        icon: "bi-stars",
        description: "Intelligent automation and ML systems",
      },
      {
        title: "DevOps",
        href: "/services/devops",
        icon: "bi-diagram-3",
        description: "CI/CD pipelines and infrastructure",
      },
      {
        title: "Cloud",
        href: "/services/cloud",
        icon: "bi-cloud",
        description: "Resilient cloud architecture",
      },
      {
        title: "IT Consulting",
        href: "/services/it-consulting",
        icon: "bi-briefcase",
        description: "Strategic technology advisory",
      },
    ],
  },
  {
    label: "Solutions",
    columns: 1,
    heading: "Solutions",
    items: [
      {
        title: "Enterprise Software",
        href: "/solutions/enterprise-software",
        icon: "bi-layers",
        description: "Custom systems built for scale",
      },
      {
        title: "SaaS",
        href: "/solutions/saas",
        icon: "bi-window-stack",
        description: "Multi-tenant cloud software",
      },
      {
        title: "Automations",
        href: "/solutions/automations",
        icon: "bi-cpu",
        description: "Streamlined workflows at speed",
      },
    ],
  },
  {
    label: "Products",
    columns: 1,
    heading: "Products",
    items: [
      {
        title: "TalentOs",
        href: "/products/talentos",
        icon: "bi-box-seam",
        description: "Next-generation talent operating system",
      },
    ],
  },
  {
    label: "Partnerships",
    href: "/partnerships",
  },
  {
    label: "Careers",
    columns: 1,
    heading: "Careers",
    items: [
      {
        title: "Open Positions",
        href: "/careers/open-positions",
        icon: "bi-person-plus",
        description: "Explore roles and join our team",
      },
    ],
  },
  {
    label: "Contact Us",
    columns: 1,
    heading: "Get in Touch",
    items: [
      {
        title: "Enquiry",
        href: "/contact/enquiry",
        icon: "bi-chat-dots",
        description: "Send us your project questions",
      },
      {
        title: "Business Contact",
        href: "/contact/business-contact",
        icon: "bi-envelope",
        description: "Connect with our business team",
      },
    ],
  },
];

function ListItem({ title, icon, description, href, onSelect }) {
  return (
    <li className="artly-dropdown-li">
      <Link to={href} className="artly-dropdown-link" onClick={onSelect}>
        <div className="artly-dropdown-item">
          <div className="artly-icon-container">
            <i className={`bi ${icon}`} aria-hidden="true" />
          </div>
          <div className="artly-text-container">
            <div className="artly-item-title">{title}</div>
            <p className="artly-item-desc">{description}</p>
          </div>
        </div>
      </Link>
    </li>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpenPath, setMobileOpenPath] = useState(null);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const navRef = useRef(null);
  const drawerRef = useRef(null);
  const closeTimerRef = useRef(null);
  const { pathname } = useLocation();
  const mobileOpen = mobileOpenPath === pathname;

  useEffect(() => {
    if (!mobileOpen) return;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
    };
  }, [mobileOpen]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 0);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setOpenMenu(null);
      setMobileOpenPath(null);
      setMobileExpanded(null);
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      const inHeader = navRef.current && navRef.current.contains(event.target);
      const inDrawer = drawerRef.current && drawerRef.current.contains(event.target);
      if (!inHeader && !inDrawer) {
        setOpenMenu(null);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpenMenu(null);
        setMobileOpenPath(null);
        setMobileExpanded(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  const handleMouseEnter = useCallback((label) => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setOpenMenu(label);
  }, []);

  const handleMouseLeave = useCallback(() => {
    closeTimerRef.current = setTimeout(() => {
      setOpenMenu(null);
    }, 120);
  }, []);

  const closeAllMenus = useCallback(() => {
    setOpenMenu(null);
    setMobileOpenPath(null);
    setMobileExpanded(null);
  }, []);

  return (
    <>
      <header
        ref={navRef}
        className={`artly-header ${scrolled ? "is-scrolled" : ""} ${
          mobileOpen ? "is-mobile-open" : ""
        }`}
      >
      <div className="artly-header-inner">
        <div className="artly-header-left">
          <Link to="/" className="artly-brand" onClick={closeAllMenus}>
            <img
              src={artlysoftLogo}
              alt="Artlysoft logo"
              className="artly-brand-logo"
            />
            <span className="artly-brand-name">Artlysoft</span>
          </Link>
        </div>

        <nav className="artly-nav" aria-label="Main navigation">
            <ul className="artly-nav-list">
              {NAV_ITEMS.map((item) => {
                const hasDropdown = Array.isArray(item.items);
                const isOpen = openMenu === item.label;

                if (!hasDropdown) {
                  const isActive = pathname === item.href;
                  return (
                    <li key={item.label} className="artly-nav-item">
                      <Link
                        to={item.href}
                        className={`artly-nav-trigger ${
                          isActive ? "is-active" : ""
                        }`}
                        onClick={closeAllMenus}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                }

                return (
                  <li
                    key={item.label}
                    className={`artly-nav-item ${isOpen ? "is-open" : ""}`}
                    onMouseEnter={() => handleMouseEnter(item.label)}
                    onMouseLeave={handleMouseLeave}
                  >
                    <button
                      type="button"
                      className={`artly-nav-trigger ${isOpen ? "is-open" : ""}`}
                      aria-expanded={isOpen}
                      aria-haspopup="true"
                      onClick={() =>
                        setOpenMenu((prev) =>
                          prev === item.label ? null : item.label
                        )
                      }
                    >
                      <span>{item.label}</span>
                      <i
                        className="bi bi-chevron-down artly-chevron"
                        aria-hidden="true"
                      />
                    </button>

                    {isOpen && (
                      <div
                        className={`artly-dropdown-panel ${
                          item.columns === 2
                            ? "artly-dropdown-cols-2"
                            : "artly-dropdown-cols-1"
                        }`}
                      >
                        {item.heading && (
                          <span className="artly-dropdown-heading">
                            {item.heading}
                          </span>
                        )}
                        <ul
                          className={`artly-dropdown-grid ${
                            item.columns === 2 ? "cols-2" : "cols-1"
                          }`}
                        >
                          {item.items.map((subItem) => (
                            <ListItem
                              key={subItem.title}
                              title={subItem.title}
                              icon={subItem.icon}
                              description={subItem.description}
                              href={subItem.href}
                              onSelect={closeAllMenus}
                            />
                          ))}
                        </ul>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

        <div className="artly-header-actions">
          <Link
            to="/contact/enquiry"
            className="artly-contact-btn"
            onClick={closeAllMenus}
          >
            Get Started
          </Link>

          <button
            type="button"
            className="artly-mobile-toggle"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="artly-mobile-drawer"
            onClick={() =>
              setMobileOpenPath((prev) => (prev === pathname ? null : pathname))
            }
          >
            <i
              className={`bi ${mobileOpen ? "bi-x-lg" : "bi-list"}`}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
      </header>

      {mobileOpen && (
        <div
          id="artly-mobile-drawer"
          ref={drawerRef}
          className="artly-mobile-drawer"
          data-lenis-prevent
        >
          <nav aria-label="Mobile navigation">
            <ul className="artly-mobile-list">
              {NAV_ITEMS.map((item) => {
                const hasDropdown = Array.isArray(item.items);
                const isExpanded = mobileExpanded === item.label;

                if (!hasDropdown) {
                  return (
                    <li key={item.label} className="artly-mobile-item">
                      <Link
                        to={item.href}
                        className="artly-mobile-link"
                        onClick={closeAllMenus}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                }

                return (
                  <li key={item.label} className="artly-mobile-item">
                    <button
                      type="button"
                      className="artly-mobile-trigger"
                      aria-expanded={isExpanded}
                      onClick={() =>
                        setMobileExpanded((prev) =>
                          prev === item.label ? null : item.label
                        )
                      }
                    >
                      <span>{item.label}</span>
                      <i
                        className={`bi bi-chevron-down artly-chevron ${
                          isExpanded ? "is-rotated" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {isExpanded && (
                      <ul className="artly-mobile-sublist">
                        {item.items.map((subItem) => (
                          <li key={subItem.title}>
                            <Link
                              to={subItem.href}
                              className="artly-mobile-sublink"
                              onClick={closeAllMenus}
                            >
                              <i
                                className={`bi ${subItem.icon}`}
                                aria-hidden="true"
                              />
                              <div>
                                <div className="artly-mobile-sub-title">
                                  {subItem.title}
                                </div>
                                <div className="artly-mobile-sub-desc">
                                  {subItem.description}
                                </div>
                              </div>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      )}
    </>
  );
}

export default Navbar;
