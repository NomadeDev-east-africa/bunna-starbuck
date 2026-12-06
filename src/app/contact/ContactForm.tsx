"use client";

import { useState } from "react";
import * as m from "motion/react-m";
import { AnimatePresence } from "motion/react";
import { duration, ease } from "@/lib/motion";
import { pillClass } from "@/components/ui/Pill";
import { CheckIcon } from "@/components/ui/icons";

const FIELDS = [
  { id: "name", label: "Nom", type: "text", autoComplete: "name" },
  { id: "email", label: "E-mail", type: "email", autoComplete: "email" },
];

/* Champ à libellé flottant : le libellé se loge dans la bordure quand on écrit */
const fieldCls =
  "peer w-full rounded-md border border-ink/30 bg-white px-4 pb-2.5 pt-6 text-lg text-ink placeholder-transparent focus:border-house focus:outline-none focus:ring-1 focus:ring-house";
const labelCls =
  "pointer-events-none absolute left-4 top-2 text-xs font-semibold text-ink-soft transition-all duration-200 peer-placeholder-shown:top-4 peer-placeholder-shown:text-lg peer-placeholder-shown:font-normal peer-focus:top-2 peer-focus:text-xs peer-focus:font-semibold peer-focus:text-house";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  return (
    <AnimatePresence mode="wait" initial={false}>
      {sent ? (
        <m.div
          key="ok"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: duration.reveal, ease: ease.brew }}
          className="mt-6 rounded-xl bg-gold-light p-8"
        >
          <span className="flex size-12 items-center justify-center rounded-full bg-gold text-ink">
            <CheckIcon className="size-6" />
          </span>
          <p className="mt-4 text-2xl font-semibold text-house">Merci.</p>
          <p className="mt-2 text-ink">Votre message est bien parti. Nous revenons vers vous très vite.</p>
        </m.div>
      ) : (
        <m.form
          key="form"
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: duration.base, ease: ease.brew }}
          className="mt-6 space-y-5"
          onSubmit={(e) => {
            e.preventDefault();
            // TODO : enregistrer le message dans la base de données du projet
            setSent(true);
          }}
        >
          {FIELDS.map((f) => (
            <div key={f.id} className="relative">
              <input id={f.id} name={f.id} type={f.type} required autoComplete={f.autoComplete} placeholder={f.label} className={fieldCls} />
              <label htmlFor={f.id} className={labelCls}>
                * {f.label}
              </label>
            </div>
          ))}
          <div className="relative">
            <textarea id="message" name="message" required rows={5} placeholder="Message" className={`${fieldCls} resize-none`} />
            <label htmlFor="message" className={labelCls}>
              * Message
            </label>
          </div>
          <div className="flex justify-end">
            <button type="submit" className={`${pillClass("gold", "lg")} font-bold`}>
              Envoyer le message
            </button>
          </div>
        </m.form>
      )}
    </AnimatePresence>
  );
}
