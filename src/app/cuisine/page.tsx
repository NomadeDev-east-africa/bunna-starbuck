import type { Metadata } from "next";
import Image from "next/image";
import { getDishes } from "@/lib/catalog";
import { CircleGrid, MenuSection, MenuShell } from "@/components/menu/MenuShell";
import { CircleItem } from "@/components/menu/CircleItem";
import { Reveal } from "@/components/motion/primitives";
import { Pill } from "@/components/ui/Pill";

export const metadata: Metadata = {
  title: "La cuisine",
  description: "Burgers, pâtes, salades, plats à partager : la cuisine Bunna House, du déjeuner au dîner.",
};

const SLUG: Record<string, string> = {
  Plats: "plats",
  "À partager": "a-partager",
  "Salades & soupes": "salades-soupes",
};

export default async function CuisinePage() {
  const dishes = await getDishes();
  const courses = [...new Set(dishes.map((d) => d.course))];

  return (
    <MenuShell
      active="cuisine"
      title="La cuisine"
      intro="Plats généreux, salades fraîches et assiettes à partager, servis dans toutes nos maisons."
      orderMessage="Bonjour Bunna House, je souhaite commander en cuisine : "
    >
      <Reveal className="relative aspect-[16/7] overflow-hidden rounded-xl">
        <Image
          src="/images/cuisine/table-plats-2.jpg"
          alt="Tablée de plats Bunna House : spaghetti, ailes de poulet, burger, crevettes et bœuf sauté"
          fill
          priority
          sizes="(min-width: 1024px) 960px, 100vw"
          className="object-cover"
        />
      </Reveal>

      {courses.map((course) => {
        const items = dishes.filter((d) => d.course === course);
        return (
          <MenuSection key={course} id={SLUG[course] ?? course} title={course} aside={`${items.length} plats`}>
            <CircleGrid>
              {items.map((d, i) => (
                <CircleItem key={d.name} image={d.image} name={d.name} index={i} />
              ))}
            </CircleGrid>
          </MenuSection>
        );
      })}

      <Reveal className="flex flex-col items-start justify-between gap-6 rounded-xl bg-house p-8 text-white md:flex-row md:items-center">
        <p className="max-w-md text-xl font-semibold leading-snug">Retrouvez la carte complète dans nos maisons.</p>
        <Pill href="/maisons" variant="white" className="shrink-0">
          Trouver une maison
        </Pill>
      </Reveal>
    </MenuShell>
  );
}
