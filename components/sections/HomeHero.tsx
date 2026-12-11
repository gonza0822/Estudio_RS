"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useIntro } from "@/components/layout/IntroProvider";
import { BrandLogoMark } from "@/components/ui/BrandLogoMark";
import { Container } from "@/components/ui/Container";
import { firmContent } from "@/lib/content/siteContent";

const heroTextParent = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

const heroTextItem = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  },
};

/** Home banner with the brand logo settled from the intro animation. */
export function HomeHero() {
  const reduceMotion = useReducedMotion();
  const { isReady, showSplash } = useIntro();
  const showLogo = isReady || reduceMotion;
  const revealCopy = isReady && !showSplash;

  return (
    <section className="relative flex min-h-[28rem] items-center bg-cream md:min-h-[32rem] lg:min-h-[36rem]">
      <Container className="relative z-10 pt-28 pb-14 text-center md:pt-32 md:pb-20">
        <div className="mx-auto flex max-w-3xl flex-col items-center">
          <div className="flex min-h-16 w-full items-center justify-center sm:min-h-20 md:min-h-28">
            {showLogo ? (
              <BrandLogoMark
                layout
                priority
                imageClassName="h-16 w-auto sm:h-20 md:h-28"
              />
            ) : (
              <div
                className="h-16 w-[min(80vw,20rem)] sm:h-20 md:h-28 md:w-[28rem]"
                aria-hidden="true"
              />
            )}
          </div>

          <h1 className="sr-only">{firmContent.name}</h1>

          <motion.div
            className="mt-8 w-full"
            initial={reduceMotion ? false : "hidden"}
            animate={revealCopy || reduceMotion ? "visible" : "hidden"}
            variants={heroTextParent}
          >
            <motion.p
              variants={heroTextItem}
              className="font-serif text-lg leading-7 text-navy md:text-xl"
            >
              {firmContent.slogan}
            </motion.p>
            <motion.p
              variants={heroTextItem}
              className="mx-auto mt-3 max-w-xl text-pretty text-base leading-7 text-ink-muted"
            >
              {firmContent.longDescription}
            </motion.p>
            <motion.div
              variants={heroTextItem}
              className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row"
            >
              <Link
                href="/contacto"
                className="inline-flex items-center justify-center rounded-full bg-navy px-6 py-3 text-sm font-semibold text-cream transition-colors duration-200 hover:bg-navy-soft"
              >
                Escribinos
              </Link>
              <Link
                href="/areas-de-practica"
                className="inline-flex items-center justify-center rounded-full border border-border-soft bg-surface px-6 py-3 text-sm font-semibold text-navy transition-colors duration-200 hover:border-navy/30 hover:bg-beige"
              >
                Cómo podemos ayudarte
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
