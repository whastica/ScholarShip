import React from "react";
import clsx from "clsx";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  padding?: "none" | "sm" | "md" | "lg";
  hover?: boolean;
  onClick?: () => void;
  variant?: "light" | "white" | "glass" | "gradient-soft";
  shadow?: "none" | "sm" | "md" | "lg" | "card";
  border?: boolean;
  animated?: boolean;
}

const paddingStyles = {
  none: "",
  sm: "p-3",
  md: "p-6",
  lg: "p-8",
};

const variantStyles = {
  light: "bg-gray-50 dark:bg-gray-800/60",
  white: "bg-white dark:bg-gray-900",
  glass: "bg-white/20 backdrop-blur-xl border border-white/30 dark:bg-white/10",
  "gradient-soft":
    "bg-gradient-to-br from-white to-gray-100 dark:from-gray-800 dark:to-gray-900",
};

const shadowStyles = {
  none: "",
  sm: "shadow-sm",
  md: "shadow-md",
  lg: "shadow-lg",
  card: "shadow-md dark:shadow-none",
};

export const Card: React.FC<CardProps> = ({
  children,
  className = "",
  padding = "md",
  hover = false,
  onClick,
  variant = "white",
  shadow = "card",
  border = true,
  animated = false,
}) => {
  return (
    <div
      onClick={onClick}
      className={clsx(
        "rounded-xl transition-all",
        paddingStyles[padding],
        variantStyles[variant],
        shadowStyles[shadow],
        border && "border border-gray-200 dark:border-gray-800",
        hover && "hover:shadow-md hover:-translate-y-1 cursor-pointer",
        animated && "animate-fade-in",
        className
      )}
    >
      {children}
    </div>
  );
};