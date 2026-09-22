import React, { CSSProperties } from "react";

interface SectionProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
  dark?: boolean;
  style?: CSSProperties;
}

export function Section({ children, id, className = "", dark = false, style }: SectionProps) {
  return (
    <section
      id={id}
      className={`section-pad ${dark ? "bg-teal-deep" : "bg-sunlit"} ${className}`}
      style={style}
    >
      <div className="container">{children}</div>
    </section>
  );
}
