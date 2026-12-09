import { useEffect } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";
import WebCoreHero from "./WebCoreHero";
import WebArchitectureDiagram from "./WebArchitectureDiagram";
import { ContainerScroll, CardSticky } from "./CardsStack";
import { HoverEffect } from "./HoverEffect";
import QualityBenchmarksSection from "./QualityBenchmarksSection";
import ServiceIntegrationsCta from "./ServiceIntegrationsCta";

export default function ServicePageLayout({
    hero,
    architecture,
    techSection,
    solutionsSection,
    benchmarksSection,
    ctaSection,
}) {
    useEffect(() => {
        let rafId = 0;
        const refresh = () => {
            rafId = requestAnimationFrame(() => AOS.refreshHard());
        };

        if (document.documentElement.classList.contains("is-preloading")) {
            window.addEventListener("artly:preloader-reveal", refresh, {
                once: true,
            });
        } else {
            refresh();
        }

        return () => {
            cancelAnimationFrame(rafId);
            window.removeEventListener("artly:preloader-reveal", refresh);
        };
    }, []);
    const {
        headingId: techHeadingId,
        eyebrow: techEyebrow,
        title: techTitle,
        subtitle: techSubtitle,
        items: techItems,
        renderLogo,
    } = techSection;

    const {
        headingId: solHeadingId,
        eyebrow: solEyebrow,
        titleLead: solTitleLead,
        titleAccent: solTitleAccent,
        lead: solLead,
        ctaLabel = "Discuss Your Product",
        ctaHref = "/contact/enquiry",
        items: solutionItems,
    } = solutionsSection;

    return (
        <main className="artly-web-main">
            <WebCoreHero {...hero} />

            <WebArchitectureDiagram {...architecture} />

            <section className="artly-web-tech" aria-labelledby={techHeadingId}>
                <div className="artly-web-section-inner">
                    <div
                        className="artly-web-section-header artly-web-section-header--center"
                        data-aos="fade-up"
                    >
                        <span className="artly-web-section-eyebrow">{techEyebrow}</span>
                        <h2 id={techHeadingId} className="artly-web-section-title">
                            {techTitle}
                        </h2>
                        <p className="artly-web-section-subtitle">{techSubtitle}</p>
                    </div>

                    <div data-aos="fade-up" data-aos-delay="100">
                        <HoverEffect
                            className="artly-web-tech-hover-grid"
                            items={techItems.map((tech) => ({
                                id: tech.id,
                                title: tech.name,
                                eyebrow: tech.role,
                                description: tech.desc,
                                icon: renderLogo(tech.id),
                            }))}
                        />
                    </div>
                </div>
            </section>

            <section className="artly-web-solutions" aria-labelledby={solHeadingId}>
                <div className="artly-web-section-inner artly-web-stack-grid">
                    <div className="artly-web-stack-sticky">
                        <div data-aos="fade-up">
                            <span className="artly-web-section-eyebrow">{solEyebrow}</span>
                            <h2 id={solHeadingId} className="artly-web-stack-title">
                                {solTitleLead}{" "}
                                <span className="artly-web-stack-accent">{solTitleAccent}</span>
                            </h2>
                            <p className="artly-web-stack-lead">{solLead}</p>
                            <div className="artly-web-stack-cta" data-aos="fade-up" data-aos-delay="100">
                                <Link to={ctaHref} className="artly-web-stack-btn">
                                    <span>{ctaLabel}</span>
                                    <i className="bi bi-arrow-right" aria-hidden="true" />
                                </Link>
                            </div>
                        </div>
                    </div>

                    <ContainerScroll className="artly-web-stack-scroll">
                        {solutionItems.map((item, idx) => (
                            <CardSticky
                                key={item.id}
                                index={idx}
                                baseTop={92}
                                incrementY={16}
                                incrementZ={10}
                                className="artly-web-solution-card"
                            >
                                <div
                                    data-aos="fade-up"
                                    data-aos-delay={Math.min(idx * 60, 180)}
                                >
                                    <div className="artly-web-solution-head">
                                        <span className="artly-web-solution-tag">{item.tag}</span>
                                        <span className="artly-web-solution-num">
                                            {String(idx + 1).padStart(2, "0")}
                                        </span>
                                    </div>
                                    <h3 className="artly-web-solution-title">{item.title}</h3>
                                    <p className="artly-web-solution-desc">{item.desc}</p>
                                    <ul className="artly-web-solution-points">
                                        {item.points.map((point) => (
                                            <li key={point}>
                                                <i
                                                    className="bi bi-check-circle-fill"
                                                    aria-hidden="true"
                                                />
                                                <span>{point}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </CardSticky>
                        ))}
                    </ContainerScroll>
                </div>
            </section>

            <QualityBenchmarksSection {...benchmarksSection} />

            {ctaSection ? (
                <ServiceIntegrationsCta
                    {...ctaSection}
                    renderLogo={techSection.renderLogo}
                />
            ) : null}
        </main>
    );
}
