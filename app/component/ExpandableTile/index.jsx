"use client";
import { useId, useState } from "react";

/**
 * ExpandableTile component
 * Props:
 *  - title: heading text
 *  - children: collapsible content
 *  - defaultOpen: whether it's open initially
 *  - className: extra styling
 */
export default function ExpandableTile({
  title,
  children,
  defaultOpen = false,
  className = "",
}) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();

  return (
    <div className={`px-6 md:px-8 ${className}`}>
      {/* Header: title + chevron button */}
      <button
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
        className="w-full text-left flex items-center justify-between gap-4
                   border-b border-white/20 pb-3 md:pb-4"
      >
        <h3 className="text-2xl md:text-[28px] font-semibold tracking-[0.2px]">
          {title}
        </h3>

        {/* Chevron icon rotates when open */}
        <span
          className={`transition-transform duration-200 ${
            open ? "rotate-180" : "rotate-0"
          }`}
          aria-hidden
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5 opacity-90">
            <path
              d="M6 9l6 6 6-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </button>

      {/* Collapsible content */}
      <div
        id={id}
        className={`overflow-hidden transition-all duration-300 ${
          open ? "max-h-[1200px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div
          className="pt-4 md:pt-5 text-white/90
                text-xs md:text-xs lg:text-xs
                leading-6"
        >
          {children}
        </div>
      </div>
    </div>
  );
}
