"use client";
import React from "react";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "ghost";
};

export default function Button({ variant = "primary", className = "", ...props }: Props) {
  const base = "inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium";
  const styles = variant === "primary"
    ? "bg-gradient-to-r from-neon to-accent text-black"
    : "bg-transparent border border-white/6 text-white";
  return <button className={`${base} ${styles} ${className}`} {...props} />;
}
