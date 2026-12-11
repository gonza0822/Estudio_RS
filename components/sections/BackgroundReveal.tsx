import { Reveal } from "@/components/ui/Reveal";

type BackgroundRevealProps = {
  line: string;
};

/** Dark contrast band that breaks up the homepage sections. */
export function BackgroundReveal({ line }: BackgroundRevealProps) {
  return (
    <section className="relative bg-ink px-6 py-14 md:py-20">
      <Reveal>
        <p className="mx-auto max-w-2xl text-center font-serif text-xl font-medium tracking-tight text-cream md:text-2xl">
          {line}
        </p>
      </Reveal>
    </section>
  );
}
