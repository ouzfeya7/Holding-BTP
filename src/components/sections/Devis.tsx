"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm, FieldErrors } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { GlassButton } from "@/components/ui/GlassButton";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";
import { CheckCircle, MessageCircle, ChevronRight, ChevronLeft, AlertTriangle } from "lucide-react";
import { BRAND, DEVIS_PROJECT_TYPES } from "@/content/site";

const schema = z.object({
  projectType: z.string().min(1, "Sélectionnez un type de projet"),
  surface: z.string().optional(),
  location: z.string().min(2, "Indiquez la localisation"),
  budget: z.string().optional(),
  timeline: z.string().optional(),
  name: z.string().min(2, "Votre nom est requis"),
  phone: z.string().min(8, "Numéro de téléphone requis (au moins 8 chiffres)"),
  email: z.string().trim().email("Email invalide").optional().or(z.literal("")),
  message: z.string().optional(),
  honeypot: z.string().max(0, "Spam detected").optional(),
});

type FormData = z.infer<typeof schema>;

interface DevisProps {
  locale: string;
}

const STEPS = ["Votre projet", "Budget & délai", "Vos coordonnées"];
const STEPS_EN = ["Your project", "Budget & timeline", "Your details"];

const BUDGETS_FR = [
  "< 10 000 000 FCFA (~15 000 €)",
  "10 – 30 000 000 FCFA (~15k – 45k €)",
  "30 – 60 000 000 FCFA (~45k – 90k €)",
  "60 – 100 000 000 FCFA (~90k – 150k €)",
  "> 100 000 000 FCFA (> 150 000 €)",
];

const BUDGETS_EN = [
  "< 10,000,000 XOF (~$16,500 / 15,000 €)",
  "10M – 30M XOF (~$16.5k – $50k)",
  "30M – 60M XOF (~$50k – $100k)",
  "60M – 100M XOF (~$100k – $165k)",
  "> 100M XOF (> $165,000)",
];

const TIMELINES_FR = [
  "Dès que possible",
  "Dans 3 mois",
  "Dans 6 mois",
  "Dans 1 an",
  "Pas encore défini",
];

const TIMELINES_EN = [
  "As soon as possible",
  "Within 3 months",
  "Within 6 months",
  "Within 1 year",
  "Not decided yet",
];

