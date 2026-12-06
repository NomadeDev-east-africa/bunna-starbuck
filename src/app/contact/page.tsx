import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/motion/primitives";
import { ContactForm } from "./ContactForm";
import { whatsappLink, WHATSAPP_DISPLAY } from "@/lib/site";
import { WhatsAppIcon } from "@/components/layout/WhatsAppIcon";
import { PinIcon } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contactez Bunna House : commandes, événements, partenariats.",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-paper">
        <Reveal className="mx-auto max-w-3xl px-6 py-14 text-center md:py-16">
          <h1 className="text-[clamp(2rem,4vw,2.75rem)] font-bold tracking-[-0.02em] text-house">Parlons café.</h1>
          <p className="mt-4 text-lg leading-relaxed text-ink-soft">
            Une commande, un événement, un partenariat ? Écrivez-nous, nous répondons sous un jour ouvré.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto grid max-w-[1100px] gap-10 px-4 py-12 md:grid-cols-[1fr_1.3fr] md:gap-16 md:px-10 md:py-16">
        <Reveal className="space-y-4">
          <a
            href={whatsappLink("Bonjour Bunna House, ")}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-4 rounded-xl border border-line bg-white p-5 shadow-[0_2px_8px_rgba(0,0,0,0.06)] transition-shadow hover:shadow-[var(--shadow-float)]"
          >
            <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-whatsapp text-ink">
              <WhatsAppIcon className="size-6" />
            </span>
            <span>
              <span className="block font-semibold text-ink">Le plus rapide : WhatsApp</span>
              <span className="text-sm text-ink-soft">{WHATSAPP_DISPLAY}</span>
            </span>
          </a>
          <Link
            href="/maisons"
            className="flex items-center gap-4 rounded-xl border border-line bg-white p-5 shadow-[0_2px_8px_rgba(0,0,0,0.06)] transition-shadow hover:shadow-[var(--shadow-float)]"
          >
            <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-gold text-ink">
              <PinIcon className="size-6" />
            </span>
            <span>
              <span className="block font-semibold text-ink">Nos maisons</span>
              <span className="text-sm text-ink-soft">Bunna House Venise, Djibouti</span>
            </span>
          </Link>
          <div className="rounded-xl bg-paper p-5">
            <p className="font-semibold text-ink">Horaires du service client</p>
            <p className="mt-1 text-ink-soft">Du lundi au vendredi, 9 h – 18 h</p>
            {/* TODO client : adresses des 6 maisons, téléphone / WhatsApp, carte */}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="text-2xl font-semibold text-ink">Envoyer un message</h2>
          <p className="mt-1 text-sm text-ink-soft">* champ obligatoire</p>
          <ContactForm />
        </Reveal>
      </section>
    </>
  );
}
