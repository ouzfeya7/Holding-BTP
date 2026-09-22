"use client";
import React from "react";
import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { BRAND } from "@/content/site";
import { Phone, MessageCircle, MapPin } from "lucide-react";

interface FooterProps {
  locale: string;
}

const NAV_LINKS = [
  { href: "#services", label: "Services" },
  { href: "#processus", label: "Processus" },
  { href: "#realisations", label: "Réalisations" },
  { href: "#devis", label: "Devis" },
  { href: "#contact", label: "Contact" },
];

export function Footer({ locale }: FooterProps) {
  const isEn = locale === "en";
  const year = new Date().getFullYear();

  return (
    <footer
      style={{
        background: "linear-gradient(180deg, var(--teal-950) 0%, #030f0c 100%)",
        borderTop: "1px solid rgba(82,201,169,0.12)",
        paddingTop: "4rem",
        paddingBottom: "2rem",
      }}
    >
      <div className="container">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 200px), 1fr))",
            gap: "3rem",
            marginBottom: "3rem",
          }}
        >
          {/* Brand */}
          <div style={{ gridColumn: "span 2" }} className="footer-brand">
            <Link href={`/${locale}`} aria-label="Accueil">
              <Logo variant="full" style={{ height: 52, width: "auto", marginBottom: "1.25rem" }} />
            </Link>
            <p
              style={{
                color: "rgba(255,255,255,0.55)",
                fontSize: "0.9rem",
                lineHeight: 1.7,
                maxWidth: "320px",
              }}
            >
              {isEn
                ? "Construction, renovation and civil engineering in Dakar, Senegal. Your project, tailored."
                : "Construction, rénovation et génie civil à Dakar, Sénégal. Votre projet sur mesure."}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <div
              style={{
                color: "rgba(255,255,255,0.4)",
                fontSize: "0.75rem",
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                marginBottom: "1.25rem",
              }}
            >
              {isEn ? "Navigation" : "Navigation"}
            </div>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    style={{
                      color: "rgba(255,255,255,0.65)",
                      fontSize: "0.9rem",
                      transition: "color 200ms",
                      textDecoration: "none",
                    }}
                    onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "white")}
                    onMouseLeave={(e) =>
                      ((e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.65)")
                    }
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <div
              style={{
                color: "rgba(255,255,255,0.4)",
                fontSize: "0.75rem",
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                marginBottom: "1.25rem",
              }}
            >
              {isEn ? "Contact" : "Contact"}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.875rem" }}>
              <a
                href={`tel:${BRAND.phoneRaw}`}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.625rem",
                  color: "rgba(255,255,255,0.65)",
                  fontSize: "0.9rem",
                  textDecoration: "none",
                  transition: "color 200ms",
                }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "white")}
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.65)")
                }
              >
                <Phone size={15} color="var(--teal-400)" />
                {BRAND.phone}
              </a>
              <a
                href={BRAND.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.625rem",
                  color: "rgba(255,255,255,0.65)",
                  fontSize: "0.9rem",
                  textDecoration: "none",
                  transition: "color 200ms",
                }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "white")}
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.65)")
                }
              >
                <MessageCircle size={15} color="#22c55e" />
                WhatsApp
              </a>
              <div
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "0.625rem",
                  color: "rgba(255,255,255,0.55)",
                  fontSize: "0.9rem",
                }}
              >
                <MapPin size={15} color="var(--teal-400)" style={{ marginTop: 2, flexShrink: 0 }} />
                {BRAND.address}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,0.08)",
            paddingTop: "1.5rem",
            display: "flex",
            flexWrap: "wrap",
            gap: "1rem",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <p style={{ color: "rgba(255,255,255,0.35)", fontSize: "0.8rem" }}>
            © {year} {BRAND.name} — {isEn ? "All rights reserved" : "Tous droits réservés"}
          </p>
          <div style={{ display: "flex", gap: "1.5rem" }}>
            <Link
              href={`/${locale}/mentions-legales`}
              style={{ color: "rgba(255,255,255,0.35)", fontSize: "0.8rem", textDecoration: "none" }}
            >
              {isEn ? "Legal notice" : "Mentions légales"}
            </Link>
            <Link
              href={`/${locale}/politique-confidentialite`}
              style={{ color: "rgba(255,255,255,0.35)", fontSize: "0.8rem", textDecoration: "none" }}
            >
              {isEn ? "Privacy policy" : "Confidentialité"}
            </Link>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 639px) {
          .footer-brand { grid-column: span 1 !important; }
        }
      `}</style>
    </footer>
  );
}
