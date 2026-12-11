"use client";

import { LayoutGroup, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

export const INTRO_SESSION_KEY = "estudio-sr-intro-seen";
export const INTRO_LOGO_LAYOUT_ID = "intro-brand-logo";

type IntroPhase = "boot" | "splash" | "ready";

type IntroContextValue = {
  phase: IntroPhase;
  isReady: boolean;
  showSplash: boolean;
  isBlocking: boolean;
  completeIntro: () => void;
};

const IntroContext = createContext<IntroContextValue | null>(null);

/** Reads whether this browser session already finished the home intro. */
function hasSeenIntro() {
  try {
    return sessionStorage.getItem(INTRO_SESSION_KEY) === "1";
  } catch {
    return false;
  }
}

/** Marks the home intro as completed for this browser session. */
function markIntroSeen() {
  try {
    sessionStorage.setItem(INTRO_SESSION_KEY, "1");
  } catch {
    // Ignore storage failures; intro may replay on next visit.
  }
}

/** Shares intro phase so the splash logo can settle into the home hero. */
export function IntroProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [phase, setPhase] = useState<IntroPhase>("boot");
  const isHome = pathname === "/";

  useEffect(() => {
    if (!isHome || reduceMotion || hasSeenIntro()) {
      setPhase("ready");
      return;
    }

    setPhase("splash");
  }, [isHome, reduceMotion]);

  const completeIntro = useCallback(() => {
    markIntroSeen();
    setPhase("ready");
  }, []);

  const value = useMemo<IntroContextValue>(
    () => ({
      phase,
      isReady: phase === "ready",
      showSplash: phase === "splash",
      isBlocking: phase === "splash",
      completeIntro,
    }),
    [phase, completeIntro],
  );

  return (
    <IntroContext.Provider value={value}>
      <LayoutGroup id="intro-logo-group">{children}</LayoutGroup>
    </IntroContext.Provider>
  );
}

/** Accesses the shared intro phase from splash and hero. */
export function useIntro() {
  const context = useContext(IntroContext);

  if (!context) {
    throw new Error("useIntro must be used within IntroProvider");
  }

  return context;
}
