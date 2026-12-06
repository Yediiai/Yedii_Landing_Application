"use client";

import React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "ghost" | "secondary" | "destructive";
  size?: "default" | "sm" | "lg" | "icon";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", type = "button", ...props }, ref) => {
    const variantClasses =
      variant === "outline"
        ? "border border-[#E4E5E8] bg-white text-[#17181C] hover:bg-[#F9FAFB]"
        : variant === "ghost"
        ? "bg-transparent text-[#565C66] hover:bg-[#F4F5F7] hover:text-[#17181C]"
        : variant === "secondary"
        ? "bg-[#F4F5F7] text-[#17181C] hover:bg-[#EAEAEC]"
        : variant === "destructive"
        ? "bg-red-600 text-white hover:bg-red-700"
        : "bg-[#141C2E] text-white hover:bg-black";

    const sizeClasses =
      size === "sm"
        ? "h-8 px-3 text-xs"
        : size === "lg"
        ? "h-10 px-5 text-sm"
        : size === "icon"
        ? "h-8 w-8 p-0"
        : "h-9 px-4 text-sm";

    return (
      <button
        ref={ref}
        type={type}
        className={cn(
          "inline-flex items-center justify-center rounded-lg font-medium transition-colors cursor-pointer disabled:opacity-50 disabled:pointer-events-none",
          variantClasses,
          sizeClasses,
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
