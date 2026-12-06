import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatPrice, getProducts, getWeights } from "@/lib/catalog";
import { Reveal, RevealItem, Stagger } from "@/components/motion/primitives";
import { CoffeeCircle } from "@/components/menu/CircleItem";
import { OrderBar } from "@/components/layout/OrderBar";
import { Pill } from "@/components/ui/Pill";
import { SachetViewer } from "./SachetViewer";
import { ProductOrder } from "./ProductOrder";

/* Le contenu arrive dans le même rendu que la navigation : le sachet peut « morpher »
   depuis la carte (voir le skill bunna-house-motion, pattern 12). */
export const instant = false;

export async function generateStaticParams() {
  const coffees = await getProducts("cafe");
  return coffees.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata(props: PageProps<"/cafes/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const coffee = (await getProducts("cafe")).find((c) => c.slug === slug);
  if (!coffee) return {};
  return {
    title: `${coffee.name} — café de spécialité`,
    description: `${coffee.name}, ${coffee.origin}. Café de spécialité torréfié à Djibouti par Bunna House. Commande sur WhatsApp.`,
  };
}

export default async function CoffeePage(props: PageProps<"/cafes/[slug]">) {
  const { slug } = await props.params;
  const coffees = await getProducts("cafe");
  const coffee = coffees.find((c) => c.slug === slug);
  if (!coffee) notFound();
  const others = coffees.filter((c) => c.slug !== slug).slice(0, 3);

  const facts = [
    { k: "Origine", v: coffee.origin?.split(",")[0] },
    { k: "Procédé", v: coffee.process },
    { k: "Torréfaction", v: coffee.roast },
    { k: "Espèce", v: "100 % Arabica" },
  ].filter((f) => f.v);

  return (
    <>
      {/* Fil d'Ariane */}
      <nav aria-label="Fil d'Ariane" className="border-b border-line bg-paper">
        <ol className="mx-auto flex h-12 max-w-[1440px] items-center gap-2 overflow-x-auto whitespace-nowrap px-4 text-sm text-ink-soft md:px-10">
          <li>
            <Link href="/cafes" className="hover:text-ink">Nos cafés</Link>
          </li>
          <li aria-hidden>/</li>
          <li>
            <Link href="/cafes#grains" className="hover:text-ink">Cafés en grains</Link>
          </li>
          <li aria-hidden>/</li>
          <li className="font-semibold text-ink" aria-current="page">{coffee.name}</li>
        </ol>
      </nav>

      {/* Bandeau produit */}
      <section className="bg-house-deep text-white">
        <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-4 py-12 md:grid-cols-2 md:px-10 md:py-14">
          <SachetViewer product={coffee} />
          <Reveal className="text-center md:text-left">
            <p className="text-sm font-semibold uppercase tracking-[0.12em] text-gold">Café de spécialité · Single origin</p>
            <h1 className="mt-3 text-[clamp(2.25rem,4.5vw,3.25rem)] font-bold leading-[1.1] tracking-[-0.02em]">
              {coffee.name}
            </h1>
            <p className="mt-3 text-lg text-white/75">
              {coffee.origin}
              {coffee.process ? ` · ${coffee.process}` : ""}
            </p>
            <p className="mt-5 text-2xl font-semibold">
              {formatPrice(coffee)} <span className="text-base font-normal text-white/70">· 250 g</span>
            </p>
          </Reveal>
        </div>
      </section>

      {/* Options de commande */}
      <section className="mx-auto max-w-[1100px] px-4 py-12 md:px-10 md:py-14">
        <ProductOrder product={coffee} weights={getWeights(coffee)} />
      </section>

      {/* Description et fiche technique */}
      <section className="bg-house text-white">
        <div className="mx-auto grid max-w-[1100px] gap-10 px-4 py-12 md:grid-cols-2 md:px-10 md:py-14">
          <Reveal>
            <span className="inline-block rounded border border-gold px-2 py-0.5 text-sm text-gold">Torréfié à Djibouti</span>
            <p className="mt-4 max-w-md leading-relaxed text-white/85">
              {coffee.description ??
                "Un arabica d'Éthiopie torréfié en petits lots dans notre atelier, pour révéler le caractère propre à son origine."}
            </p>
            {coffee.notes && (
              <>
                <p className="mt-6 font-semibold">Notes de dégustation</p>
                <Stagger as="ul" gap={0.05} className="mt-3 flex flex-wrap gap-2">
                  {coffee.notes.map((n) => (
                    <RevealItem as="li" key={n} className="rounded-full border border-white/40 px-3 py-1 text-sm">
                      {n}
                    </RevealItem>
                  ))}
                </Stagger>
              </>
            )}
          </Reveal>
          <Reveal delay={0.1}>
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-white/15 bg-white/15 sm:grid-cols-4 md:grid-cols-2">
              {facts.map((f) => (
                <div key={f.k} className="bg-house px-4 py-5 text-center">
                  <dt className="text-sm font-semibold">{f.k}</dt>
                  <dd className="mt-1 text-white/80">{f.v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-6">
              <Pill href="/cafes" variant="outline-light" size="sm">
                Tous nos cafés
              </Pill>
            </div>
          </Reveal>
        </div>
      </section>

      {/* À découvrir aussi */}
      <section className="mx-auto max-w-[1100px] px-4 py-14 md:px-10 md:py-16">
        <h2 className="border-b border-line pb-4 text-2xl font-bold text-ink">À découvrir aussi</h2>
        <ul className="mt-10 grid grid-cols-3 gap-3 md:gap-6">
          {others.map((c, i) => (
            <CoffeeCircle key={c.slug} product={c} index={i} layout="stack" />
          ))}
        </ul>
      </section>

      <OrderBar message={`Bonjour Bunna House, je souhaite commander le café ${coffee.name}.`} />
    </>
  );
}
