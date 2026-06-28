"use client";
import { useLang } from "../contexts/LanguageContext";

export default function About() {
  const { t } = useLang();

  return (
    <section id="about" style={{ padding: "100px 0", background: "var(--obsidian-mid)", overflow: "hidden" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 80,
          alignItems: "center",
        }}
          className="about-grid">
          {/* Left: Image collage */}
          <div style={{ position: "relative" }}>
            <div style={{
              borderRadius: 20,
              overflow: "hidden",
              aspectRatio: "4/3",
              boxShadow: "0 30px 80px rgba(0,0,0,0.5)",
              border: "1px solid rgba(201,168,76,0.15)",
            }}>
              <img
                src="https://images.unsplash.com/photo-1549924231-f129b911e442?w=900&q=80"
                alt="Ali Leader Car fleet"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
              <div style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(135deg, rgba(201,168,76,0.1) 0%, transparent 60%)",
              }} />
            </div>

            {/* Floating card */}
            <div style={{
              position: "absolute",
              bottom: -24,
              right: -24,
              background: "rgba(8,8,16,0.9)",
              backdropFilter: "blur(20px)",
              border: "1px solid rgba(201,168,76,0.25)",
              borderRadius: 14,
              padding: "20px 24px",
              boxShadow: "0 20px 60px rgba(0,0,0,0.4)",
            }}>
              <div className="shimmer-text" style={{
                fontFamily: "var(--font-playfair), serif",
                fontSize: 40,
                fontWeight: 800,
                lineHeight: 1,
              }}>5+</div>
              <div style={{
                fontSize: 12,
                color: "rgba(248,246,240,0.6)",
                fontWeight: 600,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                marginTop: 4,
              }}>Ans d&apos;expérience</div>
            </div>

            {/* Gold corner decoration */}
            <div style={{
              position: "absolute",
              top: -16,
              left: -16,
              width: 80,
              height: 80,
              border: "2px solid rgba(201,168,76,0.3)",
              borderRight: "none",
              borderBottom: "none",
              borderRadius: "8px 0 0 0",
            }} />
            <div style={{
              position: "absolute",
              bottom: 40,
              right: 120,
              width: 60,
              height: 60,
              border: "2px solid rgba(201,168,76,0.2)",
              borderLeft: "none",
              borderTop: "none",
              borderRadius: "0 0 8px 0",
            }} />
          </div>

          {/* Right: Content */}
          <div>
            <span style={{
              color: "#C9A84C",
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              display: "block",
              marginBottom: 16,
            }}>
              — {t.about.badge} —
            </span>

            <h2 style={{
              fontFamily: "var(--font-playfair), serif",
              fontSize: "clamp(30px, 4vw, 52px)",
              fontWeight: 800,
              color: "#F8F6F0",
              margin: "0 0 8px",
              letterSpacing: "-0.02em",
              lineHeight: 1.1,
            }}>
              {t.about.title}
            </h2>
            <p className="gold-text" style={{
              fontSize: 16,
              fontWeight: 600,
              letterSpacing: "0.05em",
              margin: "0 0 28px",
            }}>
              {t.about.sub}
            </p>

            <p style={{
              fontSize: 16,
              color: "rgba(248,246,240,0.7)",
              lineHeight: 1.75,
              margin: "0 0 16px",
            }}>
              {t.about.desc1}
            </p>
            <p style={{
              fontSize: 16,
              color: "rgba(248,246,240,0.7)",
              lineHeight: 1.75,
              margin: "0 0 36px",
            }}>
              {t.about.desc2}
            </p>

            {/* Address */}
            <div style={{
              display: "flex",
              gap: 12,
              alignItems: "flex-start",
              background: "rgba(201,168,76,0.06)",
              border: "1px solid rgba(201,168,76,0.15)",
              borderRadius: 10,
              padding: 16,
              marginBottom: 28,
            }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#C9A84C" strokeWidth="2" style={{ flexShrink: 0, marginTop: 2 }}>
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" /><circle cx="12" cy="10" r="3" />
              </svg>
              <span style={{ fontSize: 13, color: "rgba(248,246,240,0.65)", lineHeight: 1.55 }}>{t.about.address}</span>
            </div>

            {/* Phone badges */}
            <div style={{ display: "flex", gap: 12, marginBottom: 32, flexWrap: "wrap" }}>
              {["0661 286020", "0662 403837"].map((num, i) => (
                <a
                  key={i}
                  href={`tel:+212${num.replace(/\s/g, "").slice(1)}`}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(201,168,76,0.2)",
                    borderRadius: 8,
                    padding: "8px 14px",
                    textDecoration: "none",
                    color: "#F8F6F0",
                    fontSize: 13,
                    fontWeight: 600,
                    letterSpacing: "0.05em",
                    transition: "all 0.3s",
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.borderColor = "#C9A84C";
                    (e.currentTarget as HTMLElement).style.color = "#C9A84C";
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(201,168,76,0.2)";
                    (e.currentTarget as HTMLElement).style.color = "#F8F6F0";
                  }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8 19.79 19.79 0 01.0 1.18 2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 15z" />
                  </svg>
                  {num}
                </a>
              ))}
            </div>

            <a
              href="https://wa.me/212661286020"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                color: "#080810",
                fontWeight: 700,
                fontSize: 14,
                padding: "14px 28px",
                borderRadius: 8,
                textDecoration: "none",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
              }}
            >
              {t.about.contact}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 48px !important; }
        }
      `}</style>
    </section>
  );
}
