import React from "react";

export function BuilderIcon({ className, ...props }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      {/* Top full-width bar */}
      <rect x="3" y="3" width="18" height="5" rx="1.5" />
      {/* Bottom-left vertical panel */}
      <rect x="3" y="11" width="5" height="10" rx="1.5" />
      {/* Bottom-right main panel */}
      <rect x="11" y="11" width="10" height="10" rx="1.5" />
    </svg>
  );
}
