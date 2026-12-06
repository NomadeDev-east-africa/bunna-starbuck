import Link from "next/link";
import { OrderBar } from "@/components/layout/OrderBar";
import { Reveal } from "@/components/motion/primitives";

type Section = "cafes" | "boulangerie" | "cuisine";

/* Arborescence de la carte : barre latérale (ordinateur) et sous-navigation */
export const MENU: { key: Section; href: string; label: string; items: { id: string; label: string }[] }[] = [
  {
    key: "cafes",
    href: "/cafes",
    label: "Nos cafés",
    items: [
      { id: "grains", label: "Cafés en grains" },
      { id: "comptoir", label: "Au comptoir" },
      { id: "savoir-faire", label: "De l'arbre à la tasse" },
      { id: "origines", label: "Nos origines" },
    ],
  },
  {
    key: "boulangerie",
    href: "/boulangerie",
    label: "Boulangerie",
    items: [
      { id: "viennoiseries", label: "Viennoiseries" },
      { id: "patisseries", label: "Pâtisseries" },
      { id: "fournil", label: "Le fournil" },
    ],
  },
  {
    key: "cuisine",
    href: "/cuisine",
    label: "Cuisine",
    items: [
      { id: "plats", label: "Plats" },
      { id: "a-partager", label: "À partager" },
      { id: "salades-soupes", label: "Salades & soupes" },
    ],
  },
];

/**
 * Gabarit des pages de la carte : sous-navigation grise, barre latérale collante,
 * contenu principal, et barre de commande en bas d'écran.
 */
export function MenuShell({
  active,
  title,
  intro,
  children,
  orderMessage,
}: {
  active: Section;
  title: string;
  intro?: string;
  children: React.ReactNode;
  orderMessage?: string;
}) {
  return (
    <>
      <nav aria-label="Rubriques de la carte" className="border-b border-line bg-paper">
        <ul className="no-scrollbar mx-auto flex h-[50px] max-w-[1440px] items-stretch gap-7 overflow-x-auto px-4 text-sm md:px-10 lg:pl-[calc(2.5rem+220px)]">
          {MENU.map((s) => (
            <li key={s.key} className="relative flex items-center whitespace-nowrap">
              <Link
                href={s.href}
                className={active === s.key ? "font-semibold text-ink" : "text-ink-soft hover:text-ink"}
                aria-current={active === s.key ? "page" : undefined}
              >
                {s.label}
              </Link>
              {active === s.key && <span className="absolute inset-x-0 bottom-0 h-[3px] rounded-t bg-gold" />}
            </li>
          ))}
          <li className="flex items-center whitespace-nowrap">
            <Link href="/maisons" className="text-ink-soft hover:text-ink">
              Où nous trouver
            </Link>
          </li>
        </ul>
      </nav>

      <div className="mx-auto flex max-w-[1440px] gap-10 px-4 pb-24 pt-10 md:px-10 md:pt-12">
        <aside className="hidden w-[220px] shrink-0 lg:block">
          <nav aria-label="Toute la carte" className="sticky top-[123px] space-y-7 pb-10">
            {MENU.map((s) => (
              <div key={s.key}>
                <Link href={s.href} className="block text-[1.0625rem] font-semibold leading-snug text-ink hover:text-gold-deep">
                  {s.label}
                </Link>
                <ul className="mt-3 space-y-2.5">
                  {s.items.map((it) => (
                    <li key={it.id}>
                      <Link
                        href={`${s.href}#${it.id}`}
                        className="text-sm leading-snug text-ink-soft transition-colors hover:text-ink"
                      >
                        {it.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </aside>

        <div className="min-w-0 flex-1 lg:max-w-[960px]">
          <Reveal>
            <h1 className="text-[1.75rem] font-bold tracking-[-0.01em] text-ink md:text-[2rem]">{title}</h1>
            {intro && <p className="mt-3 max-w-2xl text-lg leading-relaxed text-ink-soft">{intro}</p>}
          </Reveal>
          <div className="mt-6 space-y-14 md:space-y-16">{children}</div>
        </div>
      </div>

      <OrderBar message={orderMessage} />
    </>
  );
}

/* Rubrique de la carte : titre souligné d'un filet, puis le contenu */
export function MenuSection({
  id,
  title,
  aside,
  children,
}: {
  id: string;
  title: string;
  aside?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-32">
      <div className="flex items-end justify-between gap-4 border-b border-line pb-4">
        <h2 className="text-2xl font-bold tracking-[-0.01em] text-ink">{title}</h2>
        {aside && <p className="shrink-0 text-sm text-ink-soft">{aside}</p>}
      </div>
      <div className="pt-8">{children}</div>
    </section>
  );
}

/* Grille de pastilles en deux colonnes */
export function CircleGrid({ children }: { children: React.ReactNode }) {
  return <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2 md:gap-y-8">{children}</ul>;
}
