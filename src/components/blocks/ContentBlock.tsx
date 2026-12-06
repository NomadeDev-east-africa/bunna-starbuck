"use client";

import Image from "next/image";
import * as m from "motion/react-m";
import { duration, ease, distance, viewportOnce } from "@/lib/motion";
import { Pill } from "@/components/ui/Pill";

export type Tone = "cream" | "paper" | "gold" | "house" | "cherry";

const TONES: Record<Tone, { bg: string; title: string; text: string; button: "outline" | "solid" | "white" | "outline-light" }> = {
  cream: { bg: "bg-cream", title: "text-house", text: "text-house/90", button: "outline" },
  paper: { bg: "bg-paper", title: "text-house", text: "text-house/90", button: "outline" },
  gold: { bg: "bg-gold", title: "text-ink", text: "text-ink/90", button: "solid" },
  house: { bg: "bg-house", title: "text-white", text: "text-white/90", button: "white" },
  cherry: { bg: "bg-cherry", title: "text-white", text: "text-white/90", button: "white" },
};

type Cta = { href: string; label: string; external?: boolean };

/**
 * Bloc de contenu 50/50 : une photo pleine hauteur d'un côté, un panneau de couleur de l'autre,
 * texte centré et boutons « pilule ». Sur mobile, la photo passe au-dessus du texte.
 */
export function ContentBlock({
  image,
  imageAlt,
  imageSide = "left",
  imagePosition = "center",
  tone = "cream",
  eyebrow,
  title,
  text,
  ctas = [],
  size = "md",
  priority = false,
  headingLevel = "h2",
}: {
  image: string;
  imageAlt: string;
  imageSide?: "left" | "right";
  imagePosition?: string;
  tone?: Tone;
  eyebrow?: string;
  title: string;
  text?: React.ReactNode;
  ctas?: Cta[];
  size?: "md" | "lg";
  priority?: boolean;
  headingLevel?: "h1" | "h2";
}) {
  const t = TONES[tone];
  const H = headingLevel;
  const tall = size === "lg";

  return (
    <section className={`mx-auto grid w-full max-w-[1440px] overflow-hidden md:grid-cols-2 ${t.bg}`}>
      <div
        className={`relative aspect-[4/3] overflow-hidden md:aspect-auto ${tall ? "md:min-h-[560px]" : "md:min-h-[440px]"} ${
          imageSide === "right" ? "md:order-2" : ""
        }`}
      >
        <m.div
          className="absolute inset-0"
          initial={{ scale: 1.06, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: duration.hero, ease: ease.brew }}
        >
          <Image
            src={image}
            alt={imageAlt}
            fill
            priority={priority}
            sizes="(min-width: 1440px) 720px, (min-width: 768px) 50vw, 100vw"
            className="object-cover"
            style={{ objectPosition: imagePosition }}
          />
        </m.div>
      </div>

      <m.div
        className="flex flex-col items-center justify-center px-6 py-12 text-center md:px-12 md:py-16"
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}
      >
        {[
          eyebrow && (
            <p key="e" className={`text-sm font-semibold uppercase tracking-[0.12em] ${t.text}`}>
              {eyebrow}
            </p>
          ),
          <H
            key="h"
            className={`max-w-[22ch] font-semibold tracking-[-0.01em] ${t.title} ${
              tall ? "mt-3 text-[clamp(1.75rem,3.2vw,2.75rem)] leading-[1.15]" : "mt-2 text-[clamp(1.5rem,2.2vw,1.75rem)] leading-[1.3]"
            }`}
          >
            {title}
          </H>,
          text && (
            <div key="t" className={`mt-5 max-w-[30rem] text-[1.0625rem] leading-[1.75] md:text-lg ${t.text}`}>
              {text}
            </div>
          ),
          ctas.length > 0 && (
            <div key="c" className="mt-7 flex flex-wrap justify-center gap-3">
              {ctas.map((c, i) => (
                <Pill
                  key={c.label}
                  href={c.href}
                  external={c.external}
                  variant={i === 0 ? t.button : tone === "house" || tone === "cherry" ? "outline-light" : "outline"}
                  size={tall ? "lg" : "md"}
                >
                  {c.label}
                </Pill>
              ))}
            </div>
          ),
        ]
          .filter(Boolean)
          .map((node, i) => (
            <m.div
              key={i}
              className="flex flex-col items-center"
              variants={{
                hidden: { opacity: 0, y: distance.sm },
                visible: { opacity: 1, y: 0, transition: { duration: duration.base, ease: ease.brew } },
              }}
            >
              {node}
            </m.div>
          ))}
      </m.div>
    </section>
  );
}

/* Bandeau d'accroche pleine largeur, sous le header de l'accueil */
export function Band({ title, cta }: { title: string; cta: Cta }) {
  return (
    <section className="bg-house text-white">
      <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-center gap-4 px-6 py-6 text-center md:flex-row md:gap-6">
        <h2 className="text-lg font-semibold md:text-xl">{title}</h2>
        <Pill href={cta.href} external={cta.external} variant="outline-light" size="sm" className="!border-2 !px-4 !py-1.5 !text-base">
          {cta.label}
        </Pill>
      </div>
    </section>
  );
}
