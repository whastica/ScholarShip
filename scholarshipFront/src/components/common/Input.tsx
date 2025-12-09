import React from "react";
import clsx from "clsx";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  fullWidth?: boolean;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  helperText,
  fullWidth = true,
  className = "",
  id,
  icon,
  iconPosition = "left",
  ...props
}) => {
  const inputId =
    id || `input-${label?.replace(/\s+/g, "-").toLowerCase() || "field"}`;

  return (
    <div className={clsx(fullWidth && "w-full", className)}>
      {label && (
        <label
          htmlFor={inputId}
          className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
        >
          {label}
          {props.required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}

      <div className="relative">
        {icon && iconPosition === "left" && (
          <span className="absolute inset-y-0 left-3 flex items-center text-gray-400">
            {icon}
          </span>
        )}

        <input
          id={inputId}
          {...props}
          className={clsx(
            "w-full px-4 py-2 rounded-lg border-2 transition-all focus:outline-none",
            "dark:bg-gray-900 dark:text-gray-200",
            icon && iconPosition === "left" && "pl-10",
            icon && iconPosition === "right" && "pr-10",

            error
              ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100"
              : "border-gray-300 dark:border-gray-700 hover:border-gray-400 focus:border-primary-500 focus:ring-2 focus:ring-primary-200"
          )}
        />

        {icon && iconPosition === "right" && (
          <span className="absolute inset-y-0 right-3 flex items-center text-gray-400">
            {icon}
          </span>
        )}
      </div>

      {error && (
        <p className="mt-1 text-sm text-red-600 flex items-center">
          {error}
        </p>
      )}

      {!error && helperText && (
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          {helperText}
        </p>
      )}
    </div>
  );
};