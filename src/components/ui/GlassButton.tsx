"use client";
import React, { CSSProperties } from "react";
import { motion } from "framer-motion";

interface GlassButtonProps {
  children: React.ReactNode;
  variant?: "orange" | "glass" | "teal" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
  href?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  style?: CSSProperties;
  id?: string;
  "aria-label"?: string;
}

const VARIANT_STYLES: Record<string, CSSProperties> = {
  orange: {
    background: "linear-gradient(135deg, var(--orange-500) 0%, var(--orange-400) 100%)",
    color: "white",
    border: "1px solid rgba(255,255,255,0.25)",
    boxShadow: "0 4px 24px rgba(232,105,43,0.35), inset 0 1px 0 rgba(255,255,255,0.3)",
  },
  glass: {
    background: "var(--glass-fill-strong)",
    color: "white",
    border: "1px solid var(--glass-border)",
    boxShadow: "var(--glass-highlight), 0 4px 16px rgba(6,60,50,0.2)",
    backdropFilter: "var(--glass-blur)",
    WebkitBackdropFilter: "var(--glass-blur)",
  },
  teal: {
    background: "linear-gradient(135deg, var(--teal-800) 0%, var(--teal-600) 100%)",
    color: "white",
    border: "1px solid rgba(82,201,169,0.3)",
    boxShadow: "0 4px 24px rgba(14,90,75,0.4), inset 0 1px 0 rgba(255,255,255,0.15)",
  },
  ghost: {
    background: "transparent",
    color: "var(--teal-800)",
    border: "1.5px solid var(--teal-800)",
    boxShadow: "none",
  },
};

const SIZE_STYLES: Record<string, CSSProperties> = {
  sm: { padding: "0.5rem 1.25rem", fontSize: "0.875rem" },
  md: { padding: "0.75rem 1.75rem", fontSize: "0.9375rem" },
  lg: { padding: "1rem 2.25rem", fontSize: "1rem" },
};

export function GlassButton({
  children,
  variant = "orange",
  size = "md",
  className = "",
  onClick,
  href,
  type = "button",
  disabled = false,
  style,
  id,
  "aria-label": ariaLabel,
}: GlassButtonProps) {
  const baseStyle: CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "0.5rem",
    borderRadius: "var(--radius-full)",
    fontFamily: "var(--font-body)",
    fontWeight: 600,
    letterSpacing: "0.01em",
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.6 : 1,
    position: "relative",
    overflow: "hidden",
    transition: "transform 200ms var(--ease-spring), box-shadow 200ms var(--ease-smooth), filter 200ms",
    textDecoration: "none",
    whiteSpace: "nowrap",
    minHeight: "44px", // Touch target size
    ...VARIANT_STYLES[variant],
    ...SIZE_STYLES[size],
    ...style,
  };

  const motionProps = {
    whileHover: disabled ? {} : { scale: 1.04, y: -2 },
    whileTap: disabled ? {} : { scale: 0.97 },
    transition: { type: "spring" as const, stiffness: 400, damping: 25 },
    style: baseStyle,
    className,
    id,
    "aria-label": ariaLabel,
  };

  if (href) {
    return (
      <motion.a
        href={href}
        {...motionProps}
        onClick={onClick}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      {...motionProps}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </motion.button>
  );
}
