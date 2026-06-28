"use client";
import dynamic from "next/dynamic";
import { useLang } from "../contexts/LanguageContext";

const FallingStars = dynamic(() => import("./FallingStars"), { ssr: false });

export default function Hero() {
  const { t } = useLang();

  const stats = [
    { num: "50+", label: t.hero.stat1 },
    { num: "99%", label: t.hero.stat2 },
    { num: "24/7", label: t.hero.stat3 },
  ];

  return (
    <section
      id="home"
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      {/* Background hero image */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "url('https://images.unsplash.com/photo-1617788138017-80ad40651399?w=1920&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center 40%",
          zIndex: 0,
        }}
      />
      {/* Dark overlay gradient */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(135deg, rgba(8,8,16,0.88) 0%, rgba(8,8,16,0.65) 50%, rgba(8,8,16,0.80) 100%)",
          zIndex: 1,
        }}
      />
      {/* Gold vignette bottom */}
      <div
        style={{
          position: "absolute",
          bottom: 0, left: 0, right: 0,
          height: "30%",
          background: "linear-gradient(to top, rgba(8,8,16,1), transparent)",
          zIndex: 1,
        }}
      />

      {/* Falling stars */}
      <FallingStars />

      {/* Content */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          maxWidth: 1280,
          margin: "0 auto",
          padding: "120px 24px 80px",
          width: "100%",
        }}
      >
        <div style={{ maxWidth: 680 }}>
          {/* Badge */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              background: "rgba(201,168,76,0.1)",
              border: "1px solid rgba(201,168,76,0.3)",
              borderRadius: 30,
              padding: "6px 16px",
              marginBottom: 28,
            }}
          >
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#C9A84C", display: "block", animation: "glow-pulse 2s infinite" }} />
            <span style={{ color: "#C9A84C", fontSize: 12, fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase" }}>
              {t.hero.badge}
            </span>
          </div>

          {/* Main headline */}
          <h1 style={{ margin: 0, lineHeight: 0.95 }}>
            <span
              style={{
                display: "block",
                fontFamily: "var(--font-playfair), serif",
                fontSize: "clamp(52px, 9vw, 110px)",
                fontWeight: 900,
                color: "#F8F6F0",
                letterSpacing: "-0.02em",
              }}
            >
              {t.hero.headline1}
            </span>
            <span
              className="shimmer-text"
              style={{
                display: "block",
                fontFamily: "var(--font-playfair), serif",
                fontSize: "clamp(52px, 9vw, 110px)",
                fontWeight: 900,
                letterSpacing: "-0.02em",
              }}
            >
              {t.hero.headline2}
            </span>
          </h1>

          {/* Sub tagline */}
          <p
            style={{
              marginTop: 16,
              fontSize: "clamp(14px, 2vw, 19px)",
              fontWeight: 300,
              color: "#C9A84C",
              letterSpacing: "0.25em",
              textTransform: "uppercase",
            }}
          >
            {t.hero.sub}
          </p>

          {/* Description */}
          <p
            style={{
              marginTop: 20,
              fontSize: "clamp(14px, 1.5vw, 17px)",
              color: "rgba(248,246,240,0.7)",
              lineHeight: 1.7,
              maxWidth: 520,
            }}
          >
            {t.hero.desc}
          </p>

          {/* CTAs */}
          <div style={{ display: "flex", gap: 14, marginTop: 36, flexWrap: "wrap" }}>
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
                padding: "15px 30px",
                borderRadius: 6,
                textDecoration: "none",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.122 1.532 5.852L0 24l6.335-1.517A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.891 0-3.658-.52-5.17-1.425L3.5 21.5l.962-3.26A9.944 9.944 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
              </svg>
              {t.hero.cta1}
            </a>
            <a
              href="#fleet"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                color: "#F8F6F0",
                fontWeight: 600,
                fontSize: 14,
                padding: "15px 30px",
                borderRadius: 6,
                textDecoration: "none",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                border: "1px solid rgba(248,246,240,0.25)",
                background: "rgba(248,246,240,0.05)",
                backdropFilter: "blur(10px)",
                transition: "all 0.3s",
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.borderColor = "#C9A84C";
                (e.currentTarget as HTMLElement).style.color = "#C9A84C";
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(248,246,240,0.25)";
                (e.currentTarget as HTMLElement).style.color = "#F8F6F0";
              }}
            >
              {t.hero.cta2}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>

          {/* Stats */}
          <div style={{ display: "flex", gap: 40, marginTop: 56, flexWrap: "wrap" }}>
            {stats.map((s, i) => (
              <div key={i}>
                <div
                  className="shimmer-text"
                  style={{
                    fontFamily: "var(--font-playfair), serif",
                    fontSize: "clamp(28px, 4vw, 42px)",
                    fontWeight: 700,
                    lineHeight: 1,
                  }}
                >
                  {s.num}
                </div>
                <div style={{
                  color: "rgba(248,246,240,0.55)",
                  fontSize: 12,
                  fontWeight: 500,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  marginTop: 4,
                }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: "absolute",
        bottom: 32,
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 10,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 8,
        opacity: 0.6,
      }}>
        <span style={{ fontSize: 10, letterSpacing: "0.2em", color: "#C9A84C", textTransform: "uppercase" }}>Scroll</span>
        <div style={{
          width: 1,
          height: 40,
          background: "linear-gradient(to bottom, #C9A84C, transparent)",
          animation: "floatY 2s ease-in-out infinite",
        }} />
      </div>
    </section>
  );
}
