import type { Metadata } from "next";
import Image from "next/image";
import { formatPrice, getPatisseries, getProducts } from "@/lib/catalog";
import { CircleGrid, MenuSection, MenuShell } from "@/components/menu/MenuShell";
import { CircleItem } from "@/components/menu/CircleItem";
import { RevealItem, Stagger } from "@/components/motion/primitives";

export const metadata: Metadata = {
  title: "Boulangerie",
  description: "Pains, viennoiseries et pâtisseries d'inspiration française, faits maison chaque matin à Djibouti.",
};

const FAMILIES = [
  {
    title: "Boulangerie",
    text: "Baguettes, pains au levain, multicéréales : des pains à la croûte franche et à la mie alvéolée.",
    image: "/images/boulangerie.jpg",
    alt: "Pains au levain, baguettes et brioches sur un comptoir en bois",
  },
  {
    title: "Viennoiserie",
    text: "Croissants, pains au chocolat, pains aux raisins, torsadés : feuilletage travaillé à la main.",
    image: "/images/viennoiserie-comptoir.jpg",
    alt: "Croissants et pains au chocolat sur un comptoir en marbre, avec une tasse Bunna House",
  },
  {
    title: "Pâtisserie",
    text: "Tartelettes aux fruits, entremets chocolat, millefeuilles : la pâtisserie française, version Bunna.",
    image: "/images/patisserie.jpg",
    alt: "Vitrine de pâtisseries Bunna House",
  },
];

export default async function BoulangeriePage() {
  const [viennoiseries, patisseries] = await Promise.all([getProducts("viennoiserie"), getPatisseries()]);

  return (
    <MenuShell
      active="boulangerie"
      title="Boulangerie"
      intro="Chaque matin, nos boulangers façonnent pains, viennoiseries et pâtisseries pour nos six maisons."
      orderMessage="Bonjour Bunna House, je souhaite commander à la boulangerie : "
    >
      <MenuSection id="viennoiseries" title="Viennoiseries" aside="Sorties du four chaque matin">
        <CircleGrid>
          {viennoiseries.map((p, i) => (
            <CircleItem key={p.id} image={p.image!} name={p.name} detail={formatPrice(p)} index={i} />
          ))}
        </CircleGrid>
      </MenuSection>

      <MenuSection id="patisseries" title="Pâtisseries" aside="Faites maison">
        <CircleGrid>
          {patisseries.map((p, i) => (
            <CircleItem key={p.name} image={p.image} name={p.name} index={i} />
          ))}
        </CircleGrid>
      </MenuSection>

      <MenuSection id="fournil" title="Le fournil">
        <Stagger className="grid gap-6 md:grid-cols-3">
          {FAMILIES.map((f) => (
            <RevealItem key={f.title} className="group overflow-hidden rounded-xl bg-paper">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={f.image}
                  alt={f.alt}
                  fill
                  sizes="(min-width: 768px) 30vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-[var(--ease-brew)] group-hover:scale-[1.04]"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-house">{f.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-soft">{f.text}</p>
              </div>
            </RevealItem>
          ))}
        </Stagger>
      </MenuSection>
    </MenuShell>
  );
}
