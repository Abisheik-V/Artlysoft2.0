import { useId } from "react";

function RadialProgressSvg({ percent, label, gradientId }) {
    const radius = 30;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (percent / 100) * circumference;

    return (
        <svg className="artly-web-gauge-svg" viewBox="0 0 76 76" aria-hidden="true">
            <circle
                cx="38"
                cy="38"
                r={radius}
                fill="none"
                stroke="rgba(11, 77, 162, 0.12)"
                strokeWidth="5.5"
            />
            <circle
                cx="38"
                cy="38"
                r={radius}
                fill="none"
                stroke={`url(#${gradientId})`}
                strokeWidth="5.5"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={offset}
                transform="rotate(-90 38 38)"
            />
            <title>{label}</title>
        </svg>
    );
}

export default function QualityBenchmarksSection({
    headingId = "quality-benchmarks-heading",
    eyebrow = "Quality Standards",
    title,
    subtitle,
    backgroundImage,
    metrics,
}) {
    const uid = useId().replace(/:/g, "");
    const gradientId = `artly-gauge-grad-${uid}`;

    return (
        <section
            className="artly-parallax-section artly-web-benchmarks"
            aria-labelledby={headingId}
        >
            <svg width="0" height="0" className="artly-web-defs" aria-hidden="true">
                <defs>
                    <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#0b4da2" />
                        <stop offset="100%" stopColor="#0ea5e9" />
                    </linearGradient>
                </defs>
            </svg>

            <div
                className="artly-parallax-bg"
                style={{ backgroundImage: `url(${backgroundImage})` }}
                aria-hidden="true"
            />
            <div className="artly-parallax-overlay" aria-hidden="true" />

            <div className="artly-web-section-inner artly-web-benchmarks-inner">
                <div
                    className="artly-web-section-header artly-web-section-header--center"
                    data-aos="fade-up"
                >
                    <span className="artly-web-section-eyebrow artly-web-benchmarks-eyebrow">
                        {eyebrow}
                    </span>
                    <h2
                        id={headingId}
                        className="artly-web-section-title artly-web-benchmarks-title"
                    >
                        {title}
                    </h2>
                    {subtitle ? (
                        <p className="artly-web-section-subtitle artly-web-benchmarks-subtitle">
                            {subtitle}
                        </p>
                    ) : null}
                </div>

                <div className="artly-web-benchmarks-grid">
                    {metrics.map((metric, idx) => (
                        <div
                            key={metric.label}
                            className="artly-web-benchmark-item"
                            data-aos="zoom-in"
                            data-aos-delay={idx * 70}
                        >
                            <article className="artly-web-benchmark-card">
                                <div className="artly-web-benchmark-top">
                                    <div className="artly-web-benchmark-meta">
                                        <span className="artly-web-benchmark-index">
                                            {String(idx + 1).padStart(2, "0")}
                                        </span>
                                        <span className="artly-web-benchmark-tag">
                                            {metric.tag}
                                        </span>
                                    </div>

                                    <div className="artly-web-gauge-wrap">
                                        <RadialProgressSvg
                                            percent={metric.percent}
                                            label={metric.label}
                                            gradientId={gradientId}
                                        />
                                        <span className="artly-web-gauge-val">
                                            {metric.value}
                                        </span>
                                    </div>
                                </div>

                                <h3 className="artly-web-benchmark-label">
                                    {metric.label}
                                </h3>
                                <p className="artly-web-benchmark-detail">
                                    {metric.detail}
                                </p>

                                {metric.standard ? (
                                    <div className="artly-web-benchmark-foot">
                                        <i
                                            className="bi bi-patch-check-fill"
                                            aria-hidden="true"
                                        />
                                        <span>{metric.standard}</span>
                                    </div>
                                ) : null}
                            </article>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
