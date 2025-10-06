"use client";
import { motion } from "framer-motion";
import ExpandableTile from "../component/ExpandableTile";
import Nav from "../component/Nav";
import Footer from "../component/Footer";
import { aboutSections } from "../data/about.js";

export default function About() {
  return (
    <div className="relative bg-black text-white min-h-screen overflow-x-hidden">
      {/* Persistent navigation at the top */}
      <Nav />

      {/* Main content with slide-in animation */}
      <motion.main
        initial={{ x: "100%", opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Hero banner with background image and overlay */}
        <section className="relative w-full aspect-[16/6] min-h-[260px]">
          <img
            src="https://i.pinimg.com/1200x/de/17/28/de172885ae12ba2e0ba06103c860eb98.jpg"
            alt="Hayao Miyazaki"
            className="absolute inset-0 h-full w-full object-cover object-top md:object-[100%_25%]"
            loading="eager"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-black/30" />
          <div className="absolute inset-0 flex items-center justify-end pr-16 md:pr-32 lg:pr-56">
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight">
              About
            </h1>
          </div>
        </section>

        {/* Expandable content grid */}
        <section className="bg-black/95">
          <div className="mx-auto max-w-7xl px-6 sm:px-10 md:px-16 lg:px-20 py-12 md:py-16">
            <div className="relative grid grid-cols-1 md:grid-cols-2 gap-y-12 md:gap-y-16">
              {/* Vertical divider in the middle */}
              <div
                aria-hidden
                className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-white/15"
              />

              {/* Empty placeholders for grid alignment */}
              <div className="hidden md:block" />
              <div className="hidden md:block" />

              {/* Section tiles alternating left/right */}
              {aboutSections.map((sec, idx) => {
                const isRight = idx % 2 === 1;
                const sidePad = isRight ? "md:pl-12 md:mt-[100px]" : "md:pr-12";
                return (
                  <ExpandableTile
                    key={sec.id}
                    title={sec.title}
                    defaultOpen={false}
                    className={sidePad}
                  >
                    {sec.paragraphs.map((p, i) => (
                      <p key={i} className={i ? "mt-3" : ""}>
                        {p}
                      </p>
                    ))}
                  </ExpandableTile>
                );
              })}
            </div>
          </div>

          {/* Footer at the bottom */}
          <Footer />
        </section>
      </motion.main>
    </div>
  );
}
