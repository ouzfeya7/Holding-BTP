"use client";
import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";
import { X, ZoomIn, ChevronLeft, ChevronRight } from "lucide-react";
import { PROJECTS } from "@/content/site";

const FILTERS = ["Tous", "Villa", "Gros Œuvres", "Rénovation"] as const;
const FILTERS_EN = ["All", "Villa", "Structural works", "Renovation"] as const;

interface RealisationsProps {
  locale: string;
}

export function Realisations({ locale }: RealisationsProps) {
  const isEn = locale === "en";
  const [activeFilter, setActiveFilter] = useState(0);
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filters = isEn ? FILTERS_EN : FILTERS;

  const filtered =
    activeFilter === 0
      ? PROJECTS
      : PROJECTS.filter((p) => {
          const label = filters[activeFilter] as string;
          if (label === "Villa") return p.type === "Villa";
          if (label === "Gros Œuvres" || label === "Structural works") return p.type === "Gros Œuvres";
          if (label === "Rénovation" || label === "Renovation") return p.type === "Rénovation";
          return true;
        });

  const nextProject = useCallback(() => {
    setLightbox((prev) => (prev !== null ? (prev + 1) % PROJECTS.length : null));
  }, []);

  const prevProject = useCallback(() => {
    setLightbox((prev) => (prev !== null ? (prev - 1 + PROJECTS.length) % PROJECTS.length : null));
  }, []);

  // Keyboard navigation & body scroll lock
  useEffect(() => {
    if (lightbox === null) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightbox(null);
      } else if (e.key === "ArrowRight") {
        nextProject();
      } else if (e.key === "ArrowLeft") {
        prevProject();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightbox, nextProject, prevProject]);

  return (
    <section id="realisations" className="section-pad" style={{ background: "var(--teal-50)" }}>
      <div className="container">
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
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
              {isEn ? "Portfolio" : "Réalisations"}
            </div>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "var(--text-h2)",
                fontWeight: 800,
                color: "var(--teal-900)",
                marginBottom: "1rem",
              }}
            >
              {isEn ? "Our projects" : "Nos réalisations"}
            </h2>
            <p style={{ color: "var(--teal-700)", fontSize: "var(--text-body)" }}>
              {isEn
                ? "Discover projects completed in Dakar and the Senegambia region."
                : "Découvrez nos projets réalisés à Dakar et en Sénégambie."}
            </p>
          </div>
        </Reveal>

        {/* Filter bar */}
        <Reveal>
          <div
            role="tablist"
            aria-label={isEn ? "Filter projects" : "Filtrer les réalisations"}
            style={{
              display: "flex",
              gap: "0.5rem",
              flexWrap: "wrap",
              justifyContent: "center",
              marginBottom: "2.5rem",
            }}
          >
            {filters.map((f, i) => (
              <button
                key={f}
                role="tab"
                aria-selected={activeFilter === i}
                onClick={() => setActiveFilter(i)}
                style={{
                  padding: "0.5rem 1.25rem",
                  borderRadius: "999px",
                  fontFamily: "var(--font-body)",
                  fontWeight: 600,
                  fontSize: "0.875rem",
                  cursor: "pointer",
                  transition: "all 200ms var(--ease-smooth)",
                  border: "1px solid",
                  background: activeFilter === i ? "var(--teal-800)" : "white",
                  color: activeFilter === i ? "white" : "var(--teal-800)",
                  borderColor: activeFilter === i ? "var(--teal-800)" : "rgba(14,90,75,0.2)",
                  boxShadow: activeFilter === i ? "0 4px 12px rgba(14,90,75,0.2)" : "none",
                }}
              >
                {f}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Grid */}
        <motion.div
          layout
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 320px), 1fr))",
            gap: "1.5rem",
          }}
        >
          <AnimatePresence>
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
              >
                <GlassCard
                  role="button"
                  tabIndex={0}
                  aria-haspopup="dialog"
                  aria-label={`${project.title} - ${project.location} (${project.type})`}
                  onClick={() => setLightbox(PROJECTS.indexOf(project))}
                  onKeyDown={(e: React.KeyboardEvent<HTMLDivElement>) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setLightbox(PROJECTS.indexOf(project));
                    }
                  }}
                  style={{
                    overflow: "hidden",
                    background: "white",
                    border: "1px solid rgba(14,90,75,0.1)",
                    backdropFilter: "none",
                    cursor: "pointer",
                  }}
                >
                  {/* Image */}
                  <div style={{ position: "relative", height: "220px" }}>
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      style={{ objectFit: "cover", transition: "transform 400ms var(--ease-smooth)" }}
                    />
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        background: "linear-gradient(180deg, transparent 50%, rgba(6,30,25,0.6) 100%)",
                      }}
                    />
                    {/* Zoom icon overlay */}
                    <div
                      style={{
                        position: "absolute",
                        top: "1rem",
                        right: "1rem",
                        width: 36,
                        height: 36,
                        borderRadius: "50%",
                        background: "rgba(255,255,255,0.15)",
                        backdropFilter: "blur(8px)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <ZoomIn size={16} color="white" />
                    </div>
                    {/* Type badge */}
                    <div
                      style={{
                        position: "absolute",
                        bottom: "0.75rem",
                        left: "0.75rem",
                        background: "var(--orange-500)",
                        color: "white",
                        borderRadius: "999px",
                        padding: "0.25rem 0.75rem",
                        fontSize: "0.75rem",
                        fontWeight: 700,
                      }}
                    >
                      {project.type}
                    </div>
                  </div>

                  {/* Info */}
                  <div style={{ padding: "1.25rem 1.5rem" }}>
                    <h3
                      style={{
                        fontFamily: "var(--font-display)",
                        fontWeight: 700,
                        fontSize: "var(--text-h4)",
                        color: "var(--teal-900)",
                        marginBottom: "0.25rem",
                      }}
                    >
                      {project.title}
                    </h3>
                    <p style={{ color: "var(--teal-600)", fontSize: "var(--text-small)" }}>
                      📍 {project.location}
                    </p>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox accessible */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={PROJECTS[lightbox].title}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 200,
              background: "rgba(6,30,25,0.92)",
              backdropFilter: "blur(20px)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "1rem",
            }}
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
              style={{
                position: "relative",
                width: "100%",
                maxWidth: "920px",
                borderRadius: "var(--radius-xl)",
                overflow: "hidden",
                background: "var(--teal-950)",
                boxShadow: "0 25px 60px rgba(0,0,0,0.5)",
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <div style={{ position: "relative", aspectRatio: "16/9" }}>
                <Image
                  src={PROJECTS[lightbox].image}
                  alt={PROJECTS[lightbox].title}
                  fill
                  style={{ objectFit: "cover" }}
                  sizes="920px"
                  priority
                />
              </div>

              {/* Prev / Next buttons */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  prevProject();
                }}
                style={{
                  position: "absolute",
                  left: "1rem",
                  top: "calc(50% - 24px)",
                  width: 44,
                  height: 44,
                  borderRadius: "50%",
                  background: "rgba(6,30,25,0.7)",
                  backdropFilter: "blur(8px)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  border: "1px solid rgba(255,255,255,0.2)",
                  color: "white",
                  cursor: "pointer",
                  transition: "transform 150ms",
                }}
                aria-label={isEn ? "Previous project" : "Projet précédent"}
              >
                <ChevronLeft size={22} />
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  nextProject();
                }}
                style={{
                  position: "absolute",
                  right: "1rem",
                  top: "calc(50% - 24px)",
                  width: 44,
                  height: 44,
                  borderRadius: "50%",
                  background: "rgba(6,30,25,0.7)",
                  backdropFilter: "blur(8px)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  border: "1px solid rgba(255,255,255,0.2)",
                  color: "white",
                  cursor: "pointer",
                  transition: "transform 150ms",
                }}
                aria-label={isEn ? "Next project" : "Projet suivant"}
              >
                <ChevronRight size={22} />
              </button>

              {/* Footer info & close */}
              <div
                style={{
                  padding: "1.25rem 2rem",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  background: "rgba(6,30,25,0.95)",
                  borderTop: "1px solid rgba(255,255,255,0.1)",
                }}
              >
                <div>
                  <h3
                    style={{
                      fontFamily: "var(--font-display)",
                      fontWeight: 700,
                      color: "white",
                      fontSize: "1.25rem",
                      marginBottom: "0.25rem",
                    }}
                  >
                    {PROJECTS[lightbox].title}
                  </h3>
                  <p style={{ color: "var(--teal-300)", fontSize: "0.875rem" }}>
                    📍 {PROJECTS[lightbox].location} &nbsp;•&nbsp;{" "}
                    <span style={{ color: "var(--orange-400)", fontWeight: 600 }}>
                      {PROJECTS[lightbox].type}
                    </span>
                  </p>
                </div>
                <div style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.85rem" }}>
                  {lightbox + 1} / {PROJECTS.length}
                </div>
              </div>

              {/* Close button */}
              <button
                onClick={() => setLightbox(null)}
                style={{
                  position: "absolute",
                  top: "1rem",
                  right: "1rem",
                  width: 40,
                  height: 40,
                  borderRadius: "50%",
                  background: "rgba(6,30,25,0.75)",
                  backdropFilter: "blur(8px)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  border: "1px solid rgba(255,255,255,0.2)",
                  cursor: "pointer",
                  color: "white",
                }}
                aria-label={isEn ? "Close preview (Escape)" : "Fermer l'aperçu (Échap)"}
              >
                <X size={18} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
