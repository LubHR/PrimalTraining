"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import ReserveButton from "@/components/ReserveButton";
import {
  Target,
  Eye,
  Dumbbell,
  GraduationCap,
  Clock,
  Zap,
  Heart,
  X,
} from "lucide-react";

/* ── CountUp hook ─────────────────────────────────────────────── */
function useCountUp(end: number, duration = 2000) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    let start = 0;
    const increment = end / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [started, end, duration]);

  return { count, ref };
}

/* ── Stat card component ──────────────────────────────────────── */
function StatCard({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const { count, ref } = useCountUp(value);
  return (
    <div ref={ref} className="p-6 sm:p-8 bg-brand-bg brutalist-border border-black text-center">
      <span className="font-heading text-4xl sm:text-5xl md:text-6xl font-black text-black">
        {count}
        <span className="text-brand-blue">{suffix}</span>
      </span>
      <p className="font-heading text-xs font-black tracking-widest text-zinc-600 mt-2 uppercase">
        {label}
      </p>
    </div>
  );
}

/* ── Trainers data ────────────────────────────────────────────── */
const trainers = [
  {
    name: "Alex Rivera",
    role: "Strength & Conditioning",
    image: "/images/about/coach-1.png",
    ig: "#",
    li: "#",
    bio: "Alex is a former competitive powerlifter with over 8 years of conditioning coaching. He specializes in compound barbell movements, athletic development, and building mental toughness.",
    certs: ["CSCS", "USAW Level 2", "Precision Nutrition L1"],
    philosophy: "Discipline is doing what needs to be done, even when you don't feel like doing it.",
    experience: "8+ Years"
  },
  {
    name: "Sarah Jenkins",
    role: "Cardio & HIIT Specialist",
    image: "/images/about/coach-2.png",
    ig: "#",
    li: "#",
    bio: "Sarah is a passionate high-intensity endurance coach. She designs heart-rate optimized metabolic conditioning programs that incinerate fat, build stamina, and leave you feeling energized.",
    certs: ["NASM-PES", "Metabolic Conditioning Specialist", "FMS L1"],
    philosophy: "Your body can stand almost anything. It's your mind that you have to convince.",
    experience: "6+ Years"
  },
  {
    name: "Michael Chang",
    role: "CrossFit Head Coach",
    image: "/images/about/coach-3.png",
    ig: "#",
    li: "#",
    bio: "Michael has spent a decade refining functional movements and high-intensity performance. As our Head CrossFit Coach, he ensures your technique is flawless and your output is maximized.",
    certs: ["CrossFit Level 3 Coach", "Gymnastics Specialist", "Weightlifting L1"],
    philosophy: "Focus on form, embrace the burn, and let the results speak for themselves.",
    experience: "10+ Years"
  },
];

/* ── Why Choose Us data ───────────────────────────────────────── */
const advantages = [
  { icon: Dumbbell, title: "Modern Equipment", desc: "State-of-the-art machines, free weights, and functional training tools regularly updated." },
  { icon: GraduationCap, title: "Expert Trainers", desc: "Certified coaches with 5-15 years of real-world athletic and coaching experience." },
  { icon: Clock, title: "24/7 Access", desc: "Train on your schedule. Our facility is accessible round the clock for committed members." },
  { icon: Zap, title: "Personalized Programs", desc: "Every member receives a tailored routine aligned with their goals, body type, and progress." },
];

/* ── Timeline data ────────────────────────────────────────────── */
const timeline = [
  { year: "2016", text: "PrimalTraining founded in a small 800 sq ft garage gym with 3 founding members." },
  { year: "2018", text: "Moved to a full 5,000 sq ft facility. Launched group CrossFit and strength programs." },
  { year: "2021", text: "Expanded to a premium 12,000 sq ft training centre with recovery and nutrition labs." },
  { year: "2024", text: "Hit 5,000+ active members. Launched our digital coaching platform and mobile app." },
  { year: "2026", text: "Opening our second flagship location. Building the Primal Tribe globally." },
];

/* ── Gallery images (reuse existing assets) ───────────────────── */
const gallery = [
  "/images/about/inside-1.png",
  "/images/about/inside-2.png",
  "/images/about/inside-3.png",
  "/images/about/inside-4.png",
  "/images/about/inside-5.png",
  "/images/about/inside-6.png",
];

/* ═══════════════════════════════════════════════════════════════ */
export default function AboutPage() {
  const [selectedTrainer, setSelectedTrainer] = useState<typeof trainers[number] | null>(null);

  return (
    <div className="min-h-screen bg-white text-black font-sans">
      <Navbar />

      {/* ── 1. HERO SECTION ────────────────────────────────────── */}
      <section className="relative w-full overflow-hidden brutalist-border-b">
        <div className="absolute inset-0">
          <Image
            src="/images/about/gym-hero.png"
            alt="PrimalTraining gym interior"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>

        <div className="relative z-10 px-6 md:px-12 py-24 md:py-36">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 backdrop-blur-sm rounded-md font-heading text-xs font-black tracking-wider text-white border border-white/20 mb-6"
          >
            <Heart className="w-3.5 h-3.5 text-brand-blue" />
            OUR STORY
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-heading text-4xl sm:text-6xl md:text-[80px] font-black tracking-tighter leading-none text-white mb-6"
          >
            ABOUT OUR
            <br />
            <span className="text-brand-blue">FITNESS COMMUNITY</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-sans text-base sm:text-lg text-white/80 max-w-xl mb-8"
          >
            Strength is built through discipline, community, and relentless commitment.
            Discover the tribe that will transform your body and your mindset.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Link
              href="/classes"
              className="inline-block rounded-md bg-brand-blue px-8 py-3.5 font-heading text-xs font-bold tracking-widest text-black border border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px] transition-all"
            >
              EXPLORE CLASSES
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── 2. OUR STORY + TIMELINE ────────────────────────────── */}
      <section className="grid grid-cols-1 lg:grid-cols-2 w-full brutalist-border-b">
        {/* Story text */}
        <div className="p-8 sm:p-12 lg:p-16 flex flex-col justify-center bg-white">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-heading text-3xl sm:text-4xl font-black tracking-tighter leading-none mb-6"
          >
            OUR <span className="text-brand-blue">STORY</span>
          </motion.h2>

          <div className="space-y-0">
            {timeline.map((item, idx) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="flex gap-4 py-4 brutalist-border-b border-black group hover:bg-brand-bg transition-colors px-3 -mx-3"
              >
                <span className="font-heading text-sm font-black text-brand-blue min-w-[50px] pt-0.5">
                  {item.year}
                </span>
                <p className="font-sans text-sm text-zinc-700 leading-relaxed">
                  {item.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Story image */}
        <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-full overflow-hidden bg-zinc-100 lg:border-l border-t lg:border-t-0 border-black">
          <Image
            src="/images/about/gym-story.png"
            alt="PrimalTraining gym training area"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </section>

      {/* ── 3. MISSION & VISION ────────────────────────────────── */}
      <section className="grid grid-cols-1 md:grid-cols-2 w-full brutalist-border-b">
        {/* Mission */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="p-8 sm:p-12 lg:p-16 bg-brand-bg md:border-r border-b md:border-b-0 border-black flex flex-col"
        >
          <div className="w-12 h-12 rounded-md bg-brand-blue brutalist-border border-black flex items-center justify-center mb-6">
            <Target className="w-6 h-6 text-black" />
          </div>
          <h3 className="font-heading text-2xl font-black tracking-tight uppercase mb-4">OUR MISSION</h3>
          <p className="font-sans text-sm text-zinc-700 leading-relaxed">
            To empower every individual — regardless of age, background, or fitness level — to unlock
            their physical and mental potential through world-class coaching, cutting-edge equipment,
            and a disciplined training culture that breeds resilience and results.
          </p>
        </motion.div>

        {/* Vision */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="p-8 sm:p-12 lg:p-16 bg-white flex flex-col"
        >
          <div className="w-12 h-12 rounded-md bg-brand-blue brutalist-border border-black flex items-center justify-center mb-6">
            <Eye className="w-6 h-6 text-black" />
          </div>
          <h3 className="font-heading text-2xl font-black tracking-tight uppercase mb-4">OUR VISION</h3>
          <p className="font-sans text-sm text-zinc-700 leading-relaxed">
            To build a global fitness community where strength is a lifestyle, not a phase.
            We envision PrimalTraining as the standard-bearer for performance-driven training,
            connecting athletes and everyday warriors across cities and continents.
          </p>
        </motion.div>
      </section>

      {/* ── 4. STATISTICS ──────────────────────────────────────── */}
      <section className="grid grid-cols-2 md:grid-cols-4 w-full brutalist-border-b">
        <StatCard value={5000} suffix="+" label="Active Members" />
        <StatCard value={50} suffix="+" label="Expert Trainers" />
        <StatCard value={120} suffix="+" label="Weekly Classes" />
        <StatCard value={10} suffix="" label="Years Experience" />
      </section>

      {/* ── 5. TRAINERS PREVIEW ────────────────────────────────── */}
      <section className="px-6 md:px-12 py-12 md:py-16 brutalist-border-b">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-heading text-3xl sm:text-4xl font-black tracking-tighter leading-none mb-10"
        >
          MEET THE <span className="text-brand-blue">COACHES</span>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {trainers.map((t, idx) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              onClick={() => setSelectedTrainer(t)}
              className="group rounded-md brutalist-border border-black overflow-hidden bg-white hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:-translate-x-[3px] hover:-translate-y-[3px] transition-all cursor-pointer"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-zinc-100">
                <Image
                  src={t.image}
                  alt={t.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="p-5 brutalist-border-t border-black flex items-center justify-between">
                <div>
                  <h4 className="font-heading text-base font-black tracking-tight uppercase">{t.name}</h4>
                  <p className="font-sans text-xs text-zinc-500">{t.role}</p>
                </div>
                <div className="flex gap-2" onClick={(e) => e.stopPropagation()}>
                  <a href={t.ig} className="w-8 h-8 rounded brutalist-border border-black flex items-center justify-center hover:bg-brand-blue transition-colors">
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                    </svg>
                  </a>
                  <a href={t.li} className="w-8 h-8 rounded brutalist-border border-black flex items-center justify-center hover:bg-brand-blue transition-colors">
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                      <rect x="2" y="9" width="4" height="12"></rect>
                      <circle cx="4" cy="4" r="2"></circle>
                    </svg>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── 6. WHY CHOOSE US ───────────────────────────────────── */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 w-full brutalist-border-b">
        {advantages.map((adv, idx) => (
          <motion.div
            key={adv.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.08 }}
            className="p-8 sm:p-10 bg-white border-b md:border-b-0 md:border-r last:border-r-0 border-black flex flex-col group hover:bg-brand-bg transition-colors"
          >
            <div className="w-10 h-10 rounded-md bg-brand-blue brutalist-border border-black flex items-center justify-center mb-5 group-hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] group-hover:-translate-x-[1px] group-hover:-translate-y-[1px] transition-all">
              <adv.icon className="w-5 h-5 text-black" />
            </div>
            <h4 className="font-heading text-base font-black tracking-tight uppercase mb-2">{adv.title}</h4>
            <p className="font-sans text-xs text-zinc-700 leading-relaxed">{adv.desc}</p>
          </motion.div>
        ))}
      </section>

      {/* ── 7. GALLERY ─────────────────────────────────────────── */}
      <section className="px-6 md:px-12 py-12 md:py-16 brutalist-border-b">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-heading text-3xl sm:text-4xl font-black tracking-tighter leading-none mb-10"
        >
          INSIDE THE <span className="text-brand-blue">GYM</span>
        </motion.h2>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {gallery.map((src, idx) => (
            <motion.div
              key={src}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="break-inside-avoid rounded-md brutalist-border border-black overflow-hidden group"
            >
              <div className={`relative overflow-hidden ${idx % 3 === 0 ? "aspect-[3/4]" : idx % 3 === 1 ? "aspect-square" : "aspect-[4/3]"}`}>
                <Image
                  src={src}
                  alt={`PrimalTraining facility photo ${idx + 1}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── 8. FINAL CTA ───────────────────────────────────────── */}
      <section className="w-full bg-brand-blue py-20 sm:py-28 px-4 flex flex-col items-center justify-center text-center brutalist-border-t">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-heading text-xs sm:text-sm font-extrabold tracking-widest text-black mb-4"
        >
          YOUR JOURNEY STARTS HERE
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="font-heading text-3xl sm:text-5xl md:text-[56px] font-black leading-tight tracking-tight text-black max-w-3xl mb-10"
        >
          START YOUR TRANSFORMATION TODAY
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <ReserveButton
            href="/book"
            className="inline-block rounded-md bg-white px-8 py-4 font-heading text-xs sm:text-sm font-bold tracking-widest text-black brutalist-border shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px] transition-all cursor-pointer"
          >
            JOIN MEMBERSHIP
          </ReserveButton>
        </motion.div>
      </section>

      {/* ── FOOTER ─────────────────────────────────────────────── */}
      <footer className="w-full py-6 px-8 brutalist-border-t border-black bg-white flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-zinc-500">
        <p>&copy; {new Date().getFullYear()} PrimalTraining. All rights reserved.</p>
        <Link href="/" className="hover:text-brand-blue transition-colors font-bold">
          Back to Home
        </Link>
      </footer>

      {/* Trainer Detail Modal */}
      <AnimatePresence>
        {selectedTrainer && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedTrainer(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 350 }}
              className="relative w-full max-w-lg bg-white brutalist-border border-black p-6 sm:p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] z-10 overflow-hidden flex flex-col sm:flex-row gap-6"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedTrainer(null)}
                className="absolute top-4 right-4 w-8 h-8 rounded-md brutalist-border border-black flex items-center justify-center bg-white hover:bg-brand-blue hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:-translate-x-[1px] hover:-translate-y-[1px] transition-all cursor-pointer z-20"
                aria-label="Close modal"
              >
                <X className="w-4 h-4 text-black" />
              </button>

              {/* Trainer Image */}
              <div className="relative w-full aspect-square sm:aspect-auto sm:w-40 sm:h-52 shrink-0 rounded-md brutalist-border border-black overflow-hidden bg-zinc-100 mx-auto sm:mx-0">
                <Image
                  src={selectedTrainer.image}
                  alt={selectedTrainer.name}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Trainer Info */}
              <div className="flex flex-col justify-between flex-1 text-left">
                <div>
                  <span className="font-heading text-[10px] font-black tracking-widest text-brand-blue uppercase">
                    {selectedTrainer.experience} EXPERIENCE
                  </span>
                  <h3 className="font-heading text-2xl font-black uppercase text-black leading-tight mt-1">
                    {selectedTrainer.name}
                  </h3>
                  <p className="font-heading text-xs font-bold text-zinc-500 uppercase mt-0.5 tracking-wider">
                    {selectedTrainer.role}
                  </p>

                  <p className="font-sans text-xs sm:text-sm text-zinc-700 leading-relaxed mt-4">
                    {selectedTrainer.bio}
                  </p>

                  {/* Certifications & Philosophy */}
                  <div className="mt-4 space-y-2">
                    <div className="text-[11px]">
                      <span className="font-heading font-black uppercase text-black block mb-1">Certifications:</span>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedTrainer.certs.map((c) => (
                          <span key={c} className="px-2 py-0.5 bg-brand-bg rounded font-sans font-semibold text-zinc-800 border border-zinc-200">
                            {c}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="text-[11px] pt-1">
                      <span className="font-heading font-black uppercase text-black block mb-0.5">Philosophy:</span>
                      <p className="font-sans italic text-zinc-600 leading-normal">
                        "{selectedTrainer.philosophy}"
                      </p>
                    </div>
                  </div>
                </div>

                {/* Booking Button */}
                <div className="mt-6 flex gap-3">
                  <ReserveButton
                    href={`/book?trainer=${encodeURIComponent(selectedTrainer.name)}`}
                    className="flex-1 py-3 text-center bg-brand-blue text-black font-heading text-xs font-black tracking-widest brutalist-border border-black rounded hover:bg-brand-hover hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:-translate-x-[2px] hover:-translate-y-[2px] transition-all cursor-pointer"
                  >
                    BOOK SESSION
                  </ReserveButton>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
