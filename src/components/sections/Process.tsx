"use client";
import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { PHASES } from "@/content/site";

interface ProcessProps {
  locale: string;
}

export function Process({ locale }: ProcessProps) {
  const isEn = locale === "en";
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <section
      ref={containerRef}
      id="processus"
      style={{
        background: "var(--teal-900)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background subtle grid */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(82,201,169,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(82,201,169,0.05) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="container" style={{ paddingBlock: "var(--section-pad)", position: "relative", zIndex: 1 }}>
        {/* Header */}
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: "5rem" }}>
            <div
              style={{
                display: "inline-block",
                background: "rgba(46,168,138,0.15)",
                color: "var(--teal-300)",
                borderRadius: "999px",
                padding: "0.375rem 1rem",
                fontSize: "0.8rem",
                fontWeight: 600,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                marginBottom: "1rem",
                border: "1px solid rgba(82,201,169,0.25)",
              }}
            >
              {isEn ? "Our process" : "Notre processus"}
            </div>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "var(--text-h2)",
                fontWeight: 800,
                color: "white",
                marginBottom: "1rem",
              }}
            >
              {isEn ? "Your project in 3 phases" : "Votre projet en 3 phases"}
            </h2>
            <p style={{ color: "rgba(255,255,255,0.65)", fontSize: "var(--text-body)" }}>
              {isEn
                ? "A proven process, from the first sketch to the delivered villa."
                : "Un processus éprouvé, de la première esquisse à la villa livrée."}
            </p>
          </div>
        </Reveal>

        {/* Phase timeline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "0",
            position: "relative",
          }}
        >
          {/* Vertical connector line */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              left: "calc(50% - 1px)",
              top: "2rem",
              bottom: "2rem",
              width: "2px",
              background:
                "linear-gradient(180deg, transparent 0%, var(--teal-600) 10%, var(--teal-600) 90%, transparent 100%)",
            }}
            className="timeline-line"
          />

          {PHASES.map((phase, i) => {
            const isEven = i % 2 === 0;
            return (
              <Reveal key={phase.id} delay={i * 100}>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr auto 1fr",
                    gap: "2rem",
                    alignItems: "center",
                    paddingBlock: "3rem",
                    position: "relative",
                  }}
                  className="phase-row"
                >
                  {/* Left content */}
                  <div
                    style={{
                      textAlign: "right",
                      ...(isEven ? {} : { opacity: 0, pointerEvents: "none" }),
                    }}
                    className="phase-left"
                  >
                    {isEven && (
                      <PhaseContent phase={phase} isEn={isEn} align="right" />
                    )}
                  </div>

                  {/* Center node */}
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: "0.5rem",
                      zIndex: 2,
                    }}
                  >
                    <div
                      style={{
                        width: 56,
                        height: 56,
                        borderRadius: "50%",
                        background:
                          "linear-gradient(135deg, var(--teal-600) 0%, var(--teal-400) 100%)",
                        border: "3px solid var(--teal-300)",
                        boxShadow: "0 0 0 6px rgba(46,168,138,0.15)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontFamily: "var(--font-display)",
                        fontWeight: 800,
                        fontSize: "1.125rem",
                        color: "white",
                      }}
                    >
                      {phase.number}
                    </div>
                  </div>

                  {/* Right content */}
                  <div
                    style={{
                      textAlign: "left",
                      ...(!isEven ? {} : { opacity: 0, pointerEvents: "none" }),
                    }}
                    className="phase-right"
                  >
                    {!isEven && (
                      <PhaseContent phase={phase} isEn={isEn} align="left" />
                    )}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Mobile timeline override */}
      <style>{`
        @media (max-width: 767px) {
          .timeline-line { display: none; }
          .phase-row {
            grid-template-columns: 1fr !important;
            gap: 1rem !important;
          }
          .phase-left, .phase-right {
            text-align: left !important;
            opacity: 1 !important;
            pointer-events: auto !important;
          }
          .phase-left { order: 2; }
          .phase-right { order: 2; }
        }
      `}</style>
    </section>
  );
}

function PhaseContent({
  phase,
  isEn,
  align,
}: {
  phase: (typeof PHASES)[number];
  isEn: boolean;
  align: "left" | "right";
}) {
  return (
    <div
      style={{
        background: "rgba(255,255,255,0.05)",
        border: "1px solid rgba(255,255,255,0.12)",
        borderRadius: "var(--radius-lg)",
        overflow: "hidden",
        boxShadow: "0 20px 60px rgba(6,60,50,0.3)",
      }}
    >
      {/* Phase image */}
      <div style={{ position: "relative", height: "200px" }}>
        <Image
          src={phase.image}
          alt={isEn ? phase.titleEn : phase.title}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          style={{ objectFit: "cover" }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(180deg, transparent 40%, rgba(10,61,50,0.8) 100%)",
          }}
        />
        {/* Overlay label */}
        <div
          style={{
            position: "absolute",
            bottom: "1rem",
            left: "1rem",
            right: "1rem",
            display: "flex",
            alignItems: "center",
            gap: "0.75rem",
          }}
        >
          <div
            style={{
              height: 3,
              width: "2rem",
              background: "var(--orange-500)",
              borderRadius: "999px",
              flexShrink: 0,
            }}
          />
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: "1rem",
              color: "white",
            }}
          >
            {isEn ? phase.titleEn : phase.title}
          </span>
        </div>
      </div>

      {/* Description */}
      <div style={{ padding: "1.25rem 1.5rem" }}>
        <p
          style={{
            color: "rgba(255,255,255,0.72)",
            fontSize: "0.9rem",
            lineHeight: "1.6",
            textAlign: "left",
          }}
        >
          {isEn ? phase.descriptionEn : phase.description}
        </p>
      </div>
    </div>
  );
}
