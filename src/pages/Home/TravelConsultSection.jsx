import React from "react";
import "./TravelConsultSection.css";

const countries = [
  { flag: "🇩🇪", name: "Germany" },
  { flag: "🇫🇷", name: "France" },
  { flag: "🇳🇱", name: "Netherlands" },
  { flag: "🇪🇸", name: "Spain" },
  { flag: "🇦🇹", name: "Austria" },
  { flag: "🇵🇹", name: "Portugal" },
  { flag: "🇸🇪", name: "Sweden" },
  { flag: "🇧🇪", name: "Belgium" },
  { flag: "🇨🇭", name: "Switzerland" },
  { flag: "🇩🇰", name: "Denmark" },
  { flag: "🇫🇮", name: "Finland" },
];

const features = [
  {
    icon: "✈️",
    title: "Visa Guidance",
    desc: "Expert support navigating the visa process for any European country.",
  },
  {
    icon: "🎓",
    title: "Study Abroad",
    desc: "University applications, admissions support, and student visa processing.",
  },
  {
    icon: "💼",
    title: "Work & Training",
    desc: "Internship placements, work permits, and professional relocation support.",
  },
  {
    icon: "👨‍👩‍👧",
    title: "Family Reunification",
    desc: "Guided support for reuniting with loved ones already living in Europe.",
  },
];

export default function TravelConsultSection() {
  return (
    <section className="dls-travel-section">
      <div className="dls-travel-inner">

        {/* ── Left column — text ──────────────────────────── */}
        <div className="dls-travel-content">
          <span className="dls-travel-badge">Travel & Relocation</span>

          <h2 className="dls-travel-heading">
            Ready to take your language skills
            <span className="dls-travel-heading-accent"> to Europe?</span>
          </h2>

          <p className="dls-travel-body">
            Your language training is just the first step. Through our partner
            service, <strong>DLS Travel & Consult</strong>, we provide end-to-end
            travel consultation, visa guidance, and relocation support to over
            20+ European countries, so you can turn your fluency into real
            opportunities abroad.
          </p>

          {/* Feature list */}
          <ul className="dls-travel-features">
            {features.map((f) => (
              <li key={f.title} className="dls-travel-feature-item">
                <span className="dls-travel-feature-icon" aria-hidden="true">
                  {f.icon}
                </span>
                <div>
                  <strong className="dls-travel-feature-title">{f.title}</strong>
                  <span className="dls-travel-feature-desc">{f.desc}</span>
                </div>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <a
            href="https://www.dlstravelsandconsults.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="dls-travel-cta"
          >
            Explore Travel Consultation
            <svg
              className="dls-travel-cta-arrow"
              width="18"
              height="18"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M3 8h10M9 4l4 4-4 4"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>

          <p className="dls-travel-note">
            Free consultation available — no commitment required.
          </p>
        </div>

        {/* ── Right column — country flag grid ─────────────── */}
        <div className="dls-travel-visual">
          <div className="dls-travel-visual-card">
            <p className="dls-travel-visual-label">We cover destinations including</p>

            <div className="dls-travel-flags">
              {countries.map((c) => (
                <div key={c.name} className="dls-travel-flag-item">
                  <span className="dls-travel-flag-emoji" role="img" aria-label={c.name}>
                    {c.flag}
                  </span>
                  <span className="dls-travel-flag-name">{c.name}</span>
                </div>
              ))}
              {/* +more pill */}
              <div className="dls-travel-flag-item dls-travel-flag-more">
                <span className="dls-travel-flag-emoji" aria-hidden="true">🌍</span>
                <span className="dls-travel-flag-name">+10 more</span>
              </div>
            </div>

            {/* Stat strip */}
            <div className="dls-travel-stats">
              {[
                { value: "20+", label: "Countries" },
                { value: "200+", label: "Clients Helped" },
                { value: "5+", label: "Years Experience" },
              ].map((s) => (
                <div key={s.label} className="dls-travel-stat">
                  <span className="dls-travel-stat-value">{s.value}</span>
                  <span className="dls-travel-stat-label">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}