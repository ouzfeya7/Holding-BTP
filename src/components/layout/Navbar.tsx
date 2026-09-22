"use client";
import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/ui/Logo";
import { GlassButton } from "@/components/ui/GlassButton";
import { Menu, X } from "lucide-react";
import { BRAND } from "@/content/site";

const NAV_LINKS = [
  { href: "#services", label: "Services", labelEn: "Services" },
  { href: "#processus", label: "Processus", labelEn: "Process" },
  { href: "#realisations", label: "Réalisations", labelEn: "Projects" },
  { href: "#contact", label: "Contact", labelEn: "Contact" },
];

interface NavbarProps {
  locale: string;
}

export function Navbar({ locale }: NavbarProps) {
  const [visible, setVisible] = useState(true);
  const [atTop, setAtTop] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const lastScroll = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const current = window.scrollY;
      setAtTop(current < 20);
      if (current < 80) {
        setVisible(true);
      } else if (current > lastScroll.current + 5) {
        setVisible(false);
        setMenuOpen(false);
      } else if (current < lastScroll.current - 5) {
        setVisible(true);
      }
      lastScroll.current = current;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isEn = locale === "en";

  return (
    <>
      <AnimatePresence>
        {visible && (
          /* Static wrapper owns positioning/centering */
          <div
            style={{
              position: "fixed",
              top: "1rem",
              left: "1rem",
              right: "1rem",
              zIndex: 100,
              maxWidth: "1200px",
              marginInline: "auto",
            }}
          >
            <motion.header
              initial={{ y: -80, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -80, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
            {/* Glass pill navbar */}
            <nav
              style={{
                background: atTop
                  ? "rgba(255,255,255,0.08)"
                  : "rgba(10,61,50,0.75)",
                backdropFilter: "blur(28px) saturate(180%) brightness(1.06)",
                WebkitBackdropFilter: "blur(28px) saturate(180%) brightness(1.06)",
                border: "1px solid rgba(255,255,255,0.3)",
                borderRadius: "999px",
                boxShadow:
                  "inset 0 1px 0 rgba(255,255,255,0.55), 0 20px 60px rgba(6,60,50,0.25)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "0.625rem 1.25rem",
                gap: "1rem",
              }}
              aria-label="Navigation principale"
            >
              {/* Logo */}
              <Link href={`/${locale}`} aria-label="Génie Holding BTP — Accueil">
                <Logo variant="icon" style={{ width: 44, height: 44 }} />
              </Link>

              {/* Desktop links */}
              <ul
                style={{
                  display: "flex",
                  listStyle: "none",
                  gap: "0.25rem",
                  alignItems: "center",
                }}
                className="nav-links-desktop"
              >
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      style={{
                        color: "white",
                        fontFamily: "var(--font-body)",
                        fontSize: "0.9rem",
                        fontWeight: 500,
                        padding: "0.5rem 0.875rem",
                        borderRadius: "999px",
                        display: "block",
                        transition: "background 200ms, color 200ms",
                        textDecoration: "none",
                      }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLElement).style.background =
                          "rgba(255,255,255,0.12)";
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLElement).style.background = "transparent";
                      }}
                    >
                      {isEn ? link.labelEn : link.label}
                    </a>
                  </li>
                ))}
              </ul>

              {/* Right side */}
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                {/* Locale toggle */}
                <Link
                  href={isEn ? "/fr" : "/en"}
                  style={{
                    color: "rgba(255,255,255,0.8)",
                    fontSize: "0.8rem",
                    fontWeight: 600,
                    padding: "0.35rem 0.75rem",
                    borderRadius: "999px",
                    border: "1px solid rgba(255,255,255,0.25)",
                    transition: "background 200ms",
                    display: "none",
                  }}
                  className="locale-toggle"
                  aria-label={isEn ? "Passer en français" : "Switch to English"}
                >
                  {isEn ? "FR" : "EN"}
                </Link>

                {/* CTA */}
                <GlassButton
                  variant="orange"
                  size="sm"
                  href="#devis"
                  id="nav-devis-cta"
                  aria-label={isEn ? "Get a quote" : "Demander un devis"}
                  className="nav-cta-desktop"
                >
                  {isEn ? "Get a quote" : "Demander un devis"}
                </GlassButton>

                {/* Burger — mobile only */}
                <button
                  aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
                  aria-expanded={menuOpen}
                  onClick={() => setMenuOpen(!menuOpen)}
                  style={{
                    color: "white",
                    padding: "0.5rem",
                    borderRadius: "50%",
                    background: menuOpen ? "rgba(255,255,255,0.15)" : "transparent",
                    transition: "background 200ms",
                    display: "none",
                    minWidth: 44,
                    minHeight: 44,
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                  className="burger-btn"
                >
                  {menuOpen ? <X size={22} /> : <Menu size={22} />}
                </button>
              </div>
            </nav>

            {/* Mobile dropdown */}
            <AnimatePresence>
              {menuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -12, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -12, scale: 0.97 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  style={{
                    marginTop: "0.5rem",
                    background: "rgba(10,61,50,0.9)",
                    backdropFilter: "blur(28px) saturate(180%)",
                    WebkitBackdropFilter: "blur(28px) saturate(180%)",
                    border: "1px solid rgba(255,255,255,0.2)",
                    borderRadius: "var(--radius-xl)",
                    padding: "1rem",
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.25rem",
                  }}
                >
                  {NAV_LINKS.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      style={{
                        color: "white",
                        fontFamily: "var(--font-body)",
                        fontSize: "1rem",
                        fontWeight: 500,
                        padding: "0.875rem 1.25rem",
                        borderRadius: "var(--radius-md)",
                        display: "block",
                        transition: "background 200ms",
                        textDecoration: "none",
                      }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLElement).style.background =
                          "rgba(255,255,255,0.1)";
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLElement).style.background = "transparent";
                      }}
                    >
                      {isEn ? link.labelEn : link.label}
                    </a>
                  ))}
                  <div style={{ marginTop: "0.5rem", padding: "0 0.25rem" }}>
                    <GlassButton
                      variant="orange"
                      size="md"
                      href="#devis"
                      style={{ width: "100%", justifyContent: "center" }}
                      onClick={() => setMenuOpen(false)}
                    >
                      {isEn ? "Get a quote" : "Demander un devis"}
                    </GlassButton>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.header>
          </div>
        )}
      </AnimatePresence>

      <style>{`
        .nav-links-desktop { display: flex; }
        .nav-cta-desktop { display: inline-flex; }
        .locale-toggle { display: block; }
        .burger-btn { display: none; }
        @media (max-width: 767px) {
          .nav-links-desktop { display: none !important; }
          .nav-cta-desktop { display: none !important; }
          .locale-toggle { display: none !important; }
          .burger-btn { display: flex !important; }
        }
      `}</style>
    </>
  );
}
