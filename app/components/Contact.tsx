"use client";
import { useState } from "react";
import { useLang } from "../contexts/LanguageContext";

export default function Contact() {
  const { t } = useLang();
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", msg: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = () => {
    const text = `Bonjour, je suis ${formData.name}. ${formData.msg} (Email: ${formData.email}, Tel: ${formData.phone})`;
    window.open(`https://wa.me/212661286020?text=${encodeURIComponent(text)}`, "_blank");
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  const infos = [
    {
      icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8 19.79 19.79 0 01.0 1.18 2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 15z" /></svg>,
      label: t.contact.phone,
      value: "+212 661-286020 / +212 662-403837",
      href: "tel:+212661286020",
    },
    {
      icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>,
      label: t.contact.email,
      value: "leadercarali@gmail.com",
      href: "mailto:leadercarali@gmail.com",
    },
    {
      icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" /><circle cx="12" cy="10" r="3" /></svg>,
      label: t.contact.address,
      value: "AL MAOULOUD AL JADID, Immeuble 9, 4ème étage, Appart. 7 — Temara, Maroc",
      href: "https://maps.google.com/?q=Temara+Maroc",
    },
    {
      icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>,
      label: t.contact.hours,
      value: t.contact.hoursVal,
      href: null,
    },
  ];

  return (
    <section id="contact" style={{ padding: "100px 0", background: "var(--obsidian)" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 72 }}>
          <span style={{
            color: "#C9A84C", fontSize: 11, fontWeight: 700,
            letterSpacing: "0.3em", textTransform: "uppercase", display: "block", marginBottom: 16,
          }}>— {t.contact.badge} —</span>
          <h2 style={{
            fontFamily: "var(--font-playfair), serif",
            fontSize: "clamp(32px, 5vw, 58px)",
            fontWeight: 800, color: "#F8F6F0",
            margin: "0 0 16px", letterSpacing: "-0.02em",
          }}>
            {t.contact.title}
          </h2>
          <p style={{ color: "rgba(248,246,240,0.55)", fontSize: 16, maxWidth: 420, margin: "0 auto" }}>
            {t.contact.sub}
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48 }} className="contact-grid">
          {/* Left: Info + Map */}
          <div>
            {/* Contact info cards */}
            <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 32 }}>
              {infos.map((info, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    gap: 16,
                    alignItems: "flex-start",
                    padding: 18,
                    background: "rgba(255,255,255,0.025)",
                    border: "1px solid rgba(201,168,76,0.1)",
                    borderRadius: 12,
                    transition: "all 0.3s",
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(201,168,76,0.3)";
                    (e.currentTarget as HTMLElement).style.background = "rgba(201,168,76,0.05)";
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(201,168,76,0.1)";
                    (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.025)";
                  }}
                >
                  <div style={{
                    width: 44, height: 44, flexShrink: 0,
                    background: "rgba(201,168,76,0.1)",
                    border: "1px solid rgba(201,168,76,0.2)",
                    borderRadius: 10,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: "#C9A84C",
                  }}>
                    {info.icon}
                  </div>
                  <div>
                    <div style={{ fontSize: 11, color: "#C9A84C", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 4 }}>
                      {info.label}
                    </div>
                    {info.href ? (
                      <a href={info.href} target={info.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer"
                        style={{ fontSize: 14, color: "rgba(248,246,240,0.8)", textDecoration: "none", lineHeight: 1.5, transition: "color 0.3s" }}
                        onMouseEnter={e => (e.currentTarget.style.color = "#C9A84C")}
                        onMouseLeave={e => (e.currentTarget.style.color = "rgba(248,246,240,0.8)")}
                      >
                        {info.value}
                      </a>
                    ) : (
                      <span style={{ fontSize: 14, color: "rgba(248,246,240,0.8)", lineHeight: 1.5 }}>{info.value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/212661286020"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 12,
                width: "100%",
                padding: "16px 0",
                background: "linear-gradient(135deg, #25D366, #1da851)",
                borderRadius: 10,
                color: "#fff",
                fontWeight: 700,
                fontSize: 15,
                textDecoration: "none",
                letterSpacing: "0.05em",
                boxShadow: "0 8px 30px rgba(37,211,102,0.25)",
                transition: "all 0.3s",
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
                (e.currentTarget as HTMLElement).style.boxShadow = "0 12px 40px rgba(37,211,102,0.4)";
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 30px rgba(37,211,102,0.25)";
              }}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.122 1.532 5.852L0 24l6.335-1.517A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.891 0-3.658-.52-5.17-1.425L3.5 21.5l.962-3.26A9.944 9.944 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
              </svg>
              {t.contact.whatsapp}
            </a>

            {/* Map */}
            <div style={{
              marginTop: 32,
              borderRadius: 16,
              overflow: "hidden",
              border: "1px solid rgba(201,168,76,0.2)",
              height: 240,
              boxShadow: "0 20px 60px rgba(0,0,0,0.4)",
            }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3313.8!2d-6.9065!3d33.9284!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xda7055aa5aebfd7%3A0x7ba89d8a9d!2sTamara%2C+Morocco!5e0!3m2!1sfr!2sma!4v1714999999999!5m2!1sfr!2sma"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) saturate(0.7)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ali Leader Car Location"
              />
            </div>
          </div>

          {/* Right: Contact form */}
          <div style={{
            background: "rgba(255,255,255,0.025)",
            border: "1px solid rgba(201,168,76,0.12)",
            borderRadius: 20,
            padding: "40px 36px",
          }}>
            <h3 style={{
              fontFamily: "var(--font-playfair), serif",
              fontSize: 26,
              fontWeight: 700,
              color: "#F8F6F0",
              margin: "0 0 32px",
            }}>
              {t.contact.title}
            </h3>

            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              {[
                { key: "name", label: t.contact.form.name, type: "text" },
                { key: "email", label: t.contact.form.email, type: "email" },
                { key: "phone", label: t.contact.form.phone, type: "tel" },
              ].map((field) => (
                <div key={field.key}>
                  <label style={{ display: "block", fontSize: 12, color: "#C9A84C", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8 }}>
                    {field.label}
                  </label>
                  <input
                    type={field.type}
                    value={formData[field.key as keyof typeof formData]}
                    onChange={e => setFormData(p => ({ ...p, [field.key]: e.target.value }))}
                    style={{
                      width: "100%",
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(201,168,76,0.15)",
                      borderRadius: 8,
                      padding: "12px 16px",
                      color: "#F8F6F0",
                      fontSize: 14,
                      outline: "none",
                      transition: "border-color 0.3s",
                    }}
                    onFocus={e => (e.target.style.borderColor = "#C9A84C")}
                    onBlur={e => (e.target.style.borderColor = "rgba(201,168,76,0.15)")}
                  />
                </div>
              ))}

              <div>
                <label style={{ display: "block", fontSize: 12, color: "#C9A84C", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8 }}>
                  {t.contact.form.msg}
                </label>
                <textarea
                  value={formData.msg}
                  onChange={e => setFormData(p => ({ ...p, msg: e.target.value }))}
                  rows={5}
                  style={{
                    width: "100%",
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(201,168,76,0.15)",
                    borderRadius: 8,
                    padding: "12px 16px",
                    color: "#F8F6F0",
                    fontSize: 14,
                    outline: "none",
                    resize: "vertical",
                    transition: "border-color 0.3s",
                    fontFamily: "inherit",
                  }}
                  onFocus={e => (e.target.style.borderColor = "#C9A84C")}
                  onBlur={e => (e.target.style.borderColor = "rgba(201,168,76,0.15)")}
                />
              </div>

              <button
                onClick={handleSubmit}
                className="btn-gold"
                style={{
                  width: "100%",
                  padding: "15px 0",
                  borderRadius: 8,
                  border: "none",
                  cursor: "pointer",
                  color: "#080810",
                  fontWeight: 700,
                  fontSize: 14,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                }}
              >
                {sent ? "✓ Envoyé!" : t.contact.form.send}
              </button>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) { .contact-grid { grid-template-columns: 1fr !important; } }
        input::placeholder, textarea::placeholder { color: rgba(248,246,240,0.25); }
      `}</style>
    </section>
  );
}
