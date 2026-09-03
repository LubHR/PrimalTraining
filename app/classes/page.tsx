"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Clock, BarChart3, CalendarDays, Sparkles, Dumbbell } from "lucide-react";
import Navbar from "@/components/Navbar";
import ReserveButton from "@/components/ReserveButton";
import { gymClasses, type GymClass } from "@/data/classes";

/* ── Filter categories ────────────────────────────────────────── */
const categories = [
  { key: "all", label: "ALL CLASSES" },
  { key: "strength", label: "STRENGTH" },
  { key: "cardio", label: "CARDIO" },
  { key: "crossfit", label: "CROSSFIT" },
  { key: "coaching", label: "COACHING" },
] as const;

type CategoryKey = (typeof categories)[number]["key"];

/* ── Weekly schedule data ─────────────────────────────────────── */
const schedule = [
  { day: "MONDAY", className: "Power Strength Training", time: "06:00 – 07:00", trainer: "Alex Rivera" },
  { day: "TUESDAY", className: "High Stamina Cardio", time: "07:00 – 07:45", trainer: "Sarah Jenkins" },
  { day: "WEDNESDAY", className: "Elite CrossFit Box", time: "06:00 – 07:00", trainer: "Michael Chang" },
  { day: "THURSDAY", className: "High Stamina Cardio", time: "07:00 – 07:45", trainer: "Sarah Jenkins" },
  { day: "FRIDAY", className: "Power Strength Training", time: "06:00 – 07:00", trainer: "Alex Rivera" },
];

/* ── Difficulty badge colour map ──────────────────────────────── */
function difficultyBadge(level: GymClass["difficulty"]) {
  const map: Record<string, string> = {
    Beginner: "bg-green-200 text-green-900",
    Intermediate: "bg-yellow-200 text-yellow-900",
    Advanced: "bg-red-200 text-red-900",
    "All Levels": "bg-brand-blue/30 text-black",
  };
  return map[level] ?? "bg-zinc-200 text-black";
}

