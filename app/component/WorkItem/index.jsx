"use client";
import { useId } from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * WorkItem component
 * - item: { id, title, year, image, synopsis }
 * - isOpen: whether the item is expanded
 * - onToggle: toggle handler
 */
export default function WorkItem({ item, isOpen, onToggle }) {
  const id = useId();

  const titleClass =
    "text-2xl md:text-3xl font-semibold leading-tight tracking-tight";

  return (
    <section aria-labelledby={`${id}-title`} className="relative py-8 md:py-10">
      {/* Header row: timeline dot, year, and clickable title */}
      <div
        className="relative flex items-center h-12 pl-[150px] cursor-pointer group"
        onClick={onToggle}
      >
        {/* Timeline dot */}
        <span
          aria-hidden="true"
          className="absolute left-[40px] top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-neutral-300 border border-neutral-500"
        />
        {/* Year label */}
        <span className="absolute left-[64px] top-1/2 -translate-y-1/2 text-sm text-white/80 tabular-nums select-none">
          {item.year}
        </span>

        {/* Title */}
        <h3 id={`${id}-title`} className={titleClass}>
          {item.title}
        </h3>
      </div>

      {/* Expandable content with animation */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="mt-6 pl-[150px] flex flex-col lg:flex-row gap-8 lg:gap-12 items-start"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Image block */}
            <div className="order-1 lg:order-none">
              <div className="w-full lg:w-[560px] aspect-[16/9] overflow-hidden rounded-xl">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Text block */}
            <div className="order-2 lg:order-none lg:flex-1">
              <p className="text-xs leading-[26px] text-white/85">
                {item.synopsis}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
