import type { Metadata } from "next";
import Image from "next/image";
import { getBranches } from "@/lib/catalog";
import { ContentBlock } from "@/components/blocks/ContentBlock";
import { Reveal } from "@/components/motion/primitives";
import { pillClass } from "@/components/ui/Pill";
import { PinIcon } from "@/components/ui/icons";
import { WhatsAppIcon } from "@/components/layout/WhatsAppIcon";
import { whatsappLink, WHATSAPP_DISPLAY } from "@/lib/site";
import { BranchViewer } from "./BranchViewer";

export const metadata: Metadata = {
  title: "Nos maisons",
  description: "Les maisons Bunna House à Djibouti : café, boulangerie et restaurant.",
};

export default async function MaisonsPage() {
  const branches = await getBranches();
  const [first] = branches;

  return (
    <>
      <section className="mx-auto grid max-w-[1440px] gap-6 px-4 py-8 md:px-10 md:py-10 lg:grid-cols-[420px_minmax(0,1fr)]">
        {/* Liste des maisons */}
        <div>
          <Reveal>
            <h1 className="text-[1.75rem] font-bold text-ink md:text-[2rem]">Trouver une maison</h1>
            <p className="mt-2 text-ink-soft">
              Café, boulangerie et restaurant : chaque maison Bunna House vous accueille du petit-déjeuner au dîner.
            </p>
          </Reveal>

          <ul className="mt-6 space-y-4">
            {branches.map((b) => (
              <Reveal as="li" key={b.slug}>
                <article id={b.slug} className="scroll-mt-32 rounded-xl border-2 border-gold-deep bg-white p-5 shadow-[0_2px_8px_rgba(0,0,0,0.06)]">
                  <div className="flex gap-4">
                    <div className="relative size-20 shrink-0 overflow-hidden rounded-lg">
                      <Image src={b.cover} alt="" fill sizes="80px" className="object-cover" />
                    </div>
                    <div className="min-w-0">
                      <h2 className="text-lg font-semibold leading-snug text-ink">{b.name}</h2>
                      <p className="mt-1 flex items-center gap-1 text-sm text-ink-soft">
                        <PinIcon className="size-4 shrink-0" />
                        {b.address ?? b.city}
                      </p>
                      {b.hours && <p className="mt-1 text-sm text-ink-soft">{b.hours}</p>}
                    </div>
                  </div>
                  <p className="mt-4 leading-relaxed text-ink">{b.tagline}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {b.features.map((f) => (
                      <li key={f} className="rounded-full bg-paper px-3 py-1 text-sm text-ink">
                        {f}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <a
                      href={whatsappLink(`Bonjour ${b.name}, `, b.whatsapp)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-4 py-2 text-sm font-semibold text-ink transition-opacity hover:opacity-90"
                    >
                      <WhatsAppIcon className="size-4" />
                      {b.whatsappDisplay ?? WHATSAPP_DISPLAY}
                    </a>
                    {b.phone && (
                      <a href={`tel:${b.phone.replace(/\s/g, "")}`} className={pillClass("outline", "sm")}>
                        Appeler
                      </a>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
            {/* TODO client : les cinq autres maisons (nom, adresse, horaires, téléphone, photos) */}
            <Reveal as="li">
              <div className="rounded-xl border border-dashed border-ink/25 bg-paper p-5 text-ink-soft">
                <p className="font-semibold text-ink">Les autres maisons Bunna House</p>
                <p className="mt-1 text-sm leading-relaxed">
                  Elles seront présentées ici prochainement. En attendant, écrivez-nous pour connaître la maison la plus proche.
                </p>
              </div>
            </Reveal>
          </ul>
        </div>

        {/* Visuel de la maison sélectionnée (à la place d'une carte) */}
        <div className="min-w-0 lg:sticky lg:top-[123px] lg:h-[calc(100svh-150px)]">
          <BranchViewer images={[{ src: first.cover, alt: `${first.name}, façade illuminée la nuit` }, ...first.gallery]} />
        </div>
      </section>

      <div className="pb-8">
        <ContentBlock
          tone="house"
          image="/images/maisons/venise-terrasse.jpg"
          imageAlt="Terrasse avec parasols Bunna House"
          title="Une question sur une maison, une réservation de groupe ?"
          text="Écrivez-nous : nous répondons sous un jour ouvré, et encore plus vite sur WhatsApp."
          ctas={[
            { href: "/contact", label: "Nous écrire" },
            { href: whatsappLink("Bonjour Bunna House, "), label: "WhatsApp", external: true },
          ]}
        />
      </div>
    </>
  );
}