/* ── Page component ───────────────────────────────────────────── */
export default function ClassesPage() {
  const [activeCategory, setActiveCategory] = useState<CategoryKey>("all");

  const filtered =
    activeCategory === "all"
      ? gymClasses
      : gymClasses.filter((c) => c.category === activeCategory);

  /* pick featured class – always CrossFit (most visual) */
  const featured = gymClasses.find((c) => c.id === "crossfit")!;

  return (
    <div className="min-h-screen bg-white text-black font-sans">
      <Navbar />

      {/* ── HERO SECTION ───────────────────────────────────────── */}
      <section className="relative w-full brutalist-border-b overflow-hidden">
        {/* Decorative background */}
        <div className="absolute inset-0 bg-brand-bg" />
        <div className="relative z-10 px-6 md:px-12 py-16 md:py-24 max-w-4xl">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 bg-white rounded-md font-heading text-xs font-black tracking-wider text-black brutalist-border mb-6"
          >
            <Dumbbell className="w-3.5 h-3.5 text-brand-blue" />
            TRAINING PROGRAMS
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-heading text-4xl sm:text-6xl md:text-[80px] font-black tracking-tighter leading-none mb-6"
          >
            ELITE TRAINING
            <br />
            <span className="text-brand-blue">CLASSES</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-sans text-base sm:text-lg text-zinc-700 max-w-xl mb-8"
          >
            Forge your body and mind with expert-led programs designed to push boundaries, build resilience, and unlock your athletic potential.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <ReserveButton
              href="/book"
              className="inline-block rounded-md bg-brand-blue px-8 py-3.5 font-heading text-xs font-bold tracking-widest text-black brutalist-border shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px] transition-all cursor-pointer"
            >
              JOIN A CLASS
            </ReserveButton>
          </motion.div>
        </div>
      </section>

      {/* ── FILTER SECTION ─────────────────────────────────────── */}
      <section className="w-full brutalist-border-b px-6 md:px-12 py-6">
        <div className="flex flex-wrap gap-3">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`px-5 py-2.5 rounded-md font-heading text-xs font-black tracking-wider brutalist-border transition-all ${
                activeCategory === cat.key
                  ? "bg-brand-blue text-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] -translate-x-[1px] -translate-y-[1px]"
                  : "bg-white text-black hover:bg-brand-bg"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* ── CLASSES GRID ───────────────────────────────────────── */}
      <section className="px-6 md:px-12 py-12 md:py-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6"
          >
            {filtered.map((cls, idx) => (
              <motion.div
                key={cls.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="group rounded-md brutalist-border border-black bg-white overflow-hidden flex flex-col hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:-translate-x-[3px] hover:-translate-y-[3px] transition-all"
              >
                {/* Card Image */}
                <div className="relative aspect-[4/3] overflow-hidden bg-zinc-100">
                  <Image
                    src={cls.image}
                    alt={cls.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  {/* Difficulty Badge */}
                  <span
                    className={`absolute top-3 right-3 px-2.5 py-1 rounded text-[10px] font-heading font-black tracking-wider brutalist-border border-black ${difficultyBadge(cls.difficulty)}`}
                  >
                    {cls.difficulty.toUpperCase()}
                  </span>
                </div>

                {/* Card Body */}
                <div className="flex flex-col flex-1 p-5 brutalist-border-t border-black">
                  <h3 className="font-heading text-lg font-black tracking-tight text-black mb-1 uppercase">
                    {cls.name}
                  </h3>
                  <p className="font-sans text-xs text-zinc-500 mb-3">
                    with <span className="font-bold text-black">{cls.trainer}</span>
                  </p>
                  <p className="font-sans text-xs text-zinc-700 leading-relaxed mb-4 flex-1">
                    {cls.description}
                  </p>

                  {/* Meta Row */}
                  <div className="flex flex-wrap gap-3 text-[10px] font-heading font-black tracking-wider text-zinc-600 mb-4">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {cls.duration}
                    </span>
                    <span className="flex items-center gap-1">
                      <CalendarDays className="w-3 h-3" />
                      {cls.schedule}
                    </span>
                    <span className="flex items-center gap-1">
                      <BarChart3 className="w-3 h-3" />
                      ${cls.price}/session
                    </span>
                  </div>

                  {/* CTA */}
                  <ReserveButton
                    href="/book"
                    className="w-full py-2.5 bg-brand-blue text-center font-heading text-xs font-extrabold tracking-widest text-black brutalist-border border-black rounded hover:bg-brand-hover transition-colors cursor-pointer"
                  >
                    BOOK NOW
                  </ReserveButton>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <p className="text-center text-zinc-500 font-heading text-sm font-bold tracking-wider py-16">
            No classes found for this category.
          </p>
        )}
      </section>

      {/* ── FEATURED CLASS ─────────────────────────────────────── */}
      <section className="w-full brutalist-border-t brutalist-border-b">
        <div className="grid grid-cols-1 lg:grid-cols-2 w-full">
          {/* Image half */}
          <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[480px] overflow-hidden bg-zinc-100">
            <Image
              src={featured.image}
              alt={featured.name}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          {/* Text half */}
          <div className="flex flex-col justify-center bg-brand-bg p-8 sm:p-12 lg:p-16 lg:border-l border-t lg:border-t-0 border-black">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-white rounded-md font-heading text-[10px] font-black tracking-wider text-black brutalist-border mb-6 w-fit">
              <Sparkles className="w-3 h-3 text-brand-blue" />
              FEATURED CLASS
            </span>

            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-black tracking-tighter leading-none text-black mb-4 uppercase">
              {featured.name}
            </h2>
            <p className="font-sans text-base text-zinc-700 leading-relaxed max-w-md mb-2">
              {featured.description}
            </p>
            <div className="flex flex-wrap gap-4 text-xs font-heading font-black tracking-wider text-zinc-600 mb-8">
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {featured.duration}
              </span>
              <span className="flex items-center gap-1">
                <CalendarDays className="w-3.5 h-3.5" />
                {featured.schedule}
              </span>
              <span className="flex items-center gap-1">
                <BarChart3 className="w-3.5 h-3.5" />
                ${featured.price}/session
              </span>
            </div>
            <ReserveButton
              href="/book"
              className="inline-block w-fit rounded-md bg-brand-blue px-8 py-3.5 font-heading text-xs font-bold tracking-widest text-black brutalist-border shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px] transition-all cursor-pointer"
            >
              RESERVE SPOT
            </ReserveButton>
          </div>
        </div>
      </section>

      {/* ── SCHEDULE TIMELINE ──────────────────────────────────── */}
      <section className="px-6 md:px-12 py-12 md:py-16">
        <h2 className="font-heading text-3xl sm:text-4xl font-black tracking-tighter leading-none mb-8 uppercase">
          WEEKLY <span className="text-brand-blue">SCHEDULE</span>
        </h2>

        <div className="space-y-0">
          {schedule.map((item, idx) => (
            <motion.div
              key={item.day}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="grid grid-cols-1 sm:grid-cols-[140px_1fr_180px_160px] items-center gap-2 sm:gap-6 p-5 brutalist-border-b border-black group hover:bg-brand-bg transition-colors"
            >
              <span className="font-heading text-xs font-black tracking-widest text-brand-blue">
                {item.day}
              </span>
              <span className="font-heading text-sm font-black text-black uppercase">
                {item.className}
              </span>
              <span className="font-sans text-xs text-zinc-600 flex items-center gap-1.5">
                <Clock className="w-3 h-3" />
                {item.time}
              </span>
              <span className="font-sans text-xs text-zinc-600">
                Coach: <span className="font-bold text-black">{item.trainer}</span>
              </span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── BOTTOM CTA ─────────────────────────────────────────── */}
      <section className="w-full bg-brand-blue py-20 sm:py-28 px-4 flex flex-col items-center justify-center text-center brutalist-border-t">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="font-heading text-3xl sm:text-5xl md:text-[56px] font-black leading-tight tracking-tight text-black max-w-3xl mb-4"
        >
          START YOUR TRANSFORMATION TODAY
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-sans text-base text-black/70 max-w-md mb-10"
        >
          Choose a class, commit to the process, and watch your body and mindset evolve.
        </motion.p>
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
            JOIN MEMBERSHIP
          </ReserveButton>
        </motion.div>
      </section>

      {/* ── FOOTER (minimal) ───────────────────────────────────── */}
      <footer className="w-full py-6 px-8 brutalist-border-t border-black bg-white flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-zinc-500">
        <p>&copy; {new Date().getFullYear()} PrimalTraining. All rights reserved.</p>
        <Link href="/" className="hover:text-brand-blue transition-colors font-bold">
          Back to Home
        </Link>
      </footer>
    </div>
  );
}
