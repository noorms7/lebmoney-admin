import React from "react";

export function Card({ children, className = "" }: { children?: React.ReactNode; className?: string }) {
  return (
    <div className={`bg-surfaceCard border border-borderSoft rounded-card p-5 ${className}`}>
      {children}
    </div>
  );
}

type Tone = "neutral" | "success" | "warning" | "danger";

const TONE_CLASSES: Record<Tone, string> = {
  neutral: "bg-borderSoft text-textSecondary",
  success: "bg-successBg text-success",
  warning: "bg-[#FCEFDD] text-warning",
  danger: "bg-dangerBg text-danger",
};

export function Badge({ label, tone = "neutral" }: { label: string; tone?: Tone }) {
  return (
    <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-medium ${TONE_CLASSES[tone]}`}>
      {label}
    </span>
  );
}
