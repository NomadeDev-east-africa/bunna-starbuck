"use client";

import { useState } from "react";
import * as m from "motion/react-m";
import { AnimatePresence } from "motion/react";
import { GRINDS, type Product, type Weight } from "@/lib/catalog";
import { whatsappLink } from "@/lib/site";
import { duration, ease, spring } from "@/lib/motion";
import { BagSizeIcon, CheckIcon, MinusIcon, PlusIcon } from "@/components/ui/icons";
import { WhatsAppIcon } from "@/components/layout/WhatsAppIcon";

const fdj = (n: number) => `${n.toLocaleString("fr-FR")} Fdj`;
const ICON_SIZES = ["h-7", "h-9", "h-11"];

/* Titre de rubrique souligné d'un filet jaune clair */
function Heading({ children }: { children: React.ReactNode }) {
  return <h2 className="border-b-2 border-gold-light pb-3 text-2xl font-semibold text-ink">{children}</h2>;
}

export function ProductOrder({ product, weights }: { product: Product; weights: Weight[] }) {
  const [weight, setWeight] = useState(weights[0]);
  const [grind, setGrind] = useState<string>(GRINDS[0]);
  const [qty, setQty] = useState(1);

  const total = weight.price ? weight.price * qty : undefined;
  const message =
    `Bonjour Bunna House, je souhaite commander :\n` +
    `• ${qty} × ${product.name} — ${weight.label}, ${grind.toLowerCase()}` +
    (total ? ` (${fdj(total)})` : "") +
    `\nMerci de me confirmer la disponibilité et la livraison.`;

  return (
    <>
      <div className="grid gap-12 md:grid-cols-2 md:gap-16">
        {/* Format */}
        <div>
          <Heading>Format</Heading>
          <div className="mt-8 flex justify-center gap-6 sm:gap-10" role="radiogroup" aria-label="Format">
            {weights.map((w, i) => {
              const active = w.label === weight.label;
              return (
                <button
                  key={w.label}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setWeight(w)}
                  className="group flex flex-col items-center"
                >
                  <span className="relative flex size-16 items-end justify-center pb-2.5">
                    {active && (
                      <m.span
                        layoutId="format-ring"
                        className="absolute inset-0 rounded-full bg-gold-light ring-2 ring-gold-deep"
                        transition={spring.soft}
                      />
                    )}
                    <BagSizeIcon
                      className={`relative ${ICON_SIZES[i] ?? "h-11"} transition-colors ${
                        active ? "text-house" : "text-ink-soft group-hover:text-ink"
                      }`}
                    />
                  </span>
                  <span className={`mt-2 font-semibold ${active ? "text-ink" : "text-ink-soft"}`}>{w.label}</span>
                  <span className="text-sm text-ink-soft">{w.price ? fdj(w.price) : "Sur devis"}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-10">
            <p className="font-semibold text-ink">Quantité</p>
            <div className="mt-3 flex items-center justify-between rounded-md border border-ink/25 px-4 py-3">
              <span className="text-ink-soft">Sachets</span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  aria-label="Retirer un sachet"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="text-gold-deep transition-colors hover:text-house disabled:opacity-30"
                  disabled={qty <= 1}
                >
                  <MinusIcon className="size-7" />
                </button>
                <span className="w-6 text-center text-lg font-semibold tabular-nums" aria-live="polite">
                  {qty}
                </span>
                <button
                  type="button"
                  aria-label="Ajouter un sachet"
                  onClick={() => setQty((q) => Math.min(20, q + 1))}
                  className="text-gold-deep transition-colors hover:text-house"
                >
                  <PlusIcon className="size-7" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mouture + total */}
        <div>
          <Heading>Mouture</Heading>
          <div className="mt-8 space-y-3" role="radiogroup" aria-label="Mouture">
            {GRINDS.map((g) => {
              const active = g === grind;
              return (
                <button
                  key={g}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setGrind(g)}
                  className={`flex w-full items-center justify-between rounded-md border px-4 py-3.5 text-left text-lg transition-colors ${
                    active ? "border-house bg-paper text-ink" : "border-ink/25 text-ink-soft hover:border-ink/50"
                  }`}
                >
                  {g}
                  <span
                    className={`flex size-6 items-center justify-center rounded-full border ${
                      active ? "border-house bg-house text-white" : "border-ink/30"
                    }`}
                  >
                    {active && <CheckIcon className="size-4" />}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-10 flex items-end justify-between border-t border-line pt-6">
            <div>
              <p className="font-semibold text-ink">Total</p>
              {!total && <p className="mt-1 text-sm text-ink-soft">Prix de ce format confirmé sur WhatsApp</p>}
            </div>
            <div className="h-10 overflow-hidden">
              <AnimatePresence mode="popLayout" initial={false}>
                <m.p
                  key={`${weight.label}-${qty}`}
                  className="text-3xl font-bold text-house"
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  exit={{ y: "-100%", opacity: 0 }}
                  transition={{ duration: duration.base, ease: ease.brew }}
                >
                  {total ? fdj(total) : "Sur devis"}
                </m.p>
              </AnimatePresence>
            </div>
          </div>
          <p className="mt-4 text-sm text-ink-soft">
            Votre commande s&apos;ouvre dans WhatsApp, déjà rédigée. La boutique vous confirme la disponibilité et la livraison.
          </p>
        </div>
      </div>

      {/* Bouton flottant « Commander », au-dessus de la barre de commande */}
      <m.a
        href={whatsappLink(message)}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-[88px] right-4 z-40 flex items-center gap-2.5 rounded-full bg-gold px-6 py-4 text-lg font-bold text-ink shadow-[var(--shadow-float)] md:bottom-[112px] md:right-10"
        initial={{ opacity: 0, y: 24, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ ...spring.soft, delay: 0.4 }}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96, transition: spring.press }}
      >
        <WhatsAppIcon className="size-6" />
        Commander
      </m.a>
    </>
  );
}
