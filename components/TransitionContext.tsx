"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { useRouter, usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Dumbbell } from "lucide-react";

interface TransitionContextType {
  triggerUnfold: (href: string) => void;
  isUnfolding: boolean;
}

const TransitionContext = createContext<TransitionContextType>({
  triggerUnfold: () => {},
  isUnfolding: false,
});

export const useUnfoldTransition = () => useContext(TransitionContext);

export function UnfoldTransitionProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [isUnfolding, setIsUnfolding] = useState(false);
  const [targetHref, setTargetHref] = useState<string | null>(null);

  // Trigger unfold transition
  const triggerUnfold = useCallback(
    (href: string) => {
      // If already on the same page, do nothing
      if (pathname === href) return;

      setIsUnfolding(true);
      setTargetHref(href);

      // Preload route and navigate after unfold shutter closes
      try {
        router.prefetch(href);
      } catch {
        // Prefetch is best-effort
      }

      setTimeout(() => {
        router.push(href);
      }, 450);
    },
    [pathname, router]
  );

  // When pathname changes to target, smoothly open curtains
  useEffect(() => {
    if (isUnfolding) {
      const timer = setTimeout(() => {
        setIsUnfolding(false);
        setTargetHref(null);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [pathname]);

  // Fallback safety timeout so overlay never gets stuck
  useEffect(() => {
    if (isUnfolding) {
      const safetyTimer = setTimeout(() => {
        setIsUnfolding(false);
      }, 2000);
      return () => clearTimeout(safetyTimer);
    }
  }, [isUnfolding]);

  return (
    <TransitionContext.Provider value={{ triggerUnfold, isUnfolding }}>
      {children}

      {/* Brutalist 3D Unfolding Shutter Overlay */}
      <AnimatePresence mode="wait">
        {isUnfolding && (
          <div className="fixed inset-0 z-[9999] pointer-events-auto flex flex-col justify-between overflow-hidden perspective-[1200px]">
            {/* Top Shutter Panel */}
            <motion.div
              initial={{ scaleY: 0, originY: 0 }}
              animate={{ scaleY: 1 }}
              exit={{ scaleY: 0, originY: 0 }}
              transition={{ duration: 0.42, ease: [0.65, 0, 0.35, 1] }}
              className="w-full h-1/2 bg-[#000000] border-b-2 border-brand-blue flex items-end justify-center pb-4 sm:pb-6 relative overflow-hidden"
            >
              {/* Background decorative grid pattern */}
              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#EFF2FF_1px,transparent_1px)] [background-size:16px_16px]" />
              
              <div className="flex items-center gap-2 px-4 py-1.5 rounded bg-brand-blue text-black font-heading text-xs font-black tracking-widest uppercase">
                <Sparkles className="w-3.5 h-3.5 text-black animate-spin" />
                PRIMAL PROTOCOL // SPOT ACCESS
              </div>
            </motion.div>

            {/* Middle Unfolding Banner Crease */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.25, delay: 0.15 }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-[92%] max-w-lg bg-white brutalist-border border-2 border-black p-6 sm:p-8 shadow-[10px_10px_0px_0px_#7B8EFF] text-center"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded bg-brand-bg brutalist-border border-black mb-3">
                <Dumbbell className="w-6 h-6 text-black animate-pulse" />
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl font-black uppercase tracking-tight text-black">
                UNFOLDING SPOT
              </h2>
              <div className="mt-3 flex items-center justify-center gap-2 text-xs font-heading font-bold text-zinc-600 uppercase tracking-wider">
                <span>PREPARING TRAINING ARENA</span>
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-brand-blue animate-ping" />
              </div>

              {/* Animated brutalist progress bar */}
              <div className="mt-4 w-full h-2 bg-brand-bg brutalist-border border-black overflow-hidden relative">
                <motion.div
                  initial={{ x: "-100%" }}
                  animate={{ x: "100%" }}
                  transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
                  className="w-1/2 h-full bg-brand-blue"
                />
              </div>
            </motion.div>

            {/* Bottom Shutter Panel */}
            <motion.div
              initial={{ scaleY: 0, originY: 1 }}
              animate={{ scaleY: 1 }}
              exit={{ scaleY: 0, originY: 1 }}
              transition={{ duration: 0.42, ease: [0.65, 0, 0.35, 1] }}
              className="w-full h-1/2 bg-[#000000] border-t-2 border-brand-blue flex items-start justify-center pt-4 sm:pt-6 relative overflow-hidden"
            >
              {/* Background decorative grid pattern */}
              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#EFF2FF_1px,transparent_1px)] [background-size:16px_16px]" />

              <span className="font-heading text-[10px] sm:text-xs font-bold tracking-widest text-zinc-400 uppercase">
                ATHLETIC PERFORMANCE // RESULTS-DRIVEN
              </span>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </TransitionContext.Provider>
  );
}
