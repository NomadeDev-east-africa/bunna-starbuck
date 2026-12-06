import type { Metadata } from "next";
import { getBoissons, getOrigins, getProducts } from "@/lib/catalog";
import { CircleGrid, MenuSection, MenuShell } from "@/components/menu/MenuShell";
import { CircleItem, CoffeeCircle } from "@/components/menu/CircleItem";
import { Journey } from "@/components/blocks/Sections";
import { RevealItem, Stagger } from "@/components/motion/primitives";
import { FACTORS } from "@/data/content";

export const metadata: Metadata = {
  title: "Nos cafés",
  description: "Cafés de spécialité éthiopiens torréfiés à Djibouti : Guji, Sidamo, Yirgacheffe, Harrar, Kafa.",
};

export default async function CafesPage() {
  const [coffees, origins, boissons] = await Promise.all([getProducts("cafe"), getOrigins(), getBoissons()]);

  return (
    <MenuShell
      active="cafes"
      title="Nos cafés"
      intro="Des arabicas de spécialité sélectionnés auprès de fermes éthiopiennes, torréfiés en petits lots dans notre atelier."
    >
      <MenuSection id="grains" title="Cafés en grains" aside={`${coffees.length} cafés · 250 g`}>
        <CircleGrid>
          {coffees.map((p, i) => (
            <CoffeeCircle key={p.id} product={p} index={i} />
          ))}
        </CircleGrid>
      </MenuSection>

      <MenuSection id="comptoir" title="Au comptoir" aside="Dans nos maisons">
        <CircleGrid>
          {boissons.map((b, i) => (
            <CircleItem key={b.name} image={b.image} name={b.name} index={i} />
          ))}
        </CircleGrid>
      </MenuSection>

      <MenuSection id="savoir-faire" title="De l'arbre à la tasse">
        <Journey />
        <Stagger className="mt-14 grid gap-4 md:grid-cols-3">
          {FACTORS.map((f) => (
            <RevealItem key={f.title} className="rounded-xl bg-paper p-6">
              <span className="block h-1 w-8 rounded-full bg-gold" />
              <h3 className="mt-4 text-lg font-semibold text-house">{f.title}</h3>
              <p className="mt-2 leading-relaxed text-ink-soft">{f.text}</p>
            </RevealItem>
          ))}
        </Stagger>
      </MenuSection>

      <MenuSection id="origines" title="Nos origines" aside={`${origins.length} origines torréfiées`}>
        <Stagger as="ul" gap={0.03} className="grid md:grid-cols-2 md:gap-x-10">
          {origins.map((o) => (
            <RevealItem as="li" key={o.name} className="flex items-baseline justify-between gap-4 border-b border-line py-4">
              <span className="flex items-center gap-3 text-lg text-ink">
                <span className={`size-2.5 shrink-0 rounded-full ${o.ethiopian ? "bg-gold" : "bg-line"}`} aria-hidden />
                {o.name}
              </span>
              <span className={`text-sm ${o.ethiopian ? "font-semibold text-house" : "text-ink-soft"}`}>{o.region}</span>
            </RevealItem>
          ))}
        </Stagger>
      </MenuSection>
    </MenuShell>
  );
}
