import { Suspense, lazy, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { HoverEffect } from "../components/HoverEffect";
import CapabilitiesSection from "../components/CapabilitiesSection";
import ColorFillCard from "../components/ColorFillCard";
import OrbitHero from "../components/OrbitHero";
import StickyStackSection from "../components/StickyStackSection";
import officeImage1 from "../assets/images/Office/office image 1.jpg";

const TestimonialGlobe = lazy(() => import("../components/TestimonialGlobe"));

const TESTIMONIAL_REVIEWS = [
    {
        id: "london",
        quote:
            "Artlysoft modernized our legacy portal into a unified cloud platform. Deployment speed doubled within the first quarter.",
        name: "Tom Whitfield",
        role: "Head of Operations",
        company: "Halden Freight",
        city: "London",
        country: "GB",
        lat: 51.51,
        lng: -0.13,
        image:
            "https://cdn.21st.dev/assets/mirror/c7/c7c0ce8b744e9b0be993f4c77ca6a1fd143613009ac78d7259b1382f8f5d5ee7.jpg",
        rating: 5,
        tone: 1,
    },
    {
        id: "sao-paulo",
        quote:
            "Their AI automation workflows cut manual ticket triage in half. Our support team noticed the impact from day one.",
        name: "Renata Alves",
        role: "Customer Care Lead",
        company: "Serra Saude",
        city: "Sao Paulo",
        country: "BR",
        lat: -23.55,
        lng: -46.63,
        image:
            "https://cdn.21st.dev/assets/mirror/16/16d32005c4f9f9dd69f5592556706adfe25e2390ef09620f58c75a579347fa12.jpg",
        rating: 5,
        tone: 2,
    },
    {
        id: "toronto",
        quote:
            "Onboarding TalentOS across our campus took days instead of months. Students and faculty rely on it every single day.",
        name: "Claire Donovan",
        role: "Engineering Manager",
        company: "Northpine",
        city: "Toronto",
        country: "CA",
        lat: 43.65,
        lng: -79.38,
        image:
            "https://cdn.21st.dev/assets/mirror/04/048421df3dd90eb34a8ea8d887d0919a5cdd68d423e61f241838e08ea86bd4b8.jpg",
        rating: 4,
        tone: 3,
    },
    {
        id: "san-francisco",
        quote:
            "The API architecture Artlysoft built was the cleanest integration we shipped all year. Two engineers took it live in a week.",
        name: "Daniel Ferreira",
        role: "CTO",
        company: "Fogline Labs",
        city: "San Francisco",
        country: "US",
        lat: 37.78,
        lng: -122.42,
        image:
            "https://cdn.21st.dev/assets/mirror/ca/ca3e4b8395345600b418e5e1c3071c2a2f20023935080f4bf1b4ec6aa1c4bf77.jpg",
        rating: 5,
        tone: 4,
    },
    {
        id: "sydney",
        quote:
            "Our mobile and web platforms run reliably without constant firefighting. Artlysoft delivers thoughtful engineering on schedule.",
        name: "Ethan Cruz",
        role: "Founder",
        company: "Saltwater Studio",
        city: "Sydney",
        country: "AU",
        lat: -33.87,
        lng: 151.21,
        image:
            "https://cdn.21st.dev/assets/mirror/8d/8dfac02ac82a4da74a97aa7204ddeab94472747b4a5ca901b315fd3b5d0b0442.jpg",
        rating: 5,
        tone: 5,
    },
    {
        id: "seoul",
        quote:
            "Designers and developers finally ship from one cohesive design system. Release handoffs that took days now happen effortlessly.",
        name: "Jiho Shin",
        role: "Design Lead",
        company: "Maru Commerce",
        city: "Seoul",
        country: "KR",
        lat: 37.57,
        lng: 126.98,
        image:
            "https://cdn.21st.dev/assets/mirror/6e/6e13bf20f9b06ba3ae6de1bba3c439c3a99c9ed4ad8b4fabaf49805e0e06ef3e.jpg",
        rating: 4,
        tone: 1,
    },
    {
        id: "singapore",
        quote:
            "Their cloud engineering team migrated our workloads with zero downtime and trimmed infrastructure spend by over a third.",
        name: "Sophie Laurent",
        role: "Client Success Director",
        company: "Tidewell",
        city: "Singapore",
        country: "SG",
        lat: 1.28,
        lng: 103.83,
        image:
            "https://cdn.21st.dev/assets/mirror/59/59102df0a316e3ddf2e8e5bf224d9811becc1b0597d06f8f2b138784b32c523d.jpg",
        rating: 5,
        tone: 2,
    },
    {
        id: "mumbai",
        quote:
            "The analytics dashboards Artlysoft delivered give leadership real-time visibility across every department, saving hours weekly.",
        name: "Ananya Iyer",
        role: "Head of Data",
        company: "Monsoon Analytics",
        city: "Mumbai",
        country: "IN",
        lat: 19.08,
        lng: 72.88,
        image:
            "https://cdn.21st.dev/assets/mirror/86/86d806620e25a037119ee9b6e966f759d993493ff9ecd0f7eff4528a9e28cb56.jpg",
        rating: 5,
        tone: 3,
    },
    {
        id: "nairobi",
        quote:
            "Our field operations sync seamlessly from mobile devices straight to HQ. Reliability across low-bandwidth regions has been rock solid.",
        name: "Wanjiru Kamau",
        role: "Operations Director",
        company: "Kilele Pay",
        city: "Nairobi",
        country: "KE",
        lat: -1.29,
        lng: 36.82,
        image:
            "https://cdn.21st.dev/assets/mirror/f1/f1f63b103464aaf5c485f9e9092eaf0fdb69610c97adba44174bf785f9297ba8.jpg",
        rating: 5,
        tone: 4,
    },
    {
        id: "cape-town",
        quote:
            "Managing multi-branch retail systems became effortless after partnering with Artlysoft. Their consulting team is always responsive.",
        name: "Ruan Botha",
        role: "COO",
        company: "Tablecloth Retail",
        city: "Cape Town",
        country: "ZA",
        lat: -33.93,
        lng: 18.42,
        image:
            "https://cdn.21st.dev/assets/mirror/63/6362e1daf50fa4afc2daba84126fac2688e782680bdfdd95462e25f7bc0d219d.jpg",
        rating: 4,
        tone: 5,
    },
];

const SERVICES = [
    {
        title: "Web Development",
        description:
            "Scalable websites and enterprise applications engineered with modern web technologies for speed, security, and seamless user experiences.",
        link: "/services/web",
    },
    {
        title: "AI Solutions",
        description:
            "AI integration and intelligent automation designed to streamline complex workflows, unlock actionable insights, and accelerate business growth.",
        link: "/services/ai",
    },
    {
        title: "DevOps & Cloud",
        description:
            "Cloud infrastructure and automated deployment pipelines built for high availability, resilient scaling, and continuous delivery.",
        link: "/services/devops",
    },
    {
        title: "Mobile Applications",
        description:
            "High-performing Android and iOS applications crafted for intuitive usability, reliability, and engaging mobile experiences.",
        link: "/services/mobile",
    },
    {
        title: "Enterprise Software",
        description:
            "Custom business software solutions tailored to mission-critical operations, system integrations, and long-term enterprise scalability.",
        link: "/solutions/enterprise-software",
    },
    {
        title: "IT Consulting",
        description:
            "Technology strategy and architectural guidance to help organizations modernize legacy systems, reduce risk, and scale with confidence.",
        link: "/services/it-consulting",
    },
];

export default function Home() {
    const stackRef = useRef(null);
    const [heroCovered, setHeroCovered] = useState(false);

    useEffect(() => {
        const article = stackRef.current;
        if (!article) return;

        let rafId = 0;
        let lastShaderCovered = false;

        const updateCoverage = () => {
            rafId = 0;
            const capLayer = article.querySelector(".is-capabilities");
            const servicesLayer = article.querySelector(".is-services");
            if (!capLayer || !servicesLayer) return;

            const capRect = capLayer.getBoundingClientRect();
            const servicesRect = servicesLayer.getBoundingClientRect();
            const nextHeroCovered = capRect.top <= 4;
            setHeroCovered((prev) => (prev === nextHeroCovered ? prev : nextHeroCovered));

            const nextShaderCovered =
                capRect.top <= 4 && servicesRect.bottom >= window.innerHeight - 4;
            if (nextShaderCovered !== lastShaderCovered) {
                lastShaderCovered = nextShaderCovered;
                document.documentElement.classList.toggle("is-shader-covered", nextShaderCovered);
                window.dispatchEvent(
                    new CustomEvent("artly:shader-coverage", {
                        detail: { covered: nextShaderCovered },
                    })
                );
            }
        };

        const onScroll = () => {
            if (rafId === 0) rafId = requestAnimationFrame(updateCoverage);
        };

        updateCoverage();
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll, { passive: true });

        return () => {
            cancelAnimationFrame(rafId);
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
            document.documentElement.classList.remove("is-shader-covered");
            window.dispatchEvent(
                new CustomEvent("artly:shader-coverage", { detail: { covered: false } })
            );
        };
    }, []);

    return (
        <main className="artly-home-main">
            <article ref={stackRef} className="artly-home-sticky-article">
                <StickyStackSection className="is-hero">
                    <OrbitHero
                        eyebrow="Artlysoft Private Limited"
                        headlineLead="Building Digital Solutions."
                        headlineAccent="Empowering Business Growth."
                        body="Artlysoft Private Limited is a technology-driven company delivering innovative software development, AI solutions, cloud engineering and IT consulting services to help businesses transform and scale."
                        primaryCta={{ label: "Explore Our Services", href: "/services/web" }}
                        secondaryCta={{ label: "Talk to Our Experts", href: "/contact/enquiry" }}
                        paused={heroCovered}
                    />
                </StickyStackSection>

                <StickyStackSection className="is-sheet is-capabilities" showGrid>
                    <CapabilitiesSection />
                </StickyStackSection>

                <StickyStackSection className="is-sheet is-services" showGrid>
                    <section className="artly-services-section" aria-labelledby="our-services-heading">
                        <div className="artly-services-inner">
                            <div className="artly-services-header" data-aos="fade-up">
                                <span className="artly-services-eyebrow">What We Deliver</span>
                                <h2 id="our-services-heading" className="artly-services-title">
                                    Our Services
                                </h2>
                                <p className="artly-services-subtitle">
                                    End-to-end digital engineering, cloud, and consulting services
                                    built to help your business innovate and scale.
                                </p>
                            </div>

                            <div data-aos="fade-up" data-aos-delay="100">
                                <HoverEffect items={SERVICES} />
                            </div>
                        </div>
                    </section>
                </StickyStackSection>
            </article>

            <section
                className="artly-parallax-section"
                aria-labelledby="flagship-product-heading"
            >
                <div
                    className="artly-parallax-bg"
                    style={{ backgroundImage: `url(${officeImage1})` }}
                    aria-hidden="true"
                />
                <div className="artly-parallax-overlay" aria-hidden="true" />

                <div className="artly-flagship-inner">
                    <div className="artly-flagship-header" data-aos="fade-down">
                        <span className="artly-flagship-eyebrow">
                            Our Flagship Product
                        </span>
                    </div>

                    <div data-aos="zoom-in-up" data-aos-delay="100">
                        <ColorFillCard
                            baseColor="rgba(255, 255, 255, 0.9)"
                            fillColor="#0b4da2"
                            textColor="#09090b"
                            fillTextColor="#ffffff"
                            secondaryTextColor="#475569"
                            fillSecondaryTextColor="#e2e8f0"
                            borderColor="rgba(255, 255, 255, 0.65)"
                            fillBorderColor="#0b4da2"
                            glowColor="rgba(11, 77, 162, 0.35)"
                            glow={true}
                            origin="bottom-left"
                            duration={1600}
                            lift={-4}
                            className="artly-flagship-card"
                        >
                            <div className="artly-flagship-card-inner">
                                <span className="artly-flagship-badge">
                                    <i className="bi bi-box-seam" aria-hidden="true" />
                                    <span>TalentOS</span>
                                </span>

                                <h2 id="flagship-product-heading" className="artly-flagship-title">
                                    Meet TalentOS
                                </h2>

                                <p className="artly-flagship-tagline">
                                    One Platform. Smarter Education. Better Career Opportunities.
                                </p>

                                <p className="artly-flagship-desc">
                                    An integrated digital platform designed to simplify education
                                    management, streamline institutional operations, empower
                                    students and connect learning with career opportunities.
                                </p>

                                <div className="artly-flagship-actions">
                                    <Link
                                        to="/products/talentos"
                                        className="artly-flagship-btn-primary"
                                    >
                                        <span>Explore TalentOS &rarr;</span>
                                    </Link>

                                    <Link
                                        to="/contact/enquiry"
                                        className="artly-flagship-btn-secondary"
                                    >
                                        <span>Request a Demo</span>
                                    </Link>
                                </div>
                            </div>
                        </ColorFillCard>
                    </div>
        </div>
      </section>

            <Suspense fallback={<section className="artly-tg-section" aria-hidden="true" style={{ minHeight: 540 }} />}>
                <TestimonialGlobe
                    items={TESTIMONIAL_REVIEWS}
                    eyebrow="Trusted across regions"
                    heading="What our clients say, from where they build."
                    caption="Real stories from organizations partnering with Artlysoft for software, AI, cloud, and TalentOS."
                    autoplay={true}
                    interval={3500}
                    action={
                        <Link to="/contact/enquiry" className="artly-tg-action-btn">
                            <span>Work with us</span>
                            <i className="bi bi-arrow-right" aria-hidden="true" />
                        </Link>
                    }
                />
            </Suspense>
        </main>
    );
}
