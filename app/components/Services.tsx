"use client";
import { useLang } from "../contexts/LanguageContext";

const icons = [
  // Clock 24/7
  <svg key="1" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
  </svg>,
  // Delivery
  <svg key="2" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <rect x="1" y="3" width="15" height="13" /><polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
    <circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" />
  </svg>,
  // Shield
  <svg key="3" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>,
  // GPS
  <svg key="4" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <circle cx="12" cy="12" r="3" /><line x1="12" y1="2" x2="12" y2="6" />
    <line x1="12" y1="18" x2="12" y2="22" /><line x1="2" y1="12" x2="6" y2="12" />
    <line x1="18" y1="12" x2="22" y2="12" />
  </svg>,
  // Tag price
  <svg key="5" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z" /><line x1="7" y1="7" x2="7.01" y2="7" />
  </svg>,
  // Star fleet
  <svg key="6" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>,
];

export default function Services() {
  const { t } = useLang();

  return (
    <section id="services" style={{ padding: "100px 0", background: "var(--obsidian)" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 72 }}>
          <span style={{
            color: "#C9A84C",
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            display: "block",
            marginBottom: 16,
          }}>
            — {t.services.badge} —
          </span>
          <h2 style={{
            fontFamily: "var(--font-playfair), serif",
            fontSize: "clamp(32px, 5vw, 58px)",
            fontWeight: 800,
            color: "#F8F6F0",
            margin: "0 0 16px",
            letterSpacing: "-0.02em",
          }}>
            {t.services.title}
          </h2>
          <p style={{ color: "rgba(248,246,240,0.55)", fontSize: 16, maxWidth: 480, margin: "0 auto", lineHeight: 1.6 }}>
            {t.services.sub}
          </p>
        </div>

        {/* Services grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
          gap: 24,
        }}>
          {t.services.items.map((item, i) => (
            <div
              key={i}
              style={{
                padding: 32,
                background: "rgba(255,255,255,0.025)",
                border: "1px solid rgba(201,168,76,0.08)",
                borderRadius: 16,
                transition: "all 0.4s ease",
                cursor: "default",
              }}
              onMouseEnter={e => {
                const el = e.currentTarget;
                el.style.background = "rgba(201,168,76,0.06)";
                el.style.borderColor = "rgba(201,168,76,0.3)";
                el.style.transform = "translateY(-4px)";
              }}
              onMouseLeave={e => {
                const el = e.currentTarget;
                el.style.background = "rgba(255,255,255,0.025)";
                el.style.borderColor = "rgba(201,168,76,0.08)";
                el.style.transform = "translateY(0)";
              }}
            >
              {/* Icon */}
              <div style={{
                width: 60,
                height: 60,
                background: "rgba(201,168,76,0.1)",
                border: "1px solid rgba(201,168,76,0.2)",
                borderRadius: 14,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 20,
                color: "#C9A84C",
              }}>
                {icons[i]}
              </div>

              <h3 style={{
                margin: "0 0 10px",
                fontSize: 18,
                fontWeight: 700,
                color: "#F8F6F0",
                letterSpacing: "-0.01em",
              }}>
                {item.title}
              </h3>
              <p style={{
                margin: 0,
                fontSize: 14,
                color: "rgba(248,246,240,0.55)",
                lineHeight: 1.65,
              }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
