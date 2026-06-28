"use client";
import { useLang } from "../contexts/LanguageContext";

const cars = [
  {
    name: "Peugeot 3008",
    category: "SUV Premium",
    img: "https://images.unsplash.com/photo-1625047509168-a7026f36de04?w=800&q=80",
    price: "450",
    features: ["Automatique", "GPS", "Climatisé", "5 places"],
    badge: "★ Top",
  },
  {
    name: "Opel Mokka",
    category: "SUV Compact",
    img: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=800&q=80",
    price: "380",
    features: ["Automatique", "Bluetooth", "Climatisé", "5 places"],
    badge: null,
  },
  {
    name: "Dacia Sandero",
    category: "Citadine",
    img: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800&q=80",
    price: "220",
    features: ["Manuelle", "Économique", "Climatisé", "5 places"],
    badge: "Prix",
  },
  {
    name: "Hyundai Accent",
    category: "Berline",
    img: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=800&q=80",
    price: "290",
    features: ["Automatique", "Caméra", "Climatisé", "5 places"],
    badge: "Nouveau",
  },
  {
    name: "Peugeot 208",
    category: "Citadine Premium",
    img: "https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=800&q=80",
    price: "310",
    features: ["Automatique", "LED", "Climatisé", "5 places"],
    badge: null,
  },
  {
    name: "SUV Luxe",
    category: "SUV Grand Format",
    img: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&q=80",
    price: "550",
    features: ["Automatique", "Cuir", "4x4", "7 places"],
    badge: "Luxe",
  },
];

export default function Fleet() {
  const { t } = useLang();

  return (
    <section id="fleet" style={{ padding: "100px 0", background: "var(--obsidian-mid)" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <span style={{
            display: "inline-block",
            color: "#C9A84C",
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            marginBottom: 16,
          }}>
            — {t.fleet.badge} —
          </span>
          <h2 style={{
            fontFamily: "var(--font-playfair), serif",
            fontSize: "clamp(32px, 5vw, 58px)",
            fontWeight: 800,
            color: "#F8F6F0",
            margin: "0 0 16px",
            letterSpacing: "-0.02em",
          }}>
            {t.fleet.title}
          </h2>
          <p style={{
            color: "rgba(248,246,240,0.55)",
            fontSize: 16,
            maxWidth: 520,
            margin: "0 auto",
            lineHeight: 1.6,
          }}>
            {t.fleet.sub}
          </p>
        </div>

        {/* Cars grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
          gap: 28,
        }}>
          {cars.map((car, i) => (
            <div
              key={i}
              className="car-card"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(201,168,76,0.1)",
                borderRadius: 16,
                overflow: "hidden",
                transition: "all 0.4s ease",
                cursor: "pointer",
              }}
              onMouseEnter={e => {
                const el = e.currentTarget;
                el.style.transform = "translateY(-8px)";
                el.style.borderColor = "rgba(201,168,76,0.4)";
              }}
              onMouseLeave={e => {
                const el = e.currentTarget;
                el.style.transform = "translateY(0)";
                el.style.borderColor = "rgba(201,168,76,0.1)";
              }}
            >
              {/* Image */}
              <div style={{ position: "relative", height: 220, overflow: "hidden" }}>
                <img
                  src={car.img}
                  alt={car.name}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    transition: "transform 0.6s ease",
                  }}
                  onMouseEnter={e => ((e.target as HTMLImageElement).style.transform = "scale(1.08)")}
                  onMouseLeave={e => ((e.target as HTMLImageElement).style.transform = "scale(1)")}
                />
                <div style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(to top, rgba(8,8,16,0.7) 0%, transparent 60%)",
                }} />
                {car.badge && (
                  <div style={{
                    position: "absolute",
                    top: 14,
                    right: 14,
                    background: "linear-gradient(135deg, #C9A84C, #9A7B35)",
                    color: "#080810",
                    fontSize: 10,
                    fontWeight: 800,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    padding: "4px 12px",
                    borderRadius: 20,
                  }}>
                    {car.badge}
                  </div>
                )}
              </div>

              {/* Content */}
              <div style={{ padding: 24 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                  <div>
                    <h3 style={{ margin: 0, fontSize: 20, fontWeight: 700, color: "#F8F6F0", letterSpacing: "-0.01em" }}>{car.name}</h3>
                    <p style={{ margin: "4px 0 0", fontSize: 12, color: "#C9A84C", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase" }}>{car.category}</p>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: 11, color: "rgba(248,246,240,0.4)", letterSpacing: "0.05em" }}>DH/</div>
                    <div className="gold-text" style={{ fontSize: 28, fontWeight: 800, lineHeight: 1, letterSpacing: "-0.02em" }}>{car.price}</div>
                    <div style={{ fontSize: 10, color: "rgba(248,246,240,0.4)", textTransform: "uppercase", letterSpacing: "0.05em" }}>{t.fleet.day}</div>
                  </div>
                </div>

                {/* Features */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 20 }}>
                  {car.features.map((f, fi) => (
                    <span key={fi} style={{
                      background: "rgba(201,168,76,0.08)",
                      border: "1px solid rgba(201,168,76,0.15)",
                      color: "rgba(248,246,240,0.7)",
                      fontSize: 11,
                      fontWeight: 500,
                      padding: "3px 10px",
                      borderRadius: 20,
                    }}>{f}</span>
                  ))}
                </div>

                <a
                  href="https://wa.me/212661286020"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 8,
                    width: "100%",
                    padding: "12px 0",
                    borderRadius: 8,
                    color: "#080810",
                    fontWeight: 700,
                    fontSize: 13,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    textDecoration: "none",
                  }}
                >
                  {t.fleet.book}
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
