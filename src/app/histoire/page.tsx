import type { Metadata } from "next";
import { ContentBlock } from "@/components/blocks/ContentBlock";
import { Clients, Stats } from "@/components/blocks/Sections";
import { Reveal, RevealItem, Stagger } from "@/components/motion/primitives";
import { PILLARS } from "@/data/content";

export const metadata: Metadata = {
  title: "Notre histoire",
  description: "Depuis 2013, Bunna House réunit café de spécialité, boulangerie et convivialité à Djibouti.",
};

export default function HistoirePage() {
  return (
    <div className="flex flex-col gap-8 pt-8">
      <ContentBlock
        size="lg"
        priority
        headingLevel="h1"
        tone="house"
        image="/images/salle.jpg"
        imageAlt="Salle Bunna House avec baristas au comptoir"
        eyebrow="Depuis 2013"
        title="Une maison, puis six."
        text="Bunna veut dire « café » en amharique. Tout a commencé en 2013 avec une première maison à Djibouti."
      />

      <section className="mx-auto max-w-3xl px-6 py-8 text-center md:py-12">
        <Reveal>
          <h2 className="text-[1.75rem] font-semibold text-house">Café. Boulangerie. Gens.</h2>
          <p className="mt-6 text-lg leading-[1.8] text-ink">
            En 2013, Bunna House ouvre sa première maison à Djibouti avec une idée simple : servir un café
            d&apos;exception, venu des terres où il est né, accompagné de pains et de viennoiseries faits sur place.
          </p>
          <p className="mt-4 text-lg leading-[1.8] text-ink">
            Avec les années, la maison a grandi jusqu&apos;à six adresses, un atelier de torréfaction et un fournil.
            L&apos;exigence, elle, n&apos;a pas changé.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto w-full max-w-[1440px] px-4 md:px-10">
        <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((p, i) => (
            <RevealItem key={p.title} className="rounded-xl bg-paper p-7">
              <span className="flex size-10 items-center justify-center rounded-full bg-gold font-bold text-ink">{i + 1}</span>
              <h3 className="mt-5 text-xl font-semibold text-house">{p.title}</h3>
              <p className="mt-2 leading-relaxed text-ink-soft">{p.text}</p>
            </RevealItem>
          ))}
        </Stagger>
      </section>

      <ContentBlock
        tone="cream"
        imageSide="right"
        image="/images/maisons/venise-comptoir.jpg"
        imageAlt="Comptoir café de Bunna House Venise"
        title="Un atelier de torréfaction à Djibouti."
        text="Sourcé en direct auprès de fermes éthiopiennes, chaque café est torréfié en petits lots pour révéler le caractère propre à son origine."
        ctas={[{ href: "/cafes", label: "Nos cafés" }]}
      />
      <ContentBlock
        tone="gold"
        image="/images/studio/cappuccino.jpg"
        imageAlt="Cappuccino Bunna House servi en salle"
        title="Des maisons pensées pour se retrouver."
        text="Des équipes formées avec soin, une carte simple et généreuse, du petit-déjeuner au dîner."
        ctas={[{ href: "/maisons", label: "Nos maisons" }]}
      />

      <Clients />
      <Stats tone="paper" />
    </div>
  );
}
