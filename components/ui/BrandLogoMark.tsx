"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { cn } from "@/lib/cn";
import { INTRO_LOGO_LAYOUT_ID } from "@/components/layout/IntroProvider";
import { firmContent } from "@/lib/content/siteContent";

type BrandLogoMarkProps = {
  className?: string;
  imageClassName?: string;
  priority?: boolean;
  layout?: boolean;
};

/** Shared firm logo mark used by the intro splash and home hero. */
export function BrandLogoMark({
  className,
  imageClassName,
  priority = false,
  layout = false,
}: BrandLogoMarkProps) {
  return (
    <motion.div
      layoutId={layout ? INTRO_LOGO_LAYOUT_ID : undefined}
      className={cn("inline-flex items-center", className)}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
    >
      <Image
        src="/images/brand/logo-ceballos-gonzalez.png"
        alt={firmContent.name}
        width={631}
        height={144}
        priority={priority}
        className={cn("h-auto w-auto", imageClassName)}
      />
    </motion.div>
  );
}
