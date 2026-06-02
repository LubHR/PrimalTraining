"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function FeaturesGrid() {
  const features = [
    {
      title: "GUIDED BY EXPERTS",
      description:
        "We believe in creating a positive environment where you can thrive. We're here to help you achieve your goals and unlock your full potential.",
    },
    {
      title: "DYNAMIC OPEN GYM",
      description:
        "Our facility is the optimal environment for strength training and performance, fully equipped with top-of-the-line tools, ample training areas, and a focus on functional movement.",
    },
  ];

  return (
    <section id="about" className="grid grid-cols-1 md:grid-cols-3 w-full brutalist-border-t">
      {features.map((feat, index) => (
        <motion.div
          key={feat.title}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          className="flex flex-col justify-start bg-brand-bg p-8 sm:p-12 md:p-16 border-b md:border-b-0 md:border-r border-black"
        >
          <h3 className="font-heading text-2xl sm:text-[28px] font-black leading-tight tracking-tight text-black mb-6">
            {feat.title}
          </h3>
          <p className="font-sans text-sm sm:text-base leading-relaxed text-zinc-800">
            {feat.description}
          </p>
        </motion.div>
      ))}

      {/* Column 3: Trainer Portrait Image */}
      <div className="relative aspect-[4/3] md:aspect-auto w-full min-h-[300px] bg-zinc-100 overflow-hidden">
        <Image
          src="/images/rope-large.png"
          alt="Professional trainer holding a battle rope on her shoulders"
          fill
          sizes="(max-w-768px) 100vw, 33vw"
          className="object-cover transition-transform duration-700 hover:scale-105"
        />
      </div>
    </section>
  );
}
