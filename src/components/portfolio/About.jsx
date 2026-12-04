import React from "react";
import { motion } from "framer-motion";
import SectionTitle from "./SectionTitle";

const PHOTOS = [
  { src: "/hobby_hiking.jpg" },
  { src: "/hobby_dogs.jpg" },
  { src: "/hobby_pickleball.jpg" },
  { src: "/hobby_adventure.jpg" },
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-24">
      <SectionTitle kicker="Off the Clock">About</SectionTitle>
      <p className="mb-10 max-w-xl leading-relaxed text-cream/70">
        Pickleball courts, hiking trails, my two dogs, and a borderline
        competitive relationship with coupons — this is what fills the time
        between projects.
      </p>
      <div className="grid grid-cols-2 gap-5 sm:grid-cols-4">
        {PHOTOS.map((p, i) => (
          <motion.figure
            key={p.src}
            initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ delay: i * 0.07, duration: 0.45 }}
            className={i % 2 === 1 ? "sm:mt-10" : ""}
          >
            <div className="overflow-hidden rounded-lg border border-cream/15 shadow-[0_12px_30px_rgba(24,36,32,0.12)]">
              <img
                src={p.src}
                alt=""
                loading="lazy"
                className="aspect-[3/4] w-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
          </motion.figure>
        ))}
      </div>
    </section>
  );
}
