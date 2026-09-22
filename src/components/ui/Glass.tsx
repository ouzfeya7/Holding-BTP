"use client";
import React, { useRef, useEffect, CSSProperties } from "react";
import { motion } from "framer-motion";

interface GlassProps {
  children: React.ReactNode;
  className?: string;
  variant?: "card" | "panel" | "pill" | "navbar";
  dark?: boolean;
  hover?: boolean;
  style?: CSSProperties;
  as?: React.ElementType;
}

export function Glass({
  children,
  className = "",
  variant = "card",
  dark = false,
  hover = false,
  style,
  as: Tag = "div",
}: GlassProps) {
  const radiusMap = {
    card: "var(--radius-lg)",
    panel: "var(--radius-xl)",
    pill: "var(--radius-full)",
    navbar: "var(--radius-full)",
  };

  const baseStyle: CSSProperties = {
    background: dark ? "var(--glass-dark-fill)" : "var(--glass-fill)",
    border: `1px solid ${dark ? "var(--glass-dark-border)" : "var(--glass-border)"}`,
    boxShadow: "var(--glass-highlight), var(--glass-shadow)",
    backdropFilter: "var(--glass-blur)",
    WebkitBackdropFilter: "var(--glass-blur)",
    borderRadius: radiusMap[variant],
    ...style,
  };

  return (
    <Tag
      className={`glass-shimmer ${hover ? "glass" : ""} ${className}`}
      style={baseStyle}
    >
      {children}
    </Tag>
  );
}
