"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import { useIntro } from "@/components/layout/IntroProvider";
import { BrandLogoMark } from "@/components/ui/BrandLogoMark";

const HOLD_MS = 2000;

/** Full-screen logo intro that hands the mark off to the home hero. */
export function IntroSplash() {
  const { showSplash, isBlocking, completeIntro } = useIntro();

  useEffect(() => {
    if (!showSplash) return;

    document.body.style.overflow = "hidden";
    const handoffTimer = window.setTimeout(() => {
      completeIntro();
    }, HOLD_MS);

    return () => {
      window.clearTimeout(handoffTimer);
      document.body.style.overflow = "";
    };
  }, [showSplash, completeIntro]);

  useEffect(() => {
    if (!isBlocking) {
      document.body.style.overflow = "";
    }
  }, [isBlocking]);

  return (
    <>
      <AnimatePresence>
        {isBlocking ? (
          <motion.div
            key="intro-overlay"
            className="pointer-events-none fixed inset-0 z-[100] bg-surface"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
          />
        ) : null}
      </AnimatePresence>

      {showSplash ? (
        <div
          className="pointer-events-none fixed inset-0 z-[110] flex items-center justify-center"
          aria-hidden="true"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <BrandLogoMark
              layout
              priority
              imageClassName="h-14 w-auto sm:h-16 md:h-20"
            />
          </motion.div>
        </div>
      ) : null}
    </>
  );
}
