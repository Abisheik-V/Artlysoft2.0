import { useState } from "react";

export default function CtaSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
  };

  return (
    <section
      className="artly-cta-section"
      aria-labelledby="artly-cta-heading"
    >
      {/* Left decorative dots */}
      <div className="artly-cta-dots" aria-hidden="true">
        <span className="artly-cta-dot artly-cta-dot-1" />
        <span className="artly-cta-dot artly-cta-dot-2" />
        <span className="artly-cta-dot artly-cta-dot-3" />
        <span className="artly-cta-dot artly-cta-dot-4" />
        <span className="artly-cta-dot artly-cta-dot-5" />
        <span className="artly-cta-dot artly-cta-dot-6" />
      </div>

      {/* Right concentric arc rings */}
      <div
        className="artly-cta-rings"
        aria-hidden="true"
        data-aos="fade-down-left"
        data-aos-anchor=".artly-cta-section"
        data-aos-duration="900"
        data-aos-offset="100"
      >
        <span className="artly-cta-ring-outer" />
        <span
          className="artly-cta-ring-inner"
          data-aos="zoom-in"
          data-aos-anchor=".artly-cta-section"
          data-aos-delay="180"
          data-aos-duration="900"
          data-aos-offset="100"
        />
      </div>

      <div className="artly-cta-inner" data-aos="fade-up">
        <h2 id="artly-cta-heading" className="artly-cta-title">
          Ready to get started?
        </h2>

        <p className="artly-cta-subtitle">
          Partner with Artlysoft Private Limited to build scalable software, AI
          solutions, and cloud platforms tailored to your business goals.
        </p>

        <form className="artly-cta-form" onSubmit={handleSubmit}>
          <label htmlFor="artly-cta-email" className="visually-hidden">
            Enter your email address
          </label>
          <input
            id="artly-cta-email"
            type="email"
            required
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (submitted) setSubmitted(false);
            }}
            placeholder="Enter your email address"
            autoComplete="email"
            className="artly-cta-input"
          />
          <button type="submit" className="artly-cta-submit">
            Get Started
          </button>
        </form>

        {submitted && (
          <p className="artly-cta-feedback" role="status">
            Thank you! Our team will reach out to you shortly.
          </p>
        )}
      </div>
    </section>
  );
}
