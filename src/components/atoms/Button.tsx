import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline";
  active?: boolean;
}

export function Button({
  children,
  variant = "secondary",
  active = false,
  className = "",
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-1 disabled:opacity-50 cursor-pointer";

  const styles = active
    ? "bg-indigo-600 text-white shadow-sm hover:bg-indigo-700"
    : variant === "primary"
    ? "bg-indigo-600 text-white hover:bg-indigo-700"
    : variant === "outline"
    ? "border border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
    : "bg-slate-100 text-slate-700 hover:bg-slate-200";

  return (
    <button className={`${base} ${styles} ${className}`} {...props}>
      {children}
    </button>
  );
}