export function Devis({ locale }: DevisProps) {
  const isEn = locale === "en";
  const [step, setStep] = useState(0);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);
  const [errorBanner, setErrorBanner] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const steps = isEn ? STEPS_EN : STEPS;
  const timelines = isEn ? TIMELINES_EN : TIMELINES_FR;
  const budgets = isEn ? BUDGETS_EN : BUDGETS_FR;

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
    trigger,
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const selectedType = watch("projectType");
  const selectedBudget = watch("budget");
  const selectedTimeline = watch("timeline");

  const waLink = `${BRAND.whatsapp}?text=${encodeURIComponent(BRAND.whatsappMessage)}`;

  const handleTabClick = (targetIndex: number) => {
    setErrorBanner(null);
    setStep(targetIndex);
  };

  const nextStep = async () => {
    setErrorBanner(null);
    const fieldsToValidate: (keyof FormData)[][] = [
      ["projectType", "location"],
      [],
      ["name", "phone"],
    ];
    const fields = fieldsToValidate[step];
    if (fields && fields.length > 0) {
      const valid = await trigger(fields);
      if (!valid) {
        if (step === 0) {
          setErrorBanner(
            isEn
              ? "Please select a project type and specify the location."
              : "Veuillez sélectionner un type de projet et indiquer la localisation."
          );
        }
        return;
      }
    }
    setStep((s) => Math.min(s + 1, 2));
  };

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    setError(false);
    setErrorBanner(null);
    try {
      const res = await fetch("/api/devis", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Server error");
      setSuccess(true);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  const onFormError = (formErrors: FieldErrors<FormData>) => {
    if (formErrors.projectType || formErrors.location) {
      setStep(0);
      setErrorBanner(
        isEn
          ? "Please select a project type and specify the location before submitting."
          : "Veuillez sélectionner un type de projet et préciser la localisation avant d'envoyer."
      );
    } else if (formErrors.name || formErrors.phone || formErrors.email) {
      setStep(2);
      setErrorBanner(
        isEn
          ? "Please check your contact details (name and phone are required)."
          : "Veuillez vérifier vos coordonnées (nom et téléphone sont obligatoires)."
      );
    }
  };

  const inputStyle = {
    width: "100%",
    padding: "0.875rem 1.25rem",
    borderRadius: "var(--radius-md)",
    background: "rgba(255,255,255,0.08)",
    border: "1px solid rgba(255,255,255,0.2)",
    color: "white",
    fontFamily: "var(--font-body)",
    fontSize: "1rem",
    outline: "none",
    transition: "border-color 200ms, background 200ms",
    minHeight: 48,
  } as React.CSSProperties;

  const labelStyle = {
    display: "block",
    color: "rgba(255,255,255,0.85)",
    fontWeight: 600,
    fontSize: "0.875rem",
    marginBottom: "0.5rem",
  } as React.CSSProperties;

  const errorStyle = {
    color: "var(--orange-400)",
    fontSize: "0.8rem",
    marginTop: "0.25rem",
    fontWeight: 500,
  } as React.CSSProperties;

  return (
    <section
      id="devis"
      className="section-pad"
      style={{
        background: "linear-gradient(160deg, var(--teal-900) 0%, var(--teal-950) 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative orbs */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          width: "500px",
          height: "500px",
          top: "-150px",
          right: "-150px",
          background: "radial-gradient(circle, rgba(232,105,43,0.1) 0%, transparent 70%)",
          borderRadius: "50%",
          filter: "blur(60px)",
          pointerEvents: "none",
        }}
      />

      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <div
              style={{
                display: "inline-block",
                background: "rgba(232,105,43,0.15)",
                color: "var(--orange-300)",
                borderRadius: "999px",
                padding: "0.375rem 1rem",
                fontSize: "0.8rem",
                fontWeight: 600,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                marginBottom: "1rem",
                border: "1px solid rgba(232,105,43,0.25)",
              }}
            >
              {isEn ? "Free & No commitment" : "Gratuit & Sans engagement"}
            </div>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "var(--text-h2)",
                fontWeight: 800,
                color: "white",
                marginBottom: "0.75rem",
              }}
            >
              {isEn ? "Request your quote" : "Demandez votre devis"}
            </h2>
            <p style={{ color: "rgba(255,255,255,0.65)", fontSize: "var(--text-body)" }}>
              {isEn ? "Response within 48 hours." : "Réponse sous 48h."}
            </p>
          </div>
        </Reveal>

        <Reveal>
          <div style={{ maxWidth: "680px", marginInline: "auto" }}>
            <AnimatePresence mode="wait">
              {success ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  style={{ textAlign: "center" }}
                >
                  <GlassCard
                    style={{
                      padding: "3rem 2rem",
                      background: "rgba(255,255,255,0.06)",
                      border: "1px solid rgba(255,255,255,0.12)",
                      backdropFilter: "none",
                    }}
                  >
                    <div
                      style={{
                        width: 72,
                        height: 72,
                        borderRadius: "50%",
                        background: "rgba(46,168,138,0.2)",
                        border: "2px solid var(--teal-400)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        marginInline: "auto",
                        marginBottom: "1.5rem",
                      }}
                    >
                      <CheckCircle size={36} color="var(--teal-400)" />
                    </div>
                    <h3
                      style={{
                        fontFamily: "var(--font-display)",
                        fontWeight: 700,
                        color: "white",
                        fontSize: "1.5rem",
                        marginBottom: "0.75rem",
                      }}
                    >
                      {isEn ? "Request sent!" : "Demande envoyée\u00a0!"}
                    </h3>
                    <p style={{ color: "rgba(255,255,255,0.65)", marginBottom: "2rem", lineHeight: 1.6 }}>
                      {isEn
                        ? "Thank you! Our engineering team will review your request and get back to you within 48 business hours."
                        : "Merci ! Notre équipe étudie votre demande et vous contacte sous 48h ouvrées avec un premier chiffrage."}
                    </p>
                    <GlassButton variant="orange" size="lg" href={waLink}>
                      <MessageCircle size={18} />
                      WhatsApp
                    </GlassButton>
                  </GlassCard>
                </motion.div>
              ) : (
                <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  {/* Progress bar and clickable step buttons */}
                  <div style={{ marginBottom: "2rem" }}>
                    <div
                      role="tablist"
                      aria-label={isEn ? "Quote form steps" : "Étapes du formulaire de devis"}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        gap: "0.5rem",
                        marginBottom: "1rem",
                        flexWrap: "wrap",
                      }}
                    >
                      {steps.map((s, i) => (
                        <button
                          key={s}
                          type="button"
                          role="tab"
                          aria-selected={i === step}
                          onClick={() => handleTabClick(i)}
                          style={{
                            background: i === step ? "rgba(232,105,43,0.18)" : "transparent",
                            border: i === step ? "1px solid rgba(232,105,43,0.45)" : "1px solid transparent",
                            borderRadius: "var(--radius-full)",
                            padding: "0.4rem 0.85rem",
                            cursor: "pointer",
                            color: i === step ? "var(--orange-400)" : i < step ? "white" : "rgba(255,255,255,0.45)",
                            fontWeight: i === step ? 700 : 500,
                            fontSize: "0.85rem",
                            transition: "all 200ms ease",
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "0.5rem",
                          }}
                        >
                          <span
                            style={{
                              width: 22,
                              height: 22,
                              borderRadius: "50%",
                              background:
                                i === step
                                  ? "var(--orange-500)"
                                  : i < step
                                  ? "var(--teal-500)"
                                  : "rgba(255,255,255,0.12)",
                              color: "white",
                              display: "inline-flex",
                              alignItems: "center",
                              justifyContent: "center",
                              fontSize: "0.75rem",
                              fontWeight: 700,
                            }}
                          >
                            {i < step ? "✓" : i + 1}
                          </span>
                          <span>{s}</span>
                        </button>
                      ))}
                    </div>
                    <div className="progress-bar">
                      <div
                        className="progress-fill"
                        style={{
                          width: `${((step + 1) / steps.length) * 100}%`,
                          transition: "width 300ms ease-out",
                        }}
                      />
                    </div>
                  </div>

                  <GlassCard
                    style={{
                      padding: "2.5rem 2rem",
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      backdropFilter: "none",
                    }}
                  >
                    <form onSubmit={handleSubmit(onSubmit, onFormError)}>
                      {/* Honeypot (anti-spam) */}
                      <input {...register("honeypot")} type="text" style={{ display: "none" }} tabIndex={-1} aria-hidden="true" />

                      {/* Error banner */}
                      {errorBanner && (
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "0.75rem",
                            padding: "0.875rem 1.25rem",
                            borderRadius: "var(--radius-md)",
                            background: "rgba(232,105,43,0.2)",
                            border: "1px solid rgba(232,105,43,0.45)",
                            marginBottom: "1.5rem",
                          }}
                          role="alert"
                        >
                          <AlertTriangle size={20} color="var(--orange-400)" style={{ flexShrink: 0 }} />
                          <p style={{ color: "var(--orange-300)", fontSize: "0.875rem", margin: 0, fontWeight: 500 }}>
                            {errorBanner}
                          </p>
                        </div>
                      )}

                      <AnimatePresence mode="wait">
                        {/* STEP 0: VOTRE PROJET */}
                        {step === 0 && (
                          <motion.div
                            key="step0"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}
                          >
                            <div>
                              <label style={labelStyle}>
                                {isEn ? "Project type" : "Type de projet"} *
                              </label>
                              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.625rem" }}>
                                {DEVIS_PROJECT_TYPES.map((t) => (
                                  <button
                                    key={t.value}
                                    type="button"
                                    onClick={() => {
                                      setValue("projectType", t.value, { shouldValidate: true });
                                      setErrorBanner(null);
                                    }}
                                    style={{
                                      padding: "0.75rem 1rem",
                                      borderRadius: "var(--radius-md)",
                                      border: "1px solid",
                                      cursor: "pointer",
                                      fontFamily: "var(--font-body)",
                                      fontSize: "0.875rem",
                                      fontWeight: 500,
                                      textAlign: "left",
                                      transition: "all 200ms",
                                      minHeight: 44,
                                      background:
                                        selectedType === t.value
                                          ? "rgba(232,105,43,0.2)"
                                          : "rgba(255,255,255,0.05)",
                                      color: selectedType === t.value ? "white" : "rgba(255,255,255,0.7)",
                                      borderColor:
                                        selectedType === t.value
                                          ? "var(--orange-500)"
                                          : "rgba(255,255,255,0.12)",
                                    }}
                                  >
                                    {isEn ? t.labelEn : t.label}
                                  </button>
                                ))}
                              </div>
                              {errors.projectType && (
                                <p style={errorStyle}>
                                  {isEn ? "Please select a project type" : errors.projectType.message}
                                </p>
                              )}
                            </div>

                            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                              <div>
                                <label style={labelStyle}>{isEn ? "Area (m²)" : "Superficie (m²)"}</label>
                                <input
                                  {...register("surface")}
                                  type="text"
                                  placeholder="ex : 150"
                                  style={inputStyle}
                                />
                              </div>
                              <div>
                                <label style={labelStyle}>{isEn ? "Location" : "Localisation"} *</label>
                                <input
                                  {...register("location")}
                                  type="text"
                                  placeholder="ex : Mbao, Dakar"
                                  style={inputStyle}
                                  onChange={() => setErrorBanner(null)}
                                />
                                {errors.location && (
                                  <p style={errorStyle}>
                                    {isEn ? "Please enter a location" : errors.location.message}
                                  </p>
                                )}
                              </div>
                            </div>
                          </motion.div>
                        )}

                        {/* STEP 1: BUDGET & DÉLAI */}
                        {step === 1 && (
                          <motion.div
                            key="step1"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}
                          >
                            <div>
                              <label style={labelStyle}>{isEn ? "Indicative budget" : "Budget indicatif"}</label>
                              <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                                {budgets.map((b) => (
                                  <button
                                    key={b}
                                    type="button"
                                    onClick={() => {
                                      setValue("budget", b, { shouldValidate: true });
                                      setErrorBanner(null);
                                    }}
                                    style={{
                                      padding: "0.75rem 1rem",
                                      borderRadius: "var(--radius-md)",
                                      border: "1px solid",
                                      cursor: "pointer",
                                      fontFamily: "var(--font-body)",
                                      fontSize: "0.9rem",
                                      fontWeight: 500,
                                      textAlign: "left",
                                      transition: "all 200ms",
                                      minHeight: 44,
                                      background:
                                        selectedBudget === b
                                          ? "rgba(232,105,43,0.2)"
                                          : "rgba(255,255,255,0.05)",
                                      color: selectedBudget === b ? "white" : "rgba(255,255,255,0.7)",
                                      borderColor:
                                        selectedBudget === b ? "var(--orange-500)" : "rgba(255,255,255,0.12)",
                                    }}
                                  >
                                    {b}
                                  </button>
                                ))}
                              </div>
                            </div>

                            <div>
                              <label style={labelStyle}>{isEn ? "Desired timeline" : "Délai souhaité"}</label>
                              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.5rem" }}>
                                {timelines.map((t) => (
                                  <button
                                    key={t}
                                    type="button"
                                    onClick={() => {
                                      setValue("timeline", t, { shouldValidate: true });
                                      setErrorBanner(null);
                                    }}
                                    style={{
                                      padding: "0.75rem",
                                      borderRadius: "var(--radius-md)",
                                      border: "1px solid",
                                      cursor: "pointer",
                                      fontFamily: "var(--font-body)",
                                      fontSize: "0.85rem",
                                      fontWeight: 500,
                                      textAlign: "left",
                                      transition: "all 200ms",
                                      minHeight: 44,
                                      background:
                                        selectedTimeline === t
                                          ? "rgba(232,105,43,0.2)"
                                          : "rgba(255,255,255,0.05)",
                                      color: selectedTimeline === t ? "white" : "rgba(255,255,255,0.7)",
                                      borderColor:
                                        selectedTimeline === t
                                          ? "var(--orange-500)"
                                          : "rgba(255,255,255,0.12)",
                                    }}
                                  >
                                    {t}
                                  </button>
                                ))}
                              </div>
                            </div>
                          </motion.div>
                        )}

                        {/* STEP 2: VOS COORDONNÉES */}
                        {step === 2 && (
                          <motion.div
                            key="step2"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}
                          >
                            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                              <div>
                                <label style={labelStyle}>{isEn ? "Full name" : "Nom complet"} *</label>
                                <input
                                  {...register("name")}
                                  type="text"
                                  placeholder={isEn ? "Your name" : "Votre nom"}
                                  style={inputStyle}
                                  onChange={() => setErrorBanner(null)}
                                />
                                {errors.name && (
                                  <p style={errorStyle}>
                                    {isEn ? "Your name is required" : errors.name.message}
                                  </p>
                                )}
                              </div>
                              <div>
                                <label style={labelStyle}>{isEn ? "Phone" : "Téléphone"} *</label>
                                <input
                                  {...register("phone")}
                                  type="tel"
                                  placeholder="+221 XX XXX XX XX"
                                  style={inputStyle}
                                  onChange={() => setErrorBanner(null)}
                                />
                                {errors.phone && (
                                  <p style={errorStyle}>
                                    {isEn ? "Please enter a valid phone number" : errors.phone.message}
                                  </p>
                                )}
                              </div>
                            </div>
                            <div>
                              <label style={labelStyle}>Email</label>
                              <input
                                {...register("email")}
                                type="email"
                                placeholder="votre@email.com"
                                style={inputStyle}
                                onChange={() => setErrorBanner(null)}
                              />
                              {errors.email && (
                                <p style={errorStyle}>
                                  {isEn ? "Please enter a valid email address" : errors.email.message}
                                </p>
                              )}
                            </div>
                            <div>
                              <label style={labelStyle}>
                                {isEn ? "Message (optional)" : "Message (optionnel)"}
                              </label>
                              <textarea
                                {...register("message")}
                                placeholder={isEn ? "Describe your project..." : "Décrivez votre projet..."}
                                rows={4}
                                style={{ ...inputStyle, resize: "vertical", lineHeight: 1.6 }}
                              />
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* Server Error banner */}
                      {error && (
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "0.75rem",
                            padding: "1rem 1.25rem",
                            borderRadius: "var(--radius-md)",
                            background: "rgba(232,105,43,0.15)",
                            border: "1px solid rgba(232,105,43,0.3)",
                            marginTop: "1.25rem",
                          }}
                          role="alert"
                        >
                          <AlertTriangle size={20} color="var(--orange-400)" style={{ flexShrink: 0 }} />
                          <p style={{ color: "var(--orange-300)", fontSize: "0.875rem", lineHeight: 1.5, margin: 0 }}>
                            {isEn
                              ? "An error occurred. Please try again or contact us directly on WhatsApp."
                              : "Une erreur est survenue. Réessayez ou contactez-nous directement sur WhatsApp."}
                          </p>
                        </div>
                      )}

                      {/* Navigation buttons */}
                      <div
                        style={{
                          display: "flex",
                          gap: "0.75rem",
                          marginTop: "2rem",
                          justifyContent: "space-between",
                          alignItems: "center",
                        }}
                      >
                        {step > 0 ? (
                          <GlassButton
                            variant="ghost"
                            size="md"
                            onClick={() => {
                              setErrorBanner(null);
                              setStep((s) => s - 1);
                            }}
                            style={{ color: "rgba(255,255,255,0.7)", borderColor: "rgba(255,255,255,0.2)" }}
                          >
                            <ChevronLeft size={18} />
                            {isEn ? "Back" : "Retour"}
                          </GlassButton>
                        ) : (
                          <div />
                        )}

                        {step < 2 ? (
                          <GlassButton variant="orange" size="md" onClick={nextStep} id={`devis-next-${step}`}>
                            {isEn ? "Next" : "Suivant"}
                            <ChevronRight size={18} />
                          </GlassButton>
                        ) : (
                          <GlassButton
                            variant="orange"
                            size="md"
                            type="submit"
                            disabled={loading}
                            id="devis-submit"
                          >
                            {loading
                              ? isEn ? "Sending..." : "Envoi en cours..."
                              : isEn ? "Send my request" : "Envoyer ma demande"}
                          </GlassButton>
                        )}
                      </div>
                    </form>
                  </GlassCard>

                  {/* WhatsApp alternative */}
                  <div style={{ textAlign: "center", marginTop: "1.5rem" }}>
                    <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.875rem", marginBottom: "0.75rem" }}>
                      {isEn ? "Or contact us directly" : "Ou contactez-nous directement"}
                    </p>
                    <GlassButton variant="glass" size="md" href={waLink}>
                      <MessageCircle size={18} />
                      WhatsApp — {BRAND.phone}
                    </GlassButton>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
