"use client";
import React from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlassButton } from "@/components/ui/GlassButton";
import { Reveal } from "@/components/ui/Reveal";
import {
  MapPin,
  ShieldCheck,
  Eye,
  CheckCircle2,
  Clock,
  Smartphone,
  BadgeCheck,
  Award,
} from "lucide-react";
import { BRAND, MISSION_POINTS } from "@/content/site";

const ICON_MAP: Record<string, React.ComponentType<{ size?: number; color?: string }>> = {
  "map-pin": MapPin,
  "shield-check": ShieldCheck,
  "eye": Eye,
};

const ENGAGEMENTS = [
  {
    icon: ShieldCheck,
    title: "Garantie Décennale",
    titleEn: "10-Year Structural Warranty",
    desc: "Assurance professionnelle couvrant le gros œuvre et l'ossature.",
    descEn: "Full insurance covering major structural and civil works.",
  },
  {
    icon: Smartphone,
    title: "Suivi Diaspora en Direct",
    titleEn: "Live Diaspora Monitoring",
    desc: "Vidéos, photos régulières et rapports d'avancement hebdomadaires.",
    descEn: "Frequent videos, photos and milestone reports via WhatsApp.",
  },
  {
    icon: Clock,
    title: "Chiffrage & Devis sous 48h",
    titleEn: "Detailed Quote within 48h",
    desc: "Bordereau des prix unitaires clair, sans surcoûts cachés.",
    descEn: "Clear unit pricing breakdown with zero hidden fees.",
  },
  {
    icon: Award,
    title: "Bureau d'Études Qualifié",
    titleEn: "Certified Engineering Bureau",
    desc: "Études de sol, notes de calculs et respect des normes BAEL.",
    descEn: "Soil analysis, structural calculations and strict building codes.",
  },
  {
    icon: BadgeCheck,
    title: "Contrôle Qualité Matériaux",
    titleEn: "Certified Material Quality",
    desc: "Bétons dosés contrôlés, ferraillage certifié et finitions soignées.",
    descEn: "Controlled concrete batches, certified rebar and premium finishes.",
  },
  {
    icon: CheckCircle2,
    title: "Paiement par Jalons",
    titleEn: "Milestone-Based Payments",
    desc: "Règlement échelonné après validation conjointe de chaque phase.",
    descEn: "Staged payments released only after approved progress.",
  },
];

interface MissionProps {
  locale: string;
}

export function Mission({ locale }: MissionProps) {
  const isEn = locale === "en";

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

              <GlassButton variant="orange" size="lg" href={`/${locale}#devis`} id="mission-devis-cta">
                {isEn ? "Start your project" : "Démarrer votre projet"}
              </GlassButton>
            </div>
          </Reveal>

          {/* Right — Key guarantees & commitments (Replaced duplicate services list) */}
          <Reveal delay={150}>
            <GlassCard
              style={{
                padding: "2.25rem",
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.12)",
                boxShadow: "0 20px 50px rgba(0,0,0,0.3)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.75rem" }}>
                <div>
                  <div
                    style={{
                      fontFamily: "var(--font-display)",
                      fontWeight: 700,
                      color: "white",
                      fontSize: "1.25rem",
                      marginBottom: "0.25rem",
                    }}
                  >
                    {isEn ? "Our Key Commitments" : "Nos Engagements Clés"}
                  </div>
                  <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.85rem" }}>
                    {isEn ? "The guarantees that safeguard your investment" : "Les garanties qui protègent votre investissement"}
                  </p>
                </div>
                <div
                  style={{
                    background: "rgba(232,105,43,0.15)",
                    color: "var(--orange-400)",
                    border: "1px solid rgba(232,105,43,0.3)",
                    padding: "0.25rem 0.75rem",
                    borderRadius: "999px",
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    whiteSpace: "nowrap",
                  }}
                >
                  100% Sérénité
                </div>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr",
                  gap: "1rem",
                }}
              >
                {ENGAGEMENTS.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={idx}
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "1rem",
                        padding: "1rem",
                        borderRadius: "var(--radius-lg)",
                        background: "rgba(255,255,255,0.04)",
                        border: "1px solid rgba(255,255,255,0.06)",
                        transition: "background 200ms ease, border-color 200ms ease",
                      }}
                    >
                      <div
                        style={{
                          width: 38,
                          height: 38,
                          borderRadius: "10px",
                          background: "linear-gradient(135deg, rgba(82,201,169,0.2) 0%, rgba(14,90,75,0.4) 100%)",
                          border: "1px solid rgba(82,201,169,0.3)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                          marginTop: "2px",
                        }}
                      >
                        <Icon size={18} color="var(--teal-300)" />
                      </div>
                      <div>
                        <div
                          style={{
                            color: "white",
                            fontSize: "0.95rem",
                            fontWeight: 600,
                            marginBottom: "0.2rem",
                          }}
                        >
                          {isEn ? item.titleEn : item.title}
                        </div>
                        <p
                          style={{
                            color: "rgba(255,255,255,0.65)",
                            fontSize: "0.825rem",
                            lineHeight: 1.45,
                            margin: 0,
                          }}
                        >
                          {isEn ? item.descEn : item.desc}
                        </p>
                      </div>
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
