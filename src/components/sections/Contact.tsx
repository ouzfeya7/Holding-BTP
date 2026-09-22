"use client";
import React from "react";
import { GlassButton } from "@/components/ui/GlassButton";
import { Reveal } from "@/components/ui/Reveal";
import { Phone, MessageCircle, MapPin } from "lucide-react";
import { BRAND } from "@/content/site";

interface ContactProps {
  locale: string;
}

export function Contact({ locale }: ContactProps) {
  const isEn = locale === "en";
  const waLink = `${BRAND.whatsapp}?text=${encodeURIComponent(BRAND.whatsappMessage)}`;

  return (
    <section id="contact" className="section-pad bg-sunlit">
      <div className="container">
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
            <div
              style={{
                display: "inline-block",
                background: "var(--teal-100)",
                color: "var(--teal-800)",
                borderRadius: "999px",
                padding: "0.375rem 1rem",
                fontSize: "0.8rem",
                fontWeight: 600,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                marginBottom: "1rem",
                border: "1px solid rgba(14,90,75,0.15)",
              }}
            >
              {isEn ? "Get in touch" : "Nous contacter"}
            </div>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "var(--text-h2)",
                fontWeight: 800,
                color: "var(--teal-900)",
                marginBottom: "0.75rem",
              }}
            >
              {isEn ? "Contact us" : "Contactez-nous"}
            </h2>
            <p style={{ color: "var(--teal-700)", fontSize: "var(--text-body)" }}>
              {isEn
                ? "Our team is available 6 days a week."
                : "Notre équipe est disponible 6 jours sur 7."}
            </p>
          </div>
        </Reveal>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 480px), 1fr))",
            gap: "2rem",
            alignItems: "start",
          }}
        >
          {/* Contact cards */}
          <Reveal>
            <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              {/* Phone */}
              <div
                style={{
                  background: "rgba(255,255,255,0.8)",
                  border: "1px solid rgba(14,90,75,0.12)",
                  borderRadius: "var(--radius-lg)",
                  padding: "1.75rem 2rem",
                  display: "flex",
                  alignItems: "center",
                  gap: "1.25rem",
                }}
              >
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: "var(--radius-md)",
                    background: "var(--teal-100)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    border: "1px solid rgba(14,90,75,0.12)",
                  }}
                >
                  <Phone size={24} color="var(--teal-700)" />
                </div>
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontFamily: "var(--font-display)",
                      fontWeight: 700,
                      color: "var(--teal-900)",
                      marginBottom: "0.25rem",
                    }}
                  >
                    {isEn ? "Call us" : "Appeler"}
                  </div>
                  <a
                    href={`tel:${BRAND.phoneRaw}`}
                    style={{
                      color: "var(--teal-700)",
                      fontWeight: 600,
                      fontSize: "1.1rem",
                      textDecoration: "none",
                      display: "block",
                    }}
                  >
                    {BRAND.phone}
                  </a>
                </div>
                <GlassButton
                  variant="teal"
                  size="sm"
                  href={`tel:${BRAND.phoneRaw}`}
                  aria-label={`Appeler ${BRAND.phone}`}
                >
                  {isEn ? "Call" : "Appeler"}
                </GlassButton>
              </div>

              {/* WhatsApp */}
              <div
                style={{
                  background: "rgba(255,255,255,0.8)",
                  border: "1px solid rgba(14,90,75,0.12)",
                  borderRadius: "var(--radius-lg)",
                  padding: "1.75rem 2rem",
                  display: "flex",
                  alignItems: "center",
                  gap: "1.25rem",
                }}
              >
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: "var(--radius-md)",
                    background: "#dcfce7",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    border: "1px solid rgba(22,163,74,0.2)",
                  }}
                >
                  <MessageCircle size={24} color="#16a34a" />
                </div>
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontFamily: "var(--font-display)",
                      fontWeight: 700,
                      color: "var(--teal-900)",
                      marginBottom: "0.25rem",
                    }}
                  >
                    WhatsApp
                  </div>
                  <span style={{ color: "var(--teal-700)", fontWeight: 600, fontSize: "1.1rem" }}>
                    {BRAND.phone}
                  </span>
                </div>
                <GlassButton
                  variant="orange"
                  size="sm"
                  href={waLink}
                  aria-label="Contacter sur WhatsApp"
                >
                  WhatsApp
                </GlassButton>
              </div>

              {/* Address */}
              <div
                style={{
                  background: "rgba(255,255,255,0.8)",
                  border: "1px solid rgba(14,90,75,0.12)",
                  borderRadius: "var(--radius-lg)",
                  padding: "1.75rem 2rem",
                  display: "flex",
                  alignItems: "center",
                  gap: "1.25rem",
                }}
              >
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: "var(--radius-md)",
                    background: "var(--teal-100)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    border: "1px solid rgba(14,90,75,0.12)",
                  }}
                >
                  <MapPin size={24} color="var(--teal-700)" />
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: "var(--font-display)",
                      fontWeight: 700,
                      color: "var(--teal-900)",
                      marginBottom: "0.25rem",
                    }}
                  >
                    {isEn ? "Address" : "Adresse"}
                  </div>
                  <span style={{ color: "var(--teal-700)", fontWeight: 500 }}>
                    {BRAND.address}
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Map embed placeholder */}
          <Reveal delay={150}>
            <div
              style={{
                borderRadius: "var(--radius-xl)",
                overflow: "hidden",
                border: "1px solid rgba(14,90,75,0.15)",
                boxShadow: "0 20px 60px rgba(6,60,50,0.1)",
                background: "var(--teal-100)",
                aspectRatio: "4/3",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: "1rem",
              }}
            >
              <iframe
                src="https://www.openstreetmap.org/export/embed.html?bbox=-17.44,14.72,-17.25,14.80&layer=mapnik&marker=14.764,-17.350"
                style={{ width: "100%", height: "100%", border: 0 }}
                title="Génie Holding BTP — ZAC Mbao, Dakar"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
