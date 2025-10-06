"use client";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import Nav from "../component/Nav";
import Footer from "../component/Footer";
import WorkItem from "../component/WorkItem";
import { works } from "../data/works";

export default function WorksPage() {
  // Sort works by year ascending
  const worksByYearAsc = useMemo(
    () => [...works].sort((a, b) => a.year - b.year),
    []
  );

  // Track which items are expanded
  const [openIds, setOpenIds] = useState(() => new Set(["totoro"]));
  const toggleOpen = (id) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  return (
    <div className="relative bg-black text-white min-h-screen overflow-x-hidden">
      {/* Top navigation */}
      <Nav />

      {/* Main timeline with slide-in animation */}
      <motion.main
        initial={{ x: "100%", opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-7xl px-6 sm:px-10 md:px-16 lg:px-20 py-12 md:py-16 relative"
      >
        {/* Vertical line for timeline */}
        <div
          aria-hidden
          className="absolute left-[40px] top-0 bottom-0 w-px bg-white/30"
        />

        {/* List of work items */}
        <div className="space-y-8 md:space-y-10">
          {worksByYearAsc.map((item) => (
            <WorkItem
              key={item.id}
              item={item}
              isOpen={openIds.has(item.id)}
              onToggle={() => toggleOpen(item.id)}
            />
          ))}
        </div>
      </motion.main>

      {/* Footer at bottom */}
      <Footer />
    </div>
  );
}
