import type { HTMLAttributes } from "react";

/**
 * Shared page-width wrapper. Every section uses this so the
 * horizontal padding and max width stay aligned across the page.
 */
export default function Container({ className = "", ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={`mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`} {...props} />;
}
