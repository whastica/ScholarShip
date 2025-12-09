import React from "react";
import clsx from "clsx";

interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "success" | "danger" | "outline" | "ghost";
  size?: "sm" | "md" | "lg" | "xl";
  fullWidth?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      fullWidth = false,
      loading = false,
      icon,
      children,
      className,
      disabled,
      ...props
    },
    ref
  ) => {

    const base = 
      "inline-flex items-center justify-center gap-2 font-semibold rounded-2xl " +
      "transition-all duration-200 active:scale-[0.98] " +
      "focus:outline-none focus:ring-2 focus:ring-offset-2 " +
      "disabled:opacity-50 disabled:cursor-not-allowed select-none";

    const variants = {
      primary:
        "bg-gradient-to-r from-primary-500 to-primary-700 text-white shadow-soft hover:shadow-lg hover:scale-[1.02] focus:ring-primary-500",
      secondary:
        "bg-gradient-to-r from-secondary-500 to-secondary-700 text-white shadow-soft hover:shadow-lg hover:scale-[1.02] focus:ring-secondary-500",
      success:
        "bg-gradient-to-r from-success-500 to-success-700 text-white shadow-soft hover:shadow-lg hover:scale-[1.02] focus:ring-success-500",
      danger:
        "bg-gradient-to-r from-danger-500 to-danger-700 text-white shadow-soft hover:shadow-lg hover:scale-[1.02] focus:ring-danger-500",
      outline:
        "border-2 border-primary-500 text-primary-600 dark:text-primary-300 hover:bg-primary-50 dark:hover:bg-primary-900 focus:ring-primary-500",
      ghost:
        "text-primary-600 dark:text-primary-300 hover:bg-primary-50 dark:hover:bg-primary-900 focus:ring-primary-500",
    };

    const sizes = {
      sm: "px-3 py-1.5 text-sm",
      md: "px-4 py-2 text-base",
      lg: "px-6 py-3 text-lg",
      xl: "px-8 py-3.5 text-xl",
    };

    const classes = clsx(
      base,
      variants[variant],
      sizes[size],
      fullWidth && "w-full",
      className
    );

    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        aria-busy={loading}
        aria-disabled={disabled || loading}
        className={classes}
        {...props}
      >
        {loading ? (
          <svg
            className="animate-spin h-5 w-5 text-white"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12" cy="12" r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        ) : (
          <>
            {icon && <span className="flex items-center">{icon}</span>}
            {children}
          </>
        )}
      </button>
    );
  }
);

Button.displayName = "Button";