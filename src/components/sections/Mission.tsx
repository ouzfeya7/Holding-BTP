"use client";
import React from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlassButton } from "@/components/ui/GlassButton";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { MapPin, ShieldCheck, Eye } from "lucide-react";
import { BRAND, MISSION_POINTS, SERVICES } from "@/content/site";
import {
  Building2, PaintbrushIcon, Layers, Hammer, Box, Grid3X3,
  FileText, Milestone, ClipboardCheck
} from "lucide-react";

const ICON_MAP: Record<string, React.ComponentType<{ size?: number; color?: string }>> = {
  "building-2": Building2,
  "paintbrush-2": PaintbrushIcon,
  "layers": Layers,
  "hammer": Hammer,
  "cube": Box,
  "grid-3x3": Grid3X3,
  "file-text": FileText,
  "milestone": Milestone,
  "clipboard-check": ClipboardCheck,
  "map-pin": MapPin,
  "shield-check": ShieldCheck,
  "eye": Eye,
};

interface MissionProps {
  locale: string;
}

export function Mission({ locale }: MissionProps) {
  const isEn = locale === "en";
  const waLink = `${BRAND.whatsapp}?text=${encodeURIComponent(BRAND.whatsappMessage)}`;

  return (
    <section
      id="mission"
      className="section-pad"
      style={{
        background: "linear-gradient(160deg, var(--teal-950) 0%, var(--teal-800) 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Teal orb */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          width: "600px",
          height: "600px",
          bottom: "-200px",
          left: "-150px",
          background: "radial-gradient(circle, rgba(46,168,138,0.12) 0%, transparent 70%)",
          borderRadius: "50%",
          filter: "blur(40px)",
        }}
      />
      {/* Orange orb */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          width: "400px",
          height: "400px",
          top: "-100px",
          right: "-100px",
          background: "radial-gradient(circle, rgba(232,105,43,0.12) 0%, transparent 70%)",
          borderRadius: "50%",
          filter: "blur(40px)",
        }}
      />

      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 480px), 1fr))",
            gap: "4rem",
            alignItems: "start",
          }}
        >
          {/* Left — why us */}
          <Reveal>
            <div>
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
                  marginBottom: "1.25rem",
                  border: "1px solid rgba(82,201,169,0.2)",
                }}
              >
                {isEn ? "Why us" : "Pourquoi nous"}
              </div>
              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "var(--text-h2)",
                  fontWeight: 800,
                  color: "white",
                  marginBottom: "1.25rem",
                }}
              >
                {isEn ? "Why choose us?" : "Pourquoi nous choisir\u00a0?"}
              </h2>
              <p
                style={{
                  color: "rgba(255,255,255,0.72)",
                  fontSize: "var(--text-body)",
                  lineHeight: "var(--leading-normal)",
                  marginBottom: "2.5rem",
                  maxWidth: "480px",
                }}
              >
                {isEn
                  ? "Génie Holding BTP SUARL is a team of passionate engineers and technicians, rooted in Dakar, mastering every stage of your construction project — from technical study to the final finish."
                  : "Génie Holding BTP SUARL, c'est une équipe d'ingénieurs et de techniciens passionnés, ancrée à Dakar, maîtrisant chaque étape de votre chantier — de l'étude technique à la dernière finition."}
              </p>

              {/* Mission points */}
              <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem", marginBottom: "2.5rem" }}>
                {MISSION_POINTS.map((point) => {
                  const IconComp = ICON_MAP[point.icon];
                  return (
                    <div
                      key={point.title}
                      style={{
                        display: "flex",
                        gap: "1rem",
                        alignItems: "flex-start",
                      }}
                    >
                      <div
                        style={{
                          width: 44,
                          height: 44,
                          borderRadius: "var(--radius-md)",
                          background: "rgba(46,168,138,0.15)",
                          border: "1px solid rgba(82,201,169,0.25)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        {IconComp && <IconComp size={20} color="var(--teal-300)" />}
                      </div>
                      <div>
                        <div
                          style={{
                            fontFamily: "var(--font-display)",
                            fontWeight: 700,
                            color: "white",
                            marginBottom: "0.25rem",
                          }}
                        >
                          {isEn ? point.titleEn : point.title}
                        </div>
                        <p style={{ color: "rgba(255,255,255,0.65)", fontSize: "0.9rem", lineHeight: 1.6 }}>
                          {point.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <GlassButton variant="orange" size="lg" href="#devis" id="mission-devis-cta">
                {isEn ? "Start your project" : "Démarrer votre projet"}
              </GlassButton>
            </div>
          </Reveal>

          {/* Right — services grid */}
          <Reveal delay={150}>
            <GlassCard
              style={{
                padding: "2rem",
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 700,
                  color: "white",
                  marginBottom: "1.5rem",
                  fontSize: "1.1rem",
                }}
              >
                {isEn ? "Our services" : "Nos services"}
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "0.75rem",
                }}
              >
                {SERVICES.map((service) => {
                  const IconComp = ICON_MAP[service.icon];
                  return (
                    <div
                      key={service.id}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.625rem",
                        padding: "0.75rem",
                        borderRadius: "var(--radius-md)",
                        background: "rgba(255,255,255,0.06)",
                        border: "1px solid rgba(255,255,255,0.08)",
                      }}
                    >
                      {IconComp && <IconComp size={16} color="var(--teal-400)" />}
                      <span
                        style={{
                          color: "rgba(255,255,255,0.82)",
                          fontSize: "0.8rem",
                          fontWeight: 500,
                          lineHeight: 1.3,
                        }}
                      >
                        {isEn ? service.titleEn : service.title}
                      </span>
                    </div>
                  );
                })}
              </div>
            </GlassCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
