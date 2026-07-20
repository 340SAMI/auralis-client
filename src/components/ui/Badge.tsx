import React from "react";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "accent" | "outline" | "success" | "warning";
  className?: string;
}

export function Badge({ children, variant = "primary", className = "" }: BadgeProps) {
  const baseStyles = "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold tracking-wide border transition-colors";
  
  const variants = {
    primary: "bg-primary/10 border-primary/20 text-violet-300",
    secondary: "bg-secondary border-border text-zinc-300",
    accent: "bg-accent/10 border-accent/20 text-pink-300",
    outline: "bg-transparent border-border text-zinc-400",
    success: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400",
    warning: "bg-amber-500/10 border-amber-500/20 text-amber-400",
  };

  return <span className={`${baseStyles} ${variants[variant]} ${className}`}>{children}</span>;
}
