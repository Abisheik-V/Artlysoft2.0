import { Link } from "react-router-dom";
import artlysoftLogo from "../assets/images/logo/artlysoft-logo.png";

function IntegrationCard({ children, className = "", isCenter = false, title }) {
    return (
        <div
            className={`artly-scta-card ${isCenter ? "is-center" : ""} ${className}`.trim()}
            title={title}
            aria-label={title}
        >
            <div className="artly-scta-card-inner">{children}</div>
        </div>
    );
}

const OUTER_POSITIONS = ["is-outer-left", "is-outer-top", "is-outer-right"];
const INNER_POSITIONS = ["is-inner-top", "is-inner-left", "is-inner-right"];

export default function ServiceIntegrationsCta({
    headingId = "service-cta-heading",
    title = "Integrate with your favorite tools",
    subtitle = "Connect seamlessly with popular platforms and services to enhance your workflow.",
    ctaLabel = "Get Started",
    ctaHref = "/contact/enquiry",
    outerTools = [],
    innerTools = [],
    renderLogo,
}) {
    return (
        <section className="artly-scta-section" aria-labelledby={headingId}>
            {/* Left concentric arc rings */}
            <div
                className="artly-scta-edge-rings artly-scta-edge-rings--left"
                aria-hidden="true"
                data-aos="fade-up-right"
                data-aos-anchor=".artly-scta-section"
                data-aos-duration="900"
                data-aos-offset="100"
            >
                <span className="artly-cta-ring-outer" />
                <span
                    className="artly-cta-ring-inner"
                    data-aos="zoom-in"
                    data-aos-anchor=".artly-scta-section"
                    data-aos-delay="180"
                    data-aos-duration="900"
                    data-aos-offset="100"
                />
            </div>

            {/* Right concentric arc rings */}
            <div
                className="artly-scta-edge-rings artly-scta-edge-rings--right"
                aria-hidden="true"
                data-aos="fade-down-left"
                data-aos-anchor=".artly-scta-section"
                data-aos-duration="900"
                data-aos-offset="100"
            >
                <span className="artly-cta-ring-outer" />
                <span
                    className="artly-cta-ring-inner"
                    data-aos="zoom-in"
                    data-aos-anchor=".artly-scta-section"
                    data-aos-delay="180"
                    data-aos-duration="900"
                    data-aos-offset="100"
                />
            </div>

            <div className="artly-scta-container">
                <div className="artly-scta-orbit" data-aos="fade-up">
                    <div role="presentation" className="artly-scta-spin-outer" />
                    <div role="presentation" className="artly-scta-spin-inner" />

                    <div className="artly-scta-ring artly-scta-ring-outer">
                        {outerTools.slice(0, 3).map((tool, idx) => (
                            <IntegrationCard
                                key={tool.id}
                                title={tool.name}
                                className={OUTER_POSITIONS[idx]}
                            >
                                {renderLogo(tool.id)}
                            </IntegrationCard>
                        ))}
                    </div>

                    <div className="artly-scta-ring artly-scta-ring-inner">
                        {innerTools.slice(0, 3).map((tool, idx) => (
                            <IntegrationCard
                                key={tool.id}
                                title={tool.name}
                                className={INNER_POSITIONS[idx]}
                            >
                                {renderLogo(tool.id)}
                            </IntegrationCard>
                        ))}
                    </div>

                    <div className="artly-scta-hub-wrap">
                        <div
                            className="artly-scta-hub-shell"
                            data-aos="zoom-in"
                            data-aos-delay="140"
                        >
                            <IntegrationCard isCenter title="Artlysoft">
                                <img
                                    src={artlysoftLogo}
                                    alt="Artlysoft"
                                    className="artly-scta-hub-logo"
                                    loading="lazy"
                                    decoding="async"
                                />
                            </IntegrationCard>
                        </div>
                    </div>
                </div>

                <div className="artly-scta-copy" data-aos="fade-up" data-aos-delay="80">
                    <h2 id={headingId} className="artly-scta-title">
                        {title}
                    </h2>
                    <p className="artly-scta-subtitle">{subtitle}</p>
                    <div data-aos="fade-up" data-aos-delay="140">
                        <Link to={ctaHref} className="artly-scta-btn">
                            <span>{ctaLabel}</span>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
