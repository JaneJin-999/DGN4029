"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Header from "./component/Header";
import Text from "./component/Text";
import Footer from "./component/Footer";
import Card from "./component/Card";
import Nav from "./component/Nav";
import CarouselRow from "./component/CarouselRow";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Navigation stays fixed at the top */}
      <Nav />

      {/* Main content with slide-in animation */}
      <motion.main
        initial={{ x: "-100%", opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-0"
      >
        {/* Background image with dark overlay */}
        <div className="absolute inset-0 -z-10">
          <Image
            src="/photo.jpg"
            alt=""
            fill
            priority
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>

        <div className="flex min-h-screen flex-col">
          {/* Header and intro text */}
          <section
            className="relative px-4 pt-8 pb-8
                       min-h-[30vh] md:min-h-[25vh] lg:min-h-[20vh] xl:min-h-[20vh]
                       mb-4 md:mb-6"
          >
            <Header />
            <Text />
          </section>

          {/* Works carousel (now using local images under /public) */}
          <section className="flex-1 mx-auto w-full px-6 sm:px-10 md:px-16 lg:px-16 xl:px-20 pb-8">
            <h2 className="text-2xl font-bold text-white mb-6">
              Classic Works
            </h2>

            <CarouselRow autoPlay={true} interval={3500}>
              <Card
                image="/My Neighbor Totoro1.jpg"
                title="My Neighbor Totoro"
              />
              <Card image="/Spirited Away1.jpg" title="Spirited Away" />
              <Card
                image="/Howl's Moving Castle1.jpg"
                title="Howl's Moving Castle"
              />
              <Card image="/Porco Rosso1.jpg" title="Porco Rosso" />
              <Card
                image="/Kiki's Delivery Service1.jpg"
                title="Kiki's Delivery Service"
              />
              <Card image="/Princess Mononoke1.jpg" title="Princess Mononoke" />
            </CarouselRow>
          </section>

          {/* Footer section */}
          <Footer />
        </div>
      </motion.main>
    </div>
  );
}
