import Image from "next/image";
import { cn } from "@/lib/cn";
import { firmContent } from "@/lib/content/siteContent";

type FirmLogoProps = {
  className?: string;
  priority?: boolean;
  /** `light` inverts the navy mark for dark backgrounds. */
  variant?: "light" | "dark";
};

/** Renders the firm logo mark for header and footer. */
export function FirmLogo({
  className,
  priority = false,
  variant = "dark",
}: FirmLogoProps) {
  return (
    <span className={cn("inline-flex items-center", className)}>
      <Image
        src="/images/brand/logo-ceballos-gonzalez.png"
        alt={firmContent.name}
        width={631}
        height={144}
        className={cn(
          "h-12 w-auto md:h-14",
          variant === "light" && "brightness-0 invert",
        )}
        priority={priority}
      />
    </span>
  );
}
