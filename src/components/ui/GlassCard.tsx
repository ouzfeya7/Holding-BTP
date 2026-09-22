"use client";
import React, { useRef, useState, useCallback, CSSProperties } from "react";
import { motion } from "framer-motion";
import { scaleIn } from "@/lib/motion";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  dark?: boolean;
  style?: CSSProperties;
  onClick?: () => void;
}

export function GlassCard({ children, className = "", dark = false, style, onClick }: GlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [specular, setSpecular] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpecular({ x, y, opacity: 1 });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setSpecular((s) => ({ ...s, opacity: 0 }));
  }, []);

  return (
    <motion.div
      ref={cardRef}
      variants={scaleIn}
      className={`relative overflow-hidden ${className}`}
      style={{
        background: dark ? "var(--glass-dark-fill)" : "var(--glass-fill)",
        border: `1px solid ${dark ? "var(--glass-dark-border)" : "var(--glass-border)"}`,
        boxShadow: "var(--glass-highlight), var(--glass-shadow)",
        backdropFilter: "var(--glass-blur)",
        WebkitBackdropFilter: "var(--glass-blur)",
        borderRadius: "var(--radius-lg)",
        transition: "transform 300ms var(--ease-spring), box-shadow 300ms var(--ease-smooth), background 300ms",
        cursor: onClick ? "pointer" : undefined,
        ...style,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      whileHover={{
        y: -4,
        boxShadow: "var(--glass-highlight), var(--glass-shadow-lg)",
      }}
      transition={{ type: "spring" as const, stiffness: 400, damping: 30 }}
    >
      {/* Pointer-following specular highlight */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "inherit",
          background: `radial-gradient(circle 120px at ${specular.x}% ${specular.y}%, rgba(255,255,255,0.18), transparent 70%)`,
          opacity: specular.opacity,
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
