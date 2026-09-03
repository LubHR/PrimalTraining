"use client";

import { motion } from "framer-motion";
import ReserveButton from "./ReserveButton";

export default function CTA() {
  return (
    <section
      id="join-tribe"
      className="w-full bg-brand-blue py-20 sm:py-28 md:py-36 px-4 flex flex-col items-center justify-center text-center brutalist-border-t"
    >
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="font-heading text-xs sm:text-sm font-extrabold tracking-widest text-black mb-4"
      >
        WHAT WE BELIEVE IN
      </motion.p>
      
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="font-heading text-3xl sm:text-5xl md:text-[56px] font-black leading-tight tracking-tight text-black max-w-4xl mb-10"
      >
        JOIN THE PRIMAL TRIBE TODAY!
      </motion.h2>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <ReserveButton
          href="/book"
          className="inline-block rounded-md bg-white px-8 py-4 font-heading text-xs sm:text-sm font-bold tracking-widest text-black brutalist-border shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px] transition-all cursor-pointer"
        >
          RESERVE YOUR SPOT
        </ReserveButton>
      </motion.div>
    </section>
  );
}
