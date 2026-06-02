"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="w-full">
      {/* Huge Typography Banner */}
      <div className="w-full brutalist-border-b py-6 md:py-10 bg-white overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="px-4 text-center"
        >
          <h1 className="font-heading text-4xl sm:text-6xl md:text-[88px] font-black tracking-tighter leading-none">
            TRAIN HARD. <span className="text-brand-blue">LIVE BETTER</span>
          </h1>
        </motion.div>
      </div>

      {/* Main Hero Block (50/50 split) */}
      <div className="grid grid-cols-1 md:grid-cols-2 w-full">
        {/* Left Column: Image */}
        <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[500px] w-full bg-zinc-100 overflow-hidden">
          <Image
            src="/images/squats-large.png"
            alt="Athletes performing squats on boxes in a gym"
            fill
            priority
            sizes="(max-w-768px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 hover:scale-105"
          />
        </div>

        {/* Right Column: Copy & Info */}
        <div className="flex flex-col justify-between bg-brand-bg p-8 sm:p-12 md:p-16 md:border-l border-t md:border-t-0 border-black">
          <div>
            <motion.h2
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="font-heading text-3xl sm:text-4xl md:text-[44px] font-black leading-tight tracking-tight text-black mb-6"
            >
              FOR THE
              <br />
              COMMITTED
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="font-sans text-base sm:text-lg leading-relaxed text-zinc-800 max-w-md"
            >
              Train like an athlete with top-tier equipment and expert programming. {"Whether you're building muscle or breaking PRs, we help you push past limits."}
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-12 md:mt-0"
          >
            <Link
              href="/about"
              className="inline-flex items-center gap-2 font-heading text-sm font-extrabold tracking-widest text-black group hover:text-brand-blue transition-colors"
            >
              ABOUT US
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
