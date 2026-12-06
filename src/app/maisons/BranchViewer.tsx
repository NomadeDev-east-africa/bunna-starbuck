"use client";

import { useState } from "react";
import Image from "next/image";
import * as m from "motion/react-m";
import { AnimatePresence } from "motion/react";
import { duration, ease } from "@/lib/motion";

/* Grande photo + vignettes : remplace la carte du « localisateur de maisons » */
export function BranchViewer({ images }: { images: { src: string; alt: string }[] }) {
  const [index, setIndex] = useState(0);
  const current = images[index];

  return (
    <div className="flex h-full flex-col gap-3">
      <div className="relative min-h-[320px] flex-1 overflow-hidden rounded-xl bg-paper md:min-h-[480px]">
        <AnimatePresence initial={false} mode="popLayout">
          <m.div
            key={current.src}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: duration.base, ease: ease.brew }}
          >
            <Image src={current.src} alt={current.alt} fill priority={index === 0} sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" />
          </m.div>
        </AnimatePresence>
        <p className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-sm text-ink backdrop-blur">
          {index + 1} / {images.length}
        </p>
      </div>

      <ul className="no-scrollbar flex gap-2 overflow-x-auto pb-1" aria-label="Photos de la maison">
        {images.map((img, i) => (
          <li key={img.src} className="shrink-0">
            <button
              type="button"
              onClick={() => setIndex(i)}
              aria-label={img.alt}
              aria-current={i === index}
              className={`relative block size-16 overflow-hidden rounded-lg transition md:size-20 ${
                i === index ? "ring-2 ring-gold-deep ring-offset-2" : "opacity-70 hover:opacity-100"
              }`}
            >
              <Image src={img.src} alt="" fill sizes="80px" className="object-cover" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
