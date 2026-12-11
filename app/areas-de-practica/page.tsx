import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  buildPageMetadata,
  firmContent,
  practiceAreasContent,
} from "@/lib/content/siteContent";
import { cn } from "@/lib/cn";

export const metadata: Metadata = buildPageMetadata(
  `${firmContent.name} | Áreas de práctica`,
  practiceAreasContent.intro,
  "/areas-de-practica",
);

/** Shows the full set of legal services offered by the firm. */
export default function AreasDePracticaPage() {
  return (
    <section className="relative z-10 min-h-full bg-surface py-16 md:py-20">
      <Container>
        <Reveal>
          <SectionHeading
            title="Áreas de práctica"
            description={practiceAreasContent.intro}
            descriptionClassName="text-justify"
          />
        </Reveal>
        <div className="mx-auto mt-12 grid max-w-5xl gap-6">
          {practiceAreasContent.areas.map((area, index) => {
            const imageOnLeft = index % 2 === 0;

            return (
              <Reveal key={area.title} delay={(index % 2) * 0.08}>
                <article className="overflow-hidden rounded-2xl bg-navy md:grid md:min-h-[18rem] md:grid-cols-2">
                  <div
                    className={cn(
                      "relative min-h-[12rem] md:min-h-full",
                      imageOnLeft ? "md:order-1" : "md:order-2",
                    )}
                  >
                    <Image
                      src={area.imageSrc}
                      alt={area.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 40vw"
                      className="object-cover"
                    />
                    <div
                      className={cn(
                        "absolute inset-0",
                        imageOnLeft
                          ? "bg-gradient-to-r from-transparent via-navy/30 to-navy"
                          : "bg-gradient-to-l from-transparent via-navy/30 to-navy",
                      )}
                      aria-hidden="true"
                    />
                  </div>
                  <div
                    className={cn(
                      "flex flex-col justify-center p-6 md:p-8",
                      imageOnLeft ? "md:order-2" : "md:order-1",
                    )}
                  >
                    <h2 className="font-serif text-xl font-semibold text-cream">{area.title}</h2>
                    <div className="mt-3 space-y-4 text-pretty text-sm leading-7 text-cream/85">
                      {area.paragraphs.map((paragraph, paragraphIndex) => (
                        <div key={`${area.title}-${paragraphIndex}`} className="space-y-3">
                          <p>{paragraph}</p>
                          {"bullets" in area &&
                          area.bullets &&
                          paragraphIndex === 0 ? (
                            <ul className="list-disc space-y-2 pl-5">
                              {area.bullets.map((bullet) => (
                                <li key={bullet}>{bullet}</li>
                              ))}
                            </ul>
                          ) : null}
                        </div>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
