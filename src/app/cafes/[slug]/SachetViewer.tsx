"use client";

import { ViewTransition, useState } from "react";
import * as m from "motion/react-m";
import { animate, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import type { Product } from "@/lib/catalog";
import { Sachet } from "@/components/shop/Sachet";

/**
 * Le sachet posé dans un grand cercle (bandeau sombre de la fiche café).
 * Glisser horizontalement le fait tourner ; relâché, il se cale face ou dos.
 */
export function SachetViewer({ product }: { product: Product }) {
  const reduce = useReducedMotion();
  const angle = useMotionValue(0);
  const smooth = useSpring(angle, { stiffness: 120, damping: 20 });
  const [back, setBack] = useState(false);
  const shadow = useTransform(smooth, (a) => 0.7 + 0.3 * Math.abs(Math.cos((a * Math.PI) / 180)));

  const snapTo = (target: number) => {
    setBack(Math.round(target / 180) % 2 !== 0);
    if (reduce) angle.set(target);
    else animate(angle, target, { type: "spring", stiffness: 110, damping: 18 });
  };

  return (
    <div className="flex flex-col items-center">
      <div className="relative flex size-[min(78vw,340px)] items-center justify-center rounded-full bg-gold-light md:size-[min(36vw,380px)]">
        <div className="relative w-[44%] select-none [perspective:1200px]">
          <m.span
            aria-hidden
            className="absolute inset-x-[10%] -bottom-3 h-5 rounded-[50%] bg-house/50 blur-md"
            style={{ scaleX: shadow }}
          />
          <m.div
            className="relative cursor-grab touch-pan-y active:cursor-grabbing"
            animate={reduce ? undefined : { y: [0, -8, 0] }}
            transition={{ duration: 6, ease: "easeInOut", repeat: Infinity }}
            onPan={(_, info) => !reduce && angle.set(angle.get() + info.delta.x * 0.6)}
            onPanEnd={() => snapTo(Math.round(angle.get() / 180) * 180)}
          >
            <m.div className="relative [transform-style:preserve-3d]" style={{ rotateY: smooth }}>
              <ViewTransition name={`sachet-${product.slug}`} share="morph" default="none">
                <div className="[backface-visibility:hidden]">
                  <Sachet product={product} side="front" priority sizes="(min-width: 768px) 170px, 34vw" />
                </div>
              </ViewTransition>
              <div className="absolute inset-0 flex items-center [backface-visibility:hidden] [transform:rotateY(180deg)]">
                <div className="w-full">
                  <Sachet product={product} side="back" sizes="(min-width: 768px) 170px, 34vw" />
                </div>
              </div>
            </m.div>
          </m.div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => snapTo((Math.round(angle.get() / 180) + 1) * 180)}
        className="mt-6 rounded-full border border-white/60 px-4 py-[7px] text-sm font-semibold text-white transition-colors duration-200 hover:bg-white/10"
      >
        {back ? "Voir la face ↺" : "Voir le dos ↻"}
      </button>
    </div>
  );
}
