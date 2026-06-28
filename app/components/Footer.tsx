"use client";
import { useLang } from "../contexts/LanguageContext";

export default function Footer() {
  const { t } = useLang();
  const year = new Date().getFullYear();

  const navLinks = [
    { href: "#home", label: t.nav.home },
    { href: "#fleet", label: t.nav.fleet },
    { href: "#services", label: t.nav.services },
    { href: "#about", label: t.nav.about },
    { href: "#contact", label: t.nav.contact },
  ];

  return (
    <footer style={{ background: "var(--obsidian-light)", borderTop: "1px solid rgba(201,168,76,0.1)" }}>
      {/* CTA Banner */}
      <div style={{
        background: "linear-gradient(135deg, rgba(201,168,76,0.12) 0%, rgba(201,168,76,0.04) 50%, rgba(154,123,53,0.1) 100%)",
        borderBottom: "1px solid rgba(201,168,76,0.1)",
        padding: "48px 24px",
        textAlign: "center",
      }}>
        <p style={{ color: "rgba(248,246,240,0.5)", fontSize: 12, letterSpacing: "0.2em", textTransform: "uppercase", margin: "0 0 12px" }}>
          Temara · Rabat · Maroc
        </p>
        <h3 style={{
          fontFamily: "var(--font-playfair), serif",
          fontSize: "clamp(24px, 4vw, 42px)",
          fontWeight: 800,
          margin: "0 0 20px",
          color: "#F8F6F0",
          letterSpacing: "-0.02em",
        }}>
          Prêt à prendre la route?
        </h3>
        <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
          <a
            href="https://wa.me/212661286020"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold"
            style={{
              color: "#080810", fontWeight: 700, fontSize: 13,
              padding: "13px 28px", borderRadius: 6, textDecoration: "none",
              letterSpacing: "0.08em", textTransform: "uppercase",
            }}
          >
            WhatsApp: +212 661-286020
          </a>
          <a
            href="tel:+212662403837"
            style={{
              color: "#F8F6F0", fontWeight: 600, fontSize: 13,
              padding: "13px 28px", borderRadius: 6, textDecoration: "none",
              letterSpacing: "0.08em", textTransform: "uppercase",
              border: "1px solid rgba(248,246,240,0.2)",
              background: "rgba(248,246,240,0.04)",
              transition: "all 0.3s",
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLElement).style.borderColor = "#C9A84C";
              (e.currentTarget as HTMLElement).style.color = "#C9A84C";
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.borderColor = "rgba(248,246,240,0.2)";
              (e.currentTarget as HTMLElement).style.color = "#F8F6F0";
            }}
          >
            +212 662-403837
          </a>
        </div>
      </div>

      {/* Main footer */}
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "64px 24px 40px" }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr 1fr 1.2fr",
          gap: 48,
          marginBottom: 56,
        }} className="footer-grid">
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
              <div style={{
                width: 48, height: 48, borderRadius: "50%",
                background: "linear-gradient(135deg, #C9A84C, #9A7B35)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 12, fontWeight: 800, color: "#080810",
                boxShadow: "0 0 20px rgba(201,168,76,0.3)",
              }}>ALC</div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 800, letterSpacing: "0.15em", color: "#F8F6F0" }}>ALI LEADER CAR</div>
                <div style={{ fontSize: 11, color: "#C9A84C", letterSpacing: "0.2em", fontWeight: 600 }}>RENTAL</div>
              </div>
            </div>
            <p style={{ color: "rgba(248,246,240,0.5)", fontSize: 14, lineHeight: 1.7, maxWidth: 280, margin: "0 0 24px" }}>
              {t.footer.tagline}
            </p>
            {/* Social icons */}
            <div style={{ display: "flex", gap: 12 }}>
              {[
                { href: "https://www.facebook.com/Ali-Leader-Car", icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" /></svg>, label: "Facebook" },
                { href: "https://www.instagram.com/alileadercar", icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg>, label: "Instagram" },
                { href: "https://wa.me/212661286020", icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" /><path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.122 1.532 5.852L0 24l6.335-1.517A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.891 0-3.658-.52-5.17-1.425L3.5 21.5l.962-3.26A9.944 9.944 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" /></svg>, label: "WhatsApp" },
              ].map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  style={{
                    width: 38, height: 38,
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(201,168,76,0.15)",
                    borderRadius: 8,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: "rgba(248,246,240,0.6)",
                    textDecoration: "none",
                    transition: "all 0.3s",
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.background = "rgba(201,168,76,0.15)";
                    (e.currentTarget as HTMLElement).style.borderColor = "#C9A84C";
                    (e.currentTarget as HTMLElement).style.color = "#C9A84C";
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.05)";
                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(201,168,76,0.15)";
                    (e.currentTarget as HTMLElement).style.color = "rgba(248,246,240,0.6)";
                  }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 style={{ color: "#C9A84C", fontSize: 11, fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", margin: "0 0 20px" }}>
              {t.footer.links}
            </h4>
            <nav style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {navLinks.map((l, i) => (
                <a
                  key={i}
                  href={l.href}
                  style={{
                    color: "rgba(248,246,240,0.55)",
                    textDecoration: "none",
                    fontSize: 14,
                    transition: "color 0.3s",
                  }}
                  onMouseEnter={e => (e.currentTarget.style.color = "#C9A84C")}
                  onMouseLeave={e => (e.currentTarget.style.color = "rgba(248,246,240,0.55)")}
                >
                  {l.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ color: "#C9A84C", fontSize: 11, fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", margin: "0 0 20px" }}>
              Contact
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <a href="tel:+212661286020" style={{ color: "rgba(248,246,240,0.55)", textDecoration: "none", fontSize: 13, transition: "color 0.3s" }}
                onMouseEnter={e => (e.currentTarget.style.color = "#C9A84C")}
                onMouseLeave={e => (e.currentTarget.style.color = "rgba(248,246,240,0.55)")}>
                +212 661-286020
              </a>
              <a href="tel:+212662403837" style={{ color: "rgba(248,246,240,0.55)", textDecoration: "none", fontSize: 13, transition: "color 0.3s" }}
                onMouseEnter={e => (e.currentTarget.style.color = "#C9A84C")}
                onMouseLeave={e => (e.currentTarget.style.color = "rgba(248,246,240,0.55)")}>
                +212 662-403837
              </a>
              <a href="mailto:leadercarali@gmail.com" style={{ color: "rgba(248,246,240,0.55)", textDecoration: "none", fontSize: 13, transition: "color 0.3s" }}
                onMouseEnter={e => (e.currentTarget.style.color = "#C9A84C")}
                onMouseLeave={e => (e.currentTarget.style.color = "rgba(248,246,240,0.55)")}>
                leadercarali@gmail.com
              </a>
              <span style={{ color: "rgba(248,246,240,0.4)", fontSize: 12, lineHeight: 1.5 }}>
                Temara, Rabat, Maroc
              </span>
            </div>
          </div>

          {/* Open Hours */}
          <div>
            <h4 style={{ color: "#C9A84C", fontSize: 11, fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", margin: "0 0 20px" }}>
              Disponibilité
            </h4>
            <div style={{
              background: "rgba(201,168,76,0.07)",
              border: "1px solid rgba(201,168,76,0.15)",
              borderRadius: 10,
              padding: 16,
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#25D366", boxShadow: "0 0 8px #25D366" }} />
                <span style={{ color: "#25D366", fontSize: 12, fontWeight: 700, letterSpacing: "0.05em" }}>Ouvert Maintenant</span>
              </div>
              <p style={{ margin: 0, fontSize: 13, color: "rgba(248,246,240,0.7)", lineHeight: 1.6 }}>
                Disponible 24h/24, 7j/7<br />
                <span style={{ color: "#C9A84C", fontWeight: 600 }}>Temara & Rabat</span>
              </p>
            </div>

            <div style={{ marginTop: 16, padding: "12px 0", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
              <p style={{ margin: 0, fontSize: 12, color: "rgba(248,246,240,0.35)", lineHeight: 1.6 }}>
                Livraison à domicile disponible.<br />
                Contactez-nous pour réserver votre véhicule.
              </p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="divider-gold" />

        {/* Bottom bar */}
        <div style={{
          paddingTop: 24,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 12,
        }}>
          <p style={{ margin: 0, fontSize: 12, color: "rgba(248,246,240,0.3)", letterSpacing: "0.05em" }}>
            © {year} ALI LEADER CAR. {t.footer.rights}
          </p>
          <div style={{ display: "flex", gap: 20 }}>
            {[t.footer.legal, t.footer.privacy].map((l, i) => (
              <a key={i} href="#" style={{
                fontSize: 12,
                color: "rgba(248,246,240,0.3)",
                textDecoration: "none",
                letterSpacing: "0.05em",
                transition: "color 0.3s",
              }}
                onMouseEnter={e => (e.currentTarget.style.color = "#C9A84C")}
                onMouseLeave={e => (e.currentTarget.style.color = "rgba(248,246,240,0.3)")}>
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) { .footer-grid { grid-template-columns: 1fr 1fr !important; } }
        @media (max-width: 500px) { .footer-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </footer>
  );
}
