"use client";
import React from "react";
import { Phone, MessageCircle, FileText } from "lucide-react";
import { BRAND } from "@/content/site";

interface MobileActionBarProps {
  locale: string;
}

export function MobileActionBar({ locale }: MobileActionBarProps) {
  const isEn = locale === "en";
  const waLink = `${BRAND.whatsapp}?text=${encodeURIComponent(BRAND.whatsappMessage)}`;

  return (
    <div
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 90,
        background: "rgba(10,61,50,0.92)",
        backdropFilter: "blur(20px) saturate(180%)",
        WebkitBackdropFilter: "blur(20px) saturate(180%)",
        borderTop: "1px solid rgba(82,201,169,0.2)",
        display: "flex",
        padding: "0.625rem 1rem",
        gap: "0.5rem",
        paddingBottom: "calc(0.625rem + env(safe-area-inset-bottom))",
      }}
      role="navigation"
      aria-label="Actions rapides"
    >
      <a
        href={`tel:${BRAND.phoneRaw}`}
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "0.25rem",
          padding: "0.5rem",
          borderRadius: "var(--radius-md)",
          background: "rgba(255,255,255,0.08)",
          border: "1px solid rgba(255,255,255,0.12)",
          color: "white",
          textDecoration: "none",
          fontSize: "0.7rem",
          fontWeight: 600,
          minHeight: 52,
          transition: "background 200ms",
        }}
        aria-label={`Appeler ${BRAND.phone}`}
      >
        <Phone size={20} />
        {isEn ? "Call" : "Appeler"}
      </a>

      <a
        href={waLink}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "0.25rem",
          padding: "0.5rem",
          borderRadius: "var(--radius-md)",
          background: "rgba(34,197,94,0.2)",
          border: "1px solid rgba(34,197,94,0.3)",
          color: "white",
          textDecoration: "none",
          fontSize: "0.7rem",
          fontWeight: 600,
          minHeight: 52,
          transition: "background 200ms",
        }}
        aria-label="Contacter sur WhatsApp"
      >
        <MessageCircle size={20} />
        WhatsApp
      </a>

      <a
        href="#devis"
        style={{
          flex: 1.5,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "0.25rem",
          padding: "0.5rem",
          borderRadius: "var(--radius-md)",
          background: "var(--orange-500)",
          border: "1px solid rgba(255,255,255,0.2)",
          color: "white",
          textDecoration: "none",
          fontSize: "0.7rem",
          fontWeight: 700,
          minHeight: 52,
          boxShadow: "0 4px 16px rgba(232,105,43,0.4)",
          transition: "background 200ms",
        }}
        aria-label={isEn ? "Request a quote" : "Demander un devis"}
      >
        <FileText size={20} />
        {isEn ? "Quote" : "Devis"}
      </a>

      {/* Only show on mobile */}
      <style>{`
        @media (min-width: 768px) {
          [role="navigation"][aria-label="Actions rapides"] {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
}
