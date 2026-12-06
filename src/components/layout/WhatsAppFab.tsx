"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import * as m from "motion/react-m";
import { AnimatePresence, useMotionValueEvent, useScroll } from "motion/react";
import { spring } from "@/lib/motion";
import { whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./WhatsAppIcon";

/* Pages de la carte : elles ont déjà la barre de commande en bas d'écran */
const WITH_ORDER_BAR = ["/cafes", "/boulangerie", "/cuisine"];

/* Bouton flottant « pilule » : apparaît après le premier écran */
export function WhatsAppFab() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setVisible(y > 480));

  if (WITH_ORDER_BAR.some((p) => pathname.startsWith(p))) return null;

  return (
    <AnimatePresence>
      {visible && (
        <m.a
          href={whatsappLink("Bonjour Bunna House, ")}
          target="_blank"
          rel="noreferrer"
          className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5 rounded-full bg-whatsapp py-3.5 pl-4 pr-5 text-base font-semibold text-ink shadow-[var(--shadow-float)] md:bottom-8 md:right-8"
          initial={{ opacity: 0, scale: 0.7, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.7, y: 16 }}
          transition={spring.soft}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96, transition: spring.press }}
        >
          <WhatsAppIcon className="size-6" />
          Commander
        </m.a>
      )}
    </AnimatePresence>
  );
}
