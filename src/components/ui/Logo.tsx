"use client";
import React from "react";

interface LogoProps {
  variant?: "full" | "icon";
  className?: string;
  darkText?: boolean;
  style?: React.CSSProperties;
}

export function Logo({ variant = "full", className = "", darkText = false, style }: LogoProps) {
  const textColor = darkText ? "#0e5a4b" : "#ffffff";

  if (variant === "icon") {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 80 80"
        fill="none"
        className={className}
        style={style}
        aria-label="Génie Holding BTP logo"
        role="img"
      >
        {/* Outer ring */}
        <circle cx="40" cy="40" r="38" stroke="#0e5a4b" strokeWidth="2.5" fill="white" />
        {/* Building right (tall, with orange top) */}
        <rect x="44" y="24" width="14" height="32" rx="1.5" fill="#0e5a4b" />
        <rect x="44" y="24" width="14" height="7" rx="1.5" fill="#e8692b" />
        {/* Windows right building */}
        <rect x="47" y="34" width="3" height="3" rx="0.5" fill="white" opacity="0.7" />
        <rect x="52" y="34" width="3" height="3" rx="0.5" fill="white" opacity="0.7" />
        <rect x="47" y="40" width="3" height="3" rx="0.5" fill="white" opacity="0.7" />
        <rect x="52" y="40" width="3" height="3" rx="0.5" fill="white" opacity="0.7" />
        <rect x="47" y="46" width="3" height="3" rx="0.5" fill="white" opacity="0.7" />
        <rect x="52" y="46" width="3" height="3" rx="0.5" fill="white" opacity="0.7" />
        {/* Building left (shorter) */}
        <rect x="22" y="32" width="18" height="24" rx="1.5" fill="#0e5a4b" />
        {/* Windows left building */}
        <rect x="25" y="36" width="3" height="3" rx="0.5" fill="white" opacity="0.7" />
        <rect x="30" y="36" width="3" height="3" rx="0.5" fill="white" opacity="0.7" />
        <rect x="25" y="42" width="3" height="3" rx="0.5" fill="white" opacity="0.7" />
        <rect x="30" y="42" width="3" height="3" rx="0.5" fill="white" opacity="0.7" />
        <rect x="25" y="48" width="3" height="3" rx="0.5" fill="white" opacity="0.7" />
        <rect x="30" y="48" width="3" height="3" rx="0.5" fill="white" opacity="0.7" />
        {/* Ground line */}
        <rect x="18" y="56" width="44" height="2" rx="1" fill="#0e5a4b" opacity="0.4" />
      </svg>
    );
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 280 64"
      fill="none"
      className={className}
      style={style}
      aria-label="Génie Holding BTP SUARL logo"
      role="img"
    >
      {/* Icon mark */}
      <circle cx="32" cy="32" r="30" stroke="#0e5a4b" strokeWidth="2" fill="white" />
      {/* Building right */}
      <rect x="37" y="15" width="11" height="26" rx="1.5" fill="#0e5a4b" />
      <rect x="37" y="15" width="11" height="6" rx="1.5" fill="#e8692b" />
      <rect x="39.5" y="24" width="2.5" height="2.5" rx="0.4" fill="white" opacity="0.75" />
      <rect x="43.5" y="24" width="2.5" height="2.5" rx="0.4" fill="white" opacity="0.75" />
      <rect x="39.5" y="29" width="2.5" height="2.5" rx="0.4" fill="white" opacity="0.75" />
      <rect x="43.5" y="29" width="2.5" height="2.5" rx="0.4" fill="white" opacity="0.75" />
      <rect x="39.5" y="34" width="2.5" height="2.5" rx="0.4" fill="white" opacity="0.75" />
      <rect x="43.5" y="34" width="2.5" height="2.5" rx="0.4" fill="white" opacity="0.75" />
      {/* Building left */}
      <rect x="14" y="22" width="20" height="19" rx="1.5" fill="#0e5a4b" />
      <rect x="17" y="26" width="2.5" height="2.5" rx="0.4" fill="white" opacity="0.75" />
      <rect x="21" y="26" width="2.5" height="2.5" rx="0.4" fill="white" opacity="0.75" />
      <rect x="25" y="26" width="2.5" height="2.5" rx="0.4" fill="white" opacity="0.75" />
      <rect x="17" y="31" width="2.5" height="2.5" rx="0.4" fill="white" opacity="0.75" />
      <rect x="21" y="31" width="2.5" height="2.5" rx="0.4" fill="white" opacity="0.75" />
      <rect x="25" y="31" width="2.5" height="2.5" rx="0.4" fill="white" opacity="0.75" />
      {/* Ground */}
      <rect x="10" y="41" width="44" height="1.5" rx="0.75" fill="#0e5a4b" opacity="0.3" />

      {/* Wordmark */}
      <text
        x="74"
        y="22"
        fontFamily="Sora, system-ui, sans-serif"
        fontSize="12"
        fontWeight="500"
        fill={textColor}
        opacity="0.9"
      >
        GÉNIE
      </text>
      <text
        x="74"
        y="38"
        fontFamily="Sora, system-ui, sans-serif"
        fontSize="17"
        fontWeight="800"
        fill={textColor}
      >
        HOLDING BTP
      </text>
      <text
        x="74"
        y="50"
        fontFamily="Sora, system-ui, sans-serif"
        fontSize="8"
        fontWeight="400"
        fill={textColor}
        opacity="0.7"
        letterSpacing="2"
      >
        VOTRE PROJET SUR MESURE
      </text>
    </svg>
  );
}
