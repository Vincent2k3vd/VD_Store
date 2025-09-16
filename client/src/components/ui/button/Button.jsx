import React, { forwardRef } from "react";
import { Loader2 } from "lucide-react";
import clsx from "clsx";

export const Button = forwardRef(
  (
    {
      children,
      variant = "primary",
      size = "medium",
      disabled = false,
      loading = false,
      fullWidth = false,
      leftIcon,
      rightIcon,
      iconPosition = "left",
      className = "",
      onClick,
      type = "button",
      ...props
    },
    ref
  ) => {
    // Base styles
    const baseStyles =
      "inline-flex items-center justify-center font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:cursor-not-allowed relative overflow-hidden group active:scale-95 rounded-xl";

    // Size variants
    const sizeStyles = {
      small: "px-4 py-2 text-sm gap-1.5 rounded-lg",
      medium: "px-6 py-3 text-base gap-2 rounded-xl",
      large: "px-8 py-4 text-lg gap-2.5 rounded-2xl",
      icon: "p-3 rounded-full",
    };

    // Variant styles
    const variantStyles = {
      primary:
        "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg hover:shadow-purple-500/25 hover:shadow-2xl hover:scale-105 focus:ring-purple-500 hover:from-purple-600 hover:to-pink-600 disabled:opacity-50",
      secondary:
        "bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 hover:scale-105 focus:ring-white/50 disabled:opacity-50",
      outline:
        "border-2 border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-white hover:scale-105 focus:ring-purple-400 disabled:border-gray-400 disabled:text-gray-400",
      ghost:
        "text-gray-600 hover:text-gray-900 hover:bg-gray-100 hover:scale-105 focus:ring-gray-500 disabled:text-gray-400",
      danger:
        "bg-gradient-to-r from-red-500 to-red-600 text-white shadow-lg hover:shadow-red-500/25 hover:shadow-2xl hover:scale-105 focus:ring-red-500 hover:from-red-600 hover:to-red-700 disabled:opacity-50",
      success:
        "bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg hover:shadow-green-500/25 hover:shadow-2xl hover:scale-105 focus:ring-green-500 hover:from-green-600 hover:to-emerald-600 disabled:opacity-50",
      glass:
        "bg-white/10 backdrop-blur-lg border border-white/20 text-white hover:bg-white/20 shadow-2xl hover:scale-105 focus:ring-white/50 disabled:opacity-50",
      neon: "border border-cyan-400 text-cyan-400 hover:text-black hover:bg-cyan-400 hover:shadow-lg hover:shadow-cyan-400/50 hover:scale-105 focus:ring-cyan-400 disabled:border-gray-400 disabled:text-gray-400",
    };

    const buttonClasses = clsx(
      baseStyles,
      sizeStyles[size],
      variantStyles[variant],
      fullWidth && "w-full",
      (disabled || loading) && "pointer-events-none",
      className
    );

    return (
      <button
        ref={ref}
        type={type}
        className={buttonClasses}
        disabled={disabled || loading}
        onClick={onClick}
        aria-busy={loading}
        aria-disabled={disabled}
        {...props}
      >
        {variant === "primary" && !disabled && !loading && (
          <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-1000 ease-in-out"></div>
        )}

        {leftIcon && iconPosition === "left" && (
          <span className={clsx("flex items-center", loading && "opacity-50")}>
            {leftIcon}
          </span>
        )}

        {loading && <Loader2 className="w-4 h-4 animate-spin" />}

        <span className={clsx("relative z-10", loading && "opacity-50")}>
          {children}
        </span>

        {rightIcon && iconPosition === "right" && (
          <span className={clsx("flex items-center", loading && "opacity-50")}>
            {rightIcon}
          </span>
        )}
      </button>
    );
  }
);

Button.displayName = "Button";
