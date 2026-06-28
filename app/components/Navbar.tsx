"use client";
import { useState, useEffect } from "react";
import { useLang } from "../contexts/LanguageContext";

export default function Navbar() {
  const { t, lang, setLang } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { href: "#home", label: t.nav.home },
    { href: "#fleet", label: t.nav.fleet },
    { href: "#services", label: t.nav.services },
    { href: "#about", label: t.nav.about },
    { href: "#contact", label: t.nav.contact },
  ];

  return (
    <nav
      style={{
        position: "fixed", top: 0, left: 0, right: 0,
        zIndex: 100,
        transition: "all 0.4s ease",
        background: scrolled
          ? "rgba(8,8,16,0.92)"
          : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(201,168,76,0.15)" : "none",
        padding: scrolled ? "12px 0" : "20px 0",
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        {/* Logo */}
        <a href="#home" style={{ display: "flex", alignItems: "center", gap: 12, textDecoration: "none" }}>
          <div style={{
            width: 44, height: 44, borderRadius: "50%",
            background: "linear-gradient(135deg, #C9A84C, #9A7B35)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 11, fontWeight: 800, color: "#080810", letterSpacing: "0.05em",
            boxShadow: "0 0 20px rgba(201,168,76,0.4)",
            flexShrink: 0,
          }}>ALC</div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 800, letterSpacing: "0.2em", color: "#F8F6F0", lineHeight: 1 }}>ALI LEADER</div>
            <div className="shimmer-text" style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.3em", lineHeight: 1.2 }}>CAR RENTAL</div>
          </div>
        </a>

        {/* Desktop links */}
        <div style={{ display: "flex", alignItems: "center", gap: 32 }} className="hidden-mobile">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="nav-link"
              style={{
                color: "rgba(248,246,240,0.8)",
                textDecoration: "none",
                fontSize: 13,
                fontWeight: 500,
                letterSpacing: "0.08em",
                transition: "color 0.3s",
              }}
              onMouseEnter={e => (e.currentTarget.style.color = "#C9A84C")}
              onMouseLeave={e => (e.currentTarget.style.color = "rgba(248,246,240,0.8)")}
            >
              {l.label}
            </a>
          ))}
        </div>

        {/* Right side */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          {/* Language switcher */}
          <div style={{ display: "flex", gap: 4, background: "rgba(255,255,255,0.06)", borderRadius: 20, padding: "3px 4px", border: "1px solid rgba(201,168,76,0.2)" }}>
            {(["fr", "en", "ar"] as const).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                style={{
                  background: lang === l ? "linear-gradient(135deg, #C9A84C, #9A7B35)" : "transparent",
                  border: "none",
                  color: lang === l ? "#080810" : "rgba(248,246,240,0.6)",
                  fontWeight: lang === l ? 700 : 500,
                  fontSize: 11,
                  letterSpacing: "0.08em",
                  padding: "4px 10px",
                  borderRadius: 16,
                  cursor: "pointer",
                  transition: "all 0.3s",
                  textTransform: "uppercase",
                }}
              >
                {l}
              </button>
            ))}
          </div>

          {/* CTA Book */}
          <a
            href="https://wa.me/212661286020"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold hidden-mobile"
            style={{
              color: "#080810", fontWeight: 700, fontSize: 12, letterSpacing: "0.1em",
              padding: "10px 22px", borderRadius: 6, textDecoration: "none",
              textTransform: "uppercase",
            }}
          >
            {t.nav.book}
          </a>

          {/* Hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="show-mobile"
            style={{
              background: "none", border: "none", cursor: "pointer",
              display: "flex", flexDirection: "column", gap: 5, padding: 4,
            }}
          >
            {[0, 1, 2].map(i => (
              <span key={i} style={{
                display: "block", width: 22, height: 2,
                background: "#C9A84C", borderRadius: 2,
                transition: "all 0.3s",
                transform: menuOpen
                  ? i === 0 ? "rotate(45deg) translate(5px, 5px)"
                  : i === 2 ? "rotate(-45deg) translate(5px, -5px)"
                  : "scaleX(0)"
                  : "none",
              }} />
            ))}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div style={{
        maxHeight: menuOpen ? 300 : 0,
        overflow: "hidden",
        transition: "max-height 0.4s ease",
        background: "rgba(8,8,16,0.97)",
        borderTop: menuOpen ? "1px solid rgba(201,168,76,0.1)" : "none",
      }}>
        <div style={{ padding: "12px 24px", display: "flex", flexDirection: "column", gap: 4 }}>
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              style={{
                color: "rgba(248,246,240,0.8)",
                textDecoration: "none",
                fontSize: 15,
                fontWeight: 500,
                padding: "10px 0",
                borderBottom: "1px solid rgba(255,255,255,0.05)",
                letterSpacing: "0.05em",
              }}
            >
              {l.label}
            </a>
          ))}
          <a
            href="https://wa.me/212661286020"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold"
            style={{
              marginTop: 12, textAlign: "center",
              color: "#080810", fontWeight: 700, fontSize: 13,
              padding: "12px 0", borderRadius: 6, textDecoration: "none",
              textTransform: "uppercase", letterSpacing: "0.1em",
            }}
          >
            {t.nav.book}
          </a>
        </div>
      </div>

      <style>{`
        @media (min-width: 769px) { .show-mobile { display: none !important; } }
        @media (max-width: 768px) { .hidden-mobile { display: none !important; } .show-mobile { display: flex !important; } }
      `}</style>
    </nav>
  );
}
