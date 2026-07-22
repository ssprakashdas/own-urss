import type { ButtonHTMLAttributes, ReactNode } from "react";
import clsx from "clsx";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "secondary";
  loading?: boolean;
}

export default function Button({
  children,
  variant = "primary",
  loading = false,
  className,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      disabled={disabled || loading}
      className={clsx(
        "inline-flex items-center justify-center rounded-xl px-6 py-3 font-semibold",
        "transition-all duration-300",
        "focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2",
        "disabled:cursor-not-allowed disabled:opacity-50",
        "hover:-translate-y-0.5",
        variant === "primary"
          ? "bg-blue-600 text-white shadow-lg hover:bg-blue-700"
          : "border border-slate-300 bg-white text-slate-900 hover:bg-slate-100",
        className
      )}
      {...props}
    >
      {loading ? "Loading..." : children}
    </button>
  );
}