"use client";
import React, { useRef, useCallback, CSSProperties } from "react";
import { motion } from "framer-motion";
import { scaleIn } from "@/lib/motion";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  dark?: boolean;
  style?: CSSProperties;
  onClick?: () => void;
  onKeyDown?: React.KeyboardEventHandler<HTMLDivElement>;
  role?: string;
  tabIndex?: number;
  "aria-label"?: string;
  "aria-haspopup"?: boolean | "dialog" | "menu" | "listbox" | "tree" | "grid";
}

export function GlassCard({
  children,
  className = "",
  dark = false,
  style,
  onClick,
  onKeyDown,
  role,
  tabIndex,
  "aria-label": ariaLabel,
  "aria-haspopup": ariaHasPopup,
}: GlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  // Use CSS custom properties instead of state to avoid re-renders
  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    cardRef.current.style.setProperty("--spec-x", `${x}%`);
    cardRef.current.style.setProperty("--spec-y", `${y}%`);
    cardRef.current.style.setProperty("--spec-opacity", "1");
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (!cardRef.current) return;
    cardRef.current.style.setProperty("--spec-opacity", "0");
  }, []);

  return (
    <motion.div
      ref={cardRef}
      variants={scaleIn}
      role={role}
      tabIndex={tabIndex}
      aria-label={ariaLabel}
      aria-haspopup={ariaHasPopup}
      className={`relative overflow-hidden ${className}`}
      style={{
        "--spec-x": "50%",
        "--spec-y": "50%",
        "--spec-opacity": "0",
        background: dark ? "var(--glass-dark-fill)" : "var(--glass-fill)",
        border: `1px solid ${dark ? "var(--glass-dark-border)" : "var(--glass-border)"}`,
        boxShadow: "var(--glass-highlight), var(--glass-shadow)",
        backdropFilter: "var(--glass-blur)",
        WebkitBackdropFilter: "var(--glass-blur)",
        borderRadius: "var(--radius-lg)",
        transition: "transform 300ms var(--ease-spring), box-shadow 300ms var(--ease-smooth), background 300ms",
        cursor: onClick ? "pointer" : undefined,
        ...style,
      } as CSSProperties}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      onKeyDown={onKeyDown}
      whileHover={{
        y: -4,
        boxShadow: "var(--glass-highlight), var(--glass-shadow-lg)",
      }}
      transition={{ type: "spring" as const, stiffness: 400, damping: 30 }}
    >
      {/* Pointer-following specular highlight — uses CSS vars, no re-renders */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "inherit",
          background: "radial-gradient(circle 120px at var(--spec-x) var(--spec-y), rgba(255,255,255,0.18), transparent 70%)",
          opacity: "var(--spec-opacity)" as unknown as number,
          transition: "opacity 200ms",
          pointerEvents: "none",
          zIndex: 1,
        }}
      />
      {/* Shimmer sweep on hover */}
      <div
        aria-hidden="true"
        className="glass-shimmer-inner"
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "inherit",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />
      <div style={{ position: "relative", zIndex: 2 }}>{children}</div>
    </motion.div>
  );
}
