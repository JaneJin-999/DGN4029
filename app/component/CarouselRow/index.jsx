"use client";
import { useRef, useEffect, useLayoutEffect, useState, Children } from "react";

// CarouselRow: horizontal scrolling carousel with autoplay + prev/next controls
export default function CarouselRow({
  children,
  autoPlay = true,
  interval = 3500,
}) {
  const containerRef = useRef(null); // reference to the scroll container
  const firstItemRef = useRef(null); // reference to measure item width
  const [step, setStep] = useState(0); // step size = item width

  // Convert children into array, duplicate for infinite loop
  const items = Children.toArray(children);
  const count = items.length;
  const loopItems = [...items, ...items];

  // Measure width of one item
  const measure = () => {
    const el = firstItemRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setStep(rect.width);
  };

  // Measure on mount + resize
  useLayoutEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  // Auto-play scrolling
  useEffect(() => {
    if (!autoPlay || !step) return;
    const el = containerRef.current;
    if (!el) return;

    const id = setInterval(() => {
      if (el.scrollLeft + step >= step * count) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollBy({ left: step, behavior: "smooth" });
      }
    }, interval);

    return () => clearInterval(id);
  }, [autoPlay, interval, step, count]);

  // Manual navigation
  const goNext = () => {
    const el = containerRef.current;
    if (!el || !step) return;
    if (el.scrollLeft + step >= step * count) {
      el.scrollTo({ left: 0, behavior: "smooth" });
    } else {
      el.scrollBy({ left: step, behavior: "smooth" });
    }
  };

  const goPrev = () => {
    const el = containerRef.current;
    if (!el || !step) return;
    if (el.scrollLeft - step < 0) {
      el.scrollTo({ left: step * (count - 1), behavior: "smooth" });
    } else {
      el.scrollBy({ left: -step, behavior: "smooth" });
    }
  };

  return (
    <div className="relative">
      {/* Scrollable container with duplicated items */}
      <div
        ref={containerRef}
        className="flex overflow-x-auto no-scrollbar scroll-smooth -mx-3 snap-x snap-mandatory"
      >
        {loopItems.map((child, i) => (
          <div
            key={i}
            ref={i === 0 ? firstItemRef : null}
            className="shrink-0 px-3 w-full sm:w-1/2 lg:w-1/4 snap-start"
          >
            {child}
          </div>
        ))}
      </div>

      {/* Previous button */}
      <button
        type="button"
        aria-label="Previous"
        onClick={goPrev}
        className="absolute left-2 top-1/2 -translate-y-1/2
             inline-flex items-center justify-center
             w-8 h-8 sm:w-10 sm:h-10 rounded-full
             bg-white/20 backdrop-blur-md ring-1 ring-white/40 text-white
             hover:bg-white/30 transition"
      >
        <svg
          viewBox="0 0 24 24"
          className="w-4 h-4 sm:w-5 sm:h-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>

      {/* Next button */}
      <button
        type="button"
        aria-label="Next"
        onClick={goNext}
        className="absolute right-2 top-1/2 -translate-y-1/2
             inline-flex items-center justify-center
             w-8 h-8 sm:w-10 sm:h-10 rounded-full
             bg-white/20 backdrop-blur-md ring-1 ring-white/40 text-white
             hover:bg-white/30 transition"
      >
        <svg
          viewBox="0 0 24 24"
          className="w-4 h-4 sm:w-5 sm:h-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M9 18l6-6-6-6" />
        </svg>
      </button>
    </div>
  );
}
