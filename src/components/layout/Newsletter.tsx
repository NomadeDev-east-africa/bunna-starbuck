"use client";

import { useState } from "react";
import * as m from "motion/react-m";
import { AnimatePresence } from "motion/react";
import { duration, ease } from "@/lib/motion";
import { pillClass } from "@/components/ui/Pill";
import { CheckIcon } from "@/components/ui/icons";

export function Newsletter() {
  const [sent, setSent] = useState(false);

  return (
    <form
      className="mt-5 max-w-md"
      onSubmit={(e) => {
        e.preventDefault();
        // TODO : enregistrer l'adresse dans la base de données du projet
        setSent(true);
      }}
    >
      <AnimatePresence mode="wait" initial={false}>
        {sent ? (
          <m.p
            key="ok"
            className="flex items-center gap-2 py-3 font-semibold text-house"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: duration.base, ease: ease.brew }}
          >
            <CheckIcon className="size-5 text-gold-deep" />
            Merci, à très vite.
          </m.p>
        ) : (
          <m.div
            key="form"
            className="flex gap-3"
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: duration.micro, ease: ease.brew }}
          >
            <label htmlFor="nl-email" className="sr-only">Adresse e-mail</label>
            <input
              id="nl-email"
              type="email"
              required
              placeholder="votre@email.com"
              className="min-w-0 flex-1 rounded-md border border-ink/30 px-4 py-2.5 text-ink placeholder:text-ink-soft/70 focus:border-house focus:outline-none focus:ring-1 focus:ring-house"
            />
            <button type="submit" className={pillClass("solid", "md")}>
              S&apos;inscrire
            </button>
          </m.div>
        )}
      </AnimatePresence>
    </form>
  );
}
