"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Community() {
  const points = [
    {
      title: "EXPERT COACHING",
      description: "Trainers who are passionate about your progress.",
    },
    {
      title: "RESULTS-DRIVEN PROGRAMS",
      description: "Workouts that deliver tangible, measurable results.",
    },
    {
      title: "A SUPPORTIVE TRIBE",
      description: "A community that pushes you to be your best.",
    },
  ];

  return (
    <section id="community" className="w-full brutalist-border-t">
      {/* Huge Typography Banner */}
      <div className="w-full brutalist-border-b py-6 md:py-10 bg-white overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="px-4 text-center"
        >
          <h2 className="font-heading text-4xl sm:text-6xl md:text-[88px] font-black tracking-tighter leading-none">
            JOIN THE <span className="text-brand-blue">COMMUNITY</span>
          </h2>
        </motion.div>
      </div>

      {/* Main Community Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-[38%_62%] w-full">
        {/* Left Column: Stacked benefits */}
        <div className="flex flex-col w-full">
          {/* Header Row */}
          <div className="bg-brand-bg p-8 sm:p-12 brutalist-border-b border-black">
            <h3 className="font-heading text-2xl sm:text-3xl font-black leading-tight tracking-tight text-black">
              DISCOVER YOUR
              <br />
              POTENTIAL
            </h3>
          </div>

          {/* Points list */}
          {points.map((point, index) => (
            <motion.div
              key={point.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-brand-bg p-8 sm:p-10 brutalist-border-b border-black flex flex-col justify-center"
            >
              <h4 className="font-heading text-base sm:text-lg font-black tracking-tight text-black mb-2">
                {point.title}
              </h4>
              <p className="font-sans text-xs sm:text-sm text-zinc-700 leading-relaxed">
                {point.description}
              </p>
            </motion.div>
          ))}

          {/* CTA Row */}
          <div className="bg-brand-bg p-8 sm:p-10 flex items-center justify-start lg:h-full">
            <Link
              href="/classes"
              className="inline-flex items-center gap-2 font-heading text-sm font-extrabold tracking-widest text-black group hover:text-brand-blue transition-colors"
            >
              VIEW CLASSES
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* Right Column: Black and White Workout Image */}
        <div className="relative aspect-[4/3] lg:aspect-auto min-h-[350px] lg:min-h-full w-full bg-zinc-200 overflow-hidden lg:border-l border-t lg:border-t-0 border-black">
          <Image
            src="/images/barbells-large.png"
            alt="Group of people lifting barbells in a high performance gym"
            fill
            sizes="(max-w-1024px) 100vw, 62vw"
            className="object-cover grayscale contrast-115 transition-transform duration-700 hover:scale-[1.03]"
          />
        </div>
      </div>
    </section>
  );
}
