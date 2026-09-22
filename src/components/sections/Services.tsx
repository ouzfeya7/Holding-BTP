"use client";
import React from "react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import {
  Building2, PaintbrushIcon, Layers, Hammer, Box, Grid3X3,
  FileText, Milestone, ClipboardCheck
} from "lucide-react";
import { SERVICES } from "@/content/site";
import { staggerContainerFast } from "@/lib/motion";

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
};

interface ServicesProps {
  locale: string;
}

export function Services({ locale }: ServicesProps) {
  const isEn = locale === "en";

  return (
    <section id="services" className="section-pad" style={{ background: "var(--sand)" }}>
      <div className="container">
        {/* Section header */}
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: "4rem", maxWidth: "640px", marginInline: "auto" }}>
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
              Notre Mission Unique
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
              {isEn ? "Our unique mission" : "Notre mission unique"}
            </h2>
            <p style={{ color: "var(--teal-700)", fontSize: "var(--text-body)", lineHeight: "var(--leading-normal)" }}>
              {isEn
                ? "From design to handover — complete expertise for your project."
                : "De la conception à la remise des clés — une expertise complète pour votre projet."}
            </p>
          </div>
        </Reveal>

        {/* Bento grid */}
        <Reveal stagger>
          <motion.div
            variants={staggerContainerFast}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 280px), 1fr))",
              gap: "1.25rem",
            }}
          >
            {SERVICES.map((service, i) => {
              const IconComponent = ICON_MAP[service.icon];
              const isFeatured = service.featured;
              return (
                <RevealItem key={service.id}>
                  <GlassCard
                    style={{
                      padding: "2rem 1.75rem",
                      height: "100%",
                      background: isFeatured
                        ? "linear-gradient(135deg, var(--teal-800) 0%, var(--teal-600) 100%)"
                        : "rgba(255,255,255,0.65)",
                      border: isFeatured
                        ? "1px solid rgba(82,201,169,0.4)"
                        : "1px solid rgba(14,90,75,0.1)",
                      backdropFilter: "none",
                      WebkitBackdropFilter: "none",
                    }}
                  >
                    {/* Icon */}
                    <div
                      style={{
                        width: 52,
                        height: 52,
                        borderRadius: "var(--radius-md)",
                        background: isFeatured
                          ? "rgba(255,255,255,0.15)"
                          : "var(--teal-100)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        marginBottom: "1.25rem",
                        border: isFeatured
                          ? "1px solid rgba(255,255,255,0.2)"
                          : "1px solid rgba(14,90,75,0.12)",
                      }}
                    >
                      {IconComponent && (
                        <IconComponent
                          size={24}
                          color={isFeatured ? "white" : "var(--teal-700)"}
                        />
                      )}
                    </div>

                    {/* Title */}
                    <h3
                      style={{
                        fontFamily: "var(--font-display)",
                        fontWeight: 700,
                        fontSize: "var(--text-h4)",
                        color: isFeatured ? "white" : "var(--teal-900)",
                        marginBottom: "0.625rem",
                        lineHeight: "var(--leading-snug)",
                      }}
                    >
                      {isEn ? service.titleEn : service.title}
                    </h3>

                    {/* Description */}
                    <p
                      style={{
                        color: isFeatured ? "rgba(255,255,255,0.78)" : "var(--teal-700)",
                        fontSize: "var(--text-small)",
                        lineHeight: "var(--leading-normal)",
                      }}
                    >
                      {isEn ? service.descriptionEn : service.description}
                    </p>

                    {/* Orange accent */}
                    <div
                      style={{
                        marginTop: "1.25rem",
                        height: 3,
                        width: "2rem",
                        background: isFeatured ? "var(--orange-400)" : "var(--orange-500)",
                        borderRadius: "999px",
                      }}
                    />
                  </GlassCard>
                </RevealItem>
              );
            })}
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}
