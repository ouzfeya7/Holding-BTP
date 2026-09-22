"use client";
import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { GlassButton } from "@/components/ui/GlassButton";
import { GlassCard } from "@/components/ui/GlassCard";
import { MessageCircle, FileText, ChevronDown } from "lucide-react";
import { BRAND, PHASES } from "@/content/site";
import { fadeUp, staggerContainer } from "@/lib/motion";

interface HeroProps {
  locale: string;
}

export function Hero({ locale }: HeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const isEn = locale === "en";

  const waLink = `${BRAND.whatsapp}?text=${encodeURIComponent(BRAND.whatsappMessage)}`;

  return (
    <section
      ref={heroRef}
      id="hero"
      style={{
        position: "relative",
        minHeight: "100dvh",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
      }}
      aria-label={isEn ? "Hero — Génie Holding BTP" : "Accueil — Génie Holding BTP"}
    >
      {/* ── Parallax video background ─────────────────────────── */}
      <motion.div
        style={{ y: bgY, position: "absolute", inset: 0, scale: 1.08 }}
        aria-hidden="true"
      >
        {/* 4K video — autoplay, muted, loop, playsInline required for mobile */}
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/images/hero.jpg"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center",
          }}
          /* aria-hidden on parent div covers this */
        >
          {/* WebM first (better compression), MP4 as universal fallback */}
          <source src="/videos/hero.webm" type="video/webm" />
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>

        {/* Static image fallback — shown when video can't play
            (reduced motion preference) */}
        <style>{`
          @media (prefers-reduced-motion: reduce) {
            .hero-video { display: none !important; }
          }
        `}</style>
      </motion.div>

      {/* ── Gradient scrim for legibility ────────────────────── */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background: [
            // Left-side darkness for text legibility
            "linear-gradient(105deg, rgba(6,20,16,0.78) 0%, rgba(6,20,16,0.45) 50%, transparent 75%)",
            // Bottom darkening for phase cards
            "linear-gradient(0deg, rgba(6,20,16,0.72) 0%, transparent 55%)",
            // Top-left header scrim
            "linear-gradient(180deg, rgba(6,20,16,0.4) 0%, transparent 35%)",
          ].join(", "),
        }}
      />

      {/* ── Caustic light layers ─────────────────────────────── */}
      <div aria-hidden="true" style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
        <div
          className="caustic-layer"
          style={{
            position: "absolute",
            width: "80%",
            height: "80%",
            top: "-10%",
            left: "-10%",
            background:
              "radial-gradient(ellipse 60% 40% at 40% 60%, rgba(46,168,138,0.18) 0%, transparent 70%)",
          }}
        />
        <div
          className="caustic-layer-2"
          style={{
            position: "absolute",
            width: "60%",
            height: "60%",
            bottom: "0",
            right: "-5%",
            background:
              "radial-gradient(ellipse 50% 60% at 60% 40%, rgba(232,105,43,0.14) 0%, transparent 70%)",
          }}
        />
      </div>

      {/* ── Orange floating orb ───────────────────────────────── */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          width: "500px",
          height: "500px",
          top: "10%",
          right: "-120px",
          background:
            "radial-gradient(circle, rgba(232,105,43,0.22) 0%, transparent 70%)",
          borderRadius: "50%",
          filter: "blur(60px)",
        }}
      />

      {/* ── Content ───────────────────────────────────────────── */}
      <motion.div
        style={{ opacity, position: "relative", zIndex: 10, width: "100%" }}
        className="container"
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "3rem",
            paddingTop: "8rem",
            paddingBottom: "6rem",
          }}
        >
          {/* Left — headline + CTAs */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            style={{ maxWidth: "760px" }}
          >
            {/* Badge */}
            <motion.div variants={fadeUp}>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  background: "rgba(255,255,255,0.1)",
                  backdropFilter: "blur(12px)",
                  border: "1px solid rgba(255,255,255,0.25)",
                  borderRadius: "999px",
                  padding: "0.375rem 1rem",
                  marginBottom: "1.5rem",
                }}
              >
                <span
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    background: "var(--orange-500)",
                    display: "inline-block",
                  }}
                />
                <span
                  style={{
                    color: "rgba(255,255,255,0.9)",
                    fontSize: "0.8rem",
                    fontWeight: 600,
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                  }}
                >
                  ZAC Mbao, Dakar, Sénégal
                </span>
              </div>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={fadeUp}
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "var(--text-hero)",
                fontWeight: 800,
                lineHeight: 1.05,
                color: "white",
                marginBottom: "1.25rem",
              }}
            >
              {isEn ? (
                <>
                  Your project,{" "}
                  <span
                    style={{
                      background:
                        "linear-gradient(135deg, var(--orange-400) 0%, var(--orange-500) 100%)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    tailored.
                  </span>
                </>
              ) : (
                <>
                  Votre projet{" "}
                  <span
                    style={{
                      background:
                        "linear-gradient(135deg, var(--orange-400) 0%, var(--orange-500) 100%)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    sur mesure
                  </span>
                </>
              )}
            </motion.h1>

            {/* Sub */}
            <motion.p
              variants={fadeUp}
              style={{
                color: "rgba(255,255,255,0.82)",
                fontSize: "var(--text-h4)",
                fontWeight: 400,
                lineHeight: "var(--leading-normal)",
                maxWidth: "560px",
                marginBottom: "2.5rem",
              }}
            >
              {isEn
                ? "Construction · Renovation · Civil Engineering"
                : "Construction · Rénovation · Génie Civil"}
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={fadeUp}
              style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}
            >
              <GlassButton
                variant="orange"
                size="lg"
                href="#devis"
                id="hero-devis-cta"
                aria-label={isEn ? "Request a free quote" : "Demander un devis gratuit"}
              >
                <FileText size={18} />
                {isEn ? "Free quote" : "Devis gratuit"}
              </GlassButton>

              <GlassButton
                variant="glass"
                size="lg"
                href={waLink}
                aria-label={`WhatsApp ${BRAND.phone}`}
              >
                <MessageCircle size={18} />
                WhatsApp
              </GlassButton>
            </motion.div>
          </motion.div>

          {/* Phase cards grid */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))",
              gap: "1rem",
            }}
          >
            {PHASES.map((phase, i) => (
              <motion.div
                key={phase.id}
                variants={fadeUp}
                style={{ transitionDelay: `${i * 0.1}s` }}
              >
                <GlassCard
                  style={{
                    padding: "1.5rem",
                    height: "100%",
                  }}
                >
                  <div
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "2rem",
                      fontWeight: 800,
                      color: "rgba(255,255,255,0.18)",
                      marginBottom: "0.5rem",
                      lineHeight: 1,
                    }}
                  >
                    {phase.number}
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--font-display)",
                      fontWeight: 700,
                      fontSize: "1rem",
                      color: "white",
                      marginBottom: "0.5rem",
                    }}
                  >
                    {isEn ? phase.titleEn : phase.title}
                  </div>
                  <p
                    style={{
                      color: "rgba(255,255,255,0.72)",
                      fontSize: "0.875rem",
                      lineHeight: 1.5,
                    }}
                  >
                    {isEn ? phase.descriptionEn : phase.description}
                  </p>
                  {/* Orange accent line */}
                  <div
                    style={{
                      marginTop: "1rem",
                      height: 3,
                      width: "2.5rem",
                      background: "var(--orange-500)",
                      borderRadius: "999px",
                    }}
                  />
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "0.5rem",
            paddingBottom: "2rem",
          }}
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          >
            <ChevronDown size={24} color="rgba(255,255,255,0.5)" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
