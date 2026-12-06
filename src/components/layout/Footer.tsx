import Link from "next/link";
import { Newsletter } from "./Newsletter";
import { ChevronIcon, FacebookIcon, InstagramIcon, YoutubeIcon } from "@/components/ui/icons";
import { whatsappLink } from "@/lib/site";

const COLS = [
  {
    title: "La maison",
    links: [
      { href: "/histoire", label: "Notre histoire" },
      { href: "/maisons", label: "Nos maisons" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "La carte",
    links: [
      { href: "/cafes", label: "Nos cafés" },
      { href: "/cafes#origines", label: "Nos origines" },
      { href: "/boulangerie", label: "Boulangerie" },
      { href: "/cuisine", label: "Cuisine" },
    ],
  },
  {
    title: "Commander",
    links: [
      { href: "/cafes", label: "Café en sachets" },
      { href: whatsappLink("Bonjour Bunna House, "), label: "Commander sur WhatsApp", external: true },
      { href: "/maisons", label: "Retrait en maison" },
    ],
  },
  {
    title: "Informations",
    links: [
      { href: "/contact", label: "Livraison & retours" },
      { href: "/contact", label: "Conditions générales" },
      { href: "/contact", label: "Confidentialité" },
      { href: "/contact", label: "FAQ" },
    ],
  },
];

const SOCIAL = [
  { href: "https://www.instagram.com/bunnahouse/", label: "Instagram", Icon: InstagramIcon },
  { href: "https://www.facebook.com/bunnahouse", label: "Facebook", Icon: FacebookIcon },
  { href: "https://www.youtube.com/@bunnahouse", label: "YouTube", Icon: YoutubeIcon },
];

function FooterLink({ href, label, external }: { href: string; label: string; external?: boolean }) {
  const cls = "block py-2 text-ink-soft transition-colors duration-200 hover:text-ink";
  return external ? (
    <a href={href} target="_blank" rel="noreferrer" className={cls}>
      {label}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {label}
    </Link>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="mx-auto max-w-[1440px] px-4 pt-12 md:px-10 md:pt-16">
        {/* Colonnes : listes ouvertes sur ordinateur, accordéons sur mobile */}
        <div className="hidden gap-8 md:grid md:grid-cols-4">
          {COLS.map((col) => (
            <div key={col.title}>
              <h2 className="text-[1.375rem] font-normal text-ink">{col.title}</h2>
              <ul className="mt-5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <FooterLink {...l} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="md:hidden">
          {COLS.map((col) => (
            <details key={col.title} className="group border-b border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between py-5 text-lg text-ink [&::-webkit-details-marker]:hidden">
                {col.title}
                <ChevronIcon className="size-5 transition-transform duration-300 group-open:rotate-180" />
              </summary>
              <ul className="pb-4">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <FooterLink {...l} />
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </div>

        <div className="mt-12 grid gap-10 border-t border-line pt-10 md:grid-cols-2 md:items-end">
          <div>
            <h2 className="text-lg font-semibold text-ink">La lettre de la maison</h2>
            <p className="mt-1 text-ink-soft">Nouvelles récoltes, fournées du jour et ouvertures.</p>
            <Newsletter />
          </div>
          <ul className="flex gap-3 md:justify-end">
            {SOCIAL.map(({ href, label, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex size-10 items-center justify-center rounded-full bg-ink text-white transition-colors duration-200 hover:bg-house"
                >
                  <Icon className="size-5" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-3 py-10 text-sm text-ink-soft md:flex-row md:items-center md:justify-between">
          <p>© 2026 Bunna House · Café de spécialité & boulangerie · Djibouti</p>
          <p>Torréfié à Djibouti depuis 2013</p>
        </div>
      </div>
    </footer>
  );
}
