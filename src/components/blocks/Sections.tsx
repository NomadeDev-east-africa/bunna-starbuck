import Image from "next/image";
import { Counter, Reveal, RevealItem, Stagger } from "@/components/motion/primitives";
import { CLIENTS, JOURNEY, REVIEWS, STATS } from "@/data/content";

/* Chiffres clés, comptés une fois à l'apparition */
export function Stats({ tone = "white" }: { tone?: "white" | "paper" }) {
  return (
    <section className={tone === "paper" ? "bg-paper" : "bg-white"}>
      <Stagger className="mx-auto grid max-w-[1440px] grid-cols-2 gap-y-10 px-6 py-14 text-center md:grid-cols-4 md:px-10 md:py-16">
        {STATS.map((s) => (
          <RevealItem key={s.label} className="px-3">
            <Counter
              to={s.value}
              suffix={s.suffix}
              format={s.format !== false}
              className="block text-[clamp(2.25rem,4.5vw,3.5rem)] font-bold leading-none tracking-[-0.02em] text-house"
            />
            <span className="mx-auto mt-3 block h-1 w-8 rounded-full bg-gold" />
            <p className="mx-auto mt-3 max-w-[13rem] text-sm leading-relaxed text-ink-soft">{s.label}</p>
          </RevealItem>
        ))}
      </Stagger>
    </section>
  );
}

/* Pictogrammes des quatre étapes, au trait */
const STEP_ICONS = [
  // Cultivé : branche de caféier
  <g key="0">
    <path d="M14 50 C24 40 34 30 50 14" />
    <path d="M24 40 C16 36 14 28 18 22 C26 24 28 32 24 40Z" />
    <path d="M36 28 C36 20 42 14 50 14 C48 22 44 26 36 28Z" />
    <path d="M30 34 C36 40 44 40 48 34 C42 30 36 30 30 34Z" />
  </g>,
  // Récolté : cerises de café
  <g key="1">
    <path d="M32 14 C32 20 28 24 24 26 M32 14 C34 20 38 24 42 26" />
    <circle cx="22" cy="36" r="9" />
    <circle cx="42" cy="36" r="9" />
    <circle cx="32" cy="48" r="8" />
  </g>,
  // Torréfié : grain de café
  <g key="2">
    <ellipse cx="32" cy="32" rx="13" ry="18" transform="rotate(30 32 32)" />
    <path d="M24 46 C34 40 30 24 40 18" />
  </g>,
  // Infusé : tasse fumante
  <g key="3">
    <path d="M16 30 H44 V40 C44 48 38 52 30 52 C22 52 16 48 16 40Z" />
    <path d="M44 34 H48 C52 34 52 42 48 42 H44" />
    <path d="M24 22 C22 18 26 16 24 12 M32 22 C30 18 34 16 32 12" />
  </g>,
];

/* « De l'arbre à la tasse » : quatre étapes en pastilles */
export function Journey() {
  return (
    <Stagger as="ul" className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-8">
      {JOURNEY.map((step, i) => (
        <RevealItem as="li" key={step.title} className="flex flex-col items-center text-center">
          <span className="relative flex size-24 items-center justify-center rounded-full bg-gold-light text-house md:size-32">
            <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="size-14 md:size-16">
              {STEP_ICONS[i]}
            </svg>
            <span className="absolute -right-1 top-0 flex size-8 items-center justify-center rounded-full bg-gold text-sm font-bold text-ink ring-4 ring-white md:size-9">
              {i + 1}
            </span>
          </span>
          <h3 className="mt-5 text-lg font-semibold text-house md:text-xl">{step.title}</h3>
          <p className="mt-2 max-w-[17rem] text-sm leading-relaxed text-ink-soft md:text-base">{step.text}</p>
        </RevealItem>
      ))}
    </Stagger>
  );
}

/* « Ils nous font confiance » : les références clients, en couleur sur fond blanc */
export function Clients() {
  return (
    <section className="mx-auto w-full max-w-[1440px] px-4 py-10 md:px-10 md:py-14">
      <Reveal className="text-center">
        <h2 className="text-[1.75rem] font-semibold text-house">Ils nous font confiance</h2>
        <p className="mt-2 text-lg text-ink-soft">Hôtels, institutions et entreprises, à Djibouti.</p>
      </Reveal>
      <Stagger
        as="ul"
        gap={0.06}
        className="mx-auto mt-10 grid max-w-5xl grid-cols-2 items-center gap-x-6 gap-y-10 sm:grid-cols-3 md:grid-cols-5"
      >
        {CLIENTS.map((c) => (
          <RevealItem as="li" key={c.name} className="flex h-24 items-center justify-center last:col-span-2 sm:last:col-span-1">
            <Image
              src={c.logo}
              alt={c.name}
              width={c.w}
              height={c.h}
              sizes="160px"
              className="max-h-full w-auto max-w-[150px] object-contain mix-blend-multiply"
            />
          </RevealItem>
        ))}
      </Stagger>
    </section>
  );
}

/* « Ce que disent nos clients » : trois avis en cartes */
export function Reviews() {
  return (
    <section className="bg-paper">
      <div className="mx-auto max-w-[1440px] px-4 py-12 md:px-10 md:py-16">
        <Reveal className="text-center">
          <h2 className="text-[1.75rem] font-semibold text-house">Ce que disent nos clients</h2>
        </Reveal>
        <Stagger as="ul" className="mx-auto mt-10 grid max-w-6xl gap-4 md:grid-cols-3 md:gap-6">
          {REVIEWS.map((r) => (
            <RevealItem as="li" key={r.author} className="flex flex-col rounded-xl bg-white p-7 shadow-[0_2px_8px_rgba(0,0,0,0.06)]">
              <p className="text-lg tracking-[0.15em] text-gold-deep" aria-label="5 étoiles sur 5">
                ★★★★★
              </p>
              <blockquote className="mt-4 flex-1 text-[1.0625rem] leading-relaxed text-ink" lang="fr" title={r.original}>
                « {r.text} »
              </blockquote>
              <p className="mt-6 font-semibold text-house">{r.author}</p>
              <p className="text-sm text-ink-soft">Djibouti</p>
            </RevealItem>
          ))}
        </Stagger>
        <p className="mt-6 text-center text-xs text-ink-soft">Avis clients traduits de l&apos;anglais.</p>
      </div>
    </section>
  );
}
