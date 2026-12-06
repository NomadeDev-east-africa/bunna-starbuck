import { Band, ContentBlock } from "@/components/blocks/ContentBlock";
import { Clients, Journey, Reviews, Stats } from "@/components/blocks/Sections";
import { CircleItem, CoffeeCircle } from "@/components/menu/CircleItem";
import { Reveal } from "@/components/motion/primitives";
import { Pill } from "@/components/ui/Pill";
import { getFeaturedCoffees } from "@/lib/catalog";
import { whatsappLink } from "@/lib/site";

const CATEGORIES = [
  { name: "Cafés", image: "/images/guji-sachet.jpg", href: "/cafes" },
  { name: "Au comptoir", image: "/images/studio/cappuccino.jpg", href: "/cafes#comptoir" },
  { name: "Viennoiseries", image: "/images/studio/croissant.jpg", href: "/boulangerie#viennoiseries" },
  { name: "Pâtisseries", image: "/images/studio/dome-fraise.jpg", href: "/boulangerie#patisseries" },
  { name: "Plats", image: "/images/cuisine/burger.jpg", href: "/cuisine#plats" },
  { name: "Salades & soupes", image: "/images/cuisine/salade-poulet.jpg", href: "/cuisine#salades-soupes" },
];

export default async function Home() {
  const featured = await getFeaturedCoffees(3);

  return (
    <>
      <Band
        title="Une bonne journée commence par un bon café."
        cta={{ href: "/cafes", label: "Commander" }}
      />

      <div className="flex flex-col gap-8 pb-8 pt-8">
        <ContentBlock
          size="lg"
          priority
          headingLevel="h1"
          tone="cream"
          image="/images/hero-cafe.jpg"
          imageAlt="Sachet de café Guji Bunna House, grains torréfiés et tasse de cappuccino sur le comptoir"
          imagePosition="64% center"
          eyebrow="Djibouti · Depuis 2013"
          title="Du caféier à votre tasse."
          text="Café de spécialité éthiopien, torréfié chez nous à Djibouti. Pains et viennoiseries d'inspiration française, sortis du four chaque matin."
          ctas={[
            { href: "/cafes", label: "Découvrir nos cafés" },
            { href: "/boulangerie", label: "La boulangerie" },
          ]}
        />

        {/* La carte en pastilles */}
        <section className="mx-auto w-full max-w-[1440px] px-4 py-6 md:px-10 md:py-10">
          <Reveal className="text-center">
            <h2 className="text-[1.75rem] font-semibold text-house">Explorez la carte</h2>
            <p className="mt-2 text-lg text-ink-soft">Café, boulangerie et cuisine, servis dans nos six maisons.</p>
          </Reveal>
          <ul className="no-scrollbar -mx-4 mt-10 flex snap-x gap-6 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-6 md:gap-4 md:overflow-visible md:px-0">
            {CATEGORIES.map((c, i) => (
              <CircleItem key={c.name} {...c} index={i} layout="stack" />
            ))}
          </ul>
        </section>

        <ContentBlock
          tone="paper"
          imageSide="right"
          image="/images/viennoiserie-comptoir.jpg"
          imageAlt="Croissants et pains au chocolat sur un comptoir en marbre, avec une tasse Bunna House"
          title="Sortis du four, chaque matin."
          text="Chaque matin, nos boulangers façonnent pains, viennoiseries et pâtisseries d'inspiration française pour nos six maisons."
          ctas={[{ href: "/boulangerie", label: "Voir la boulangerie" }]}
        />

        {/* La boutique : trois sachets à la une */}
        <section className="mx-auto w-full max-w-[1440px] bg-white px-4 py-10 md:px-10 md:py-14">
          <Reveal className="text-center">
            <h2 className="text-[1.75rem] font-semibold text-house">Nos cafés en sachets</h2>
            <p className="mt-2 text-lg text-ink-soft">Torréfiés en petits lots à Djibouti. En grains ou moulus, à commander sur WhatsApp.</p>
          </Reveal>
          <ul className="mx-auto mt-10 grid max-w-4xl grid-cols-3 gap-3 md:mt-12 md:gap-6">
            {featured.map((p, i) => (
              <CoffeeCircle key={p.id} product={p} index={i} layout="stack" />
            ))}
          </ul>
          <Reveal className="mt-12 flex justify-center">
            <Pill href="/cafes" variant="outline">
              Voir les six cafés
            </Pill>
          </Reveal>
        </section>

        <ContentBlock
          tone="gold"
          image="/images/guji-sachet.jpg"
          imageAlt="Sachet de café Guji, tasse fumante et cafetière filtre"
          title="Votre café, commandé en un message."
          text="Choisissez l'origine, le format et la mouture : votre commande s'ouvre dans WhatsApp, déjà rédigée. La boutique vous confirme la disponibilité et la livraison."
          ctas={[
            { href: "/cafes", label: "Choisir mon café" },
            { href: whatsappLink("Bonjour Bunna House, "), label: "Écrire sur WhatsApp", external: true },
          ]}
        />

        <ContentBlock
          tone="house"
          imageSide="right"
          image="/images/cuisine/table-plats.jpg"
          imageAlt="Table garnie de plats Bunna House : burger, spaghetti, crevettes, bœuf sauté"
          title="Du déjeuner au dîner."
          text="Plats généreux, salades fraîches et assiettes à partager, servis dans toutes nos maisons."
          ctas={[{ href: "/cuisine", label: "Voir la cuisine" }]}
        />

        {/* De l'arbre à la tasse */}
        <section className="mx-auto w-full max-w-[1440px] px-4 py-10 md:px-10 md:py-14">
          <Reveal className="text-center">
            <h2 className="text-[1.75rem] font-semibold text-house">De l&apos;arbre à la tasse</h2>
            <p className="mt-2 text-lg text-ink-soft">Quatre étapes, un seul objectif : une tasse qui raconte son origine.</p>
          </Reveal>
          <div className="mt-12">
            <Journey />
          </div>
        </section>

        <ContentBlock
          tone="cherry"
          image="/images/maisons/venise-nuit.jpg"
          imageAlt="Bunna House Venise, façade illuminée la nuit"
          eyebrow="Nos maisons"
          title="Le bon café rassemble."
          text="Bunna House Venise : une grande salle lumineuse, un comptoir café et une terrasse sous les parasols."
          ctas={[
            { href: "/maisons", label: "Trouver une maison" },
            { href: "/contact", label: "Nous écrire" },
          ]}
        />

        <ContentBlock
          tone="cream"
          imageSide="right"
          image="/images/salle.jpg"
          imageAlt="Salle Bunna House avec baristas au comptoir"
          title="Une maison, puis six."
          text="Bunna veut dire « café » en amharique. Tout a commencé en 2013 avec une première maison à Djibouti."
          ctas={[{ href: "/histoire", label: "Notre histoire" }]}
        />

        <Clients />
      </div>

      <Reviews />
      <Stats />
    </>
  );
}
