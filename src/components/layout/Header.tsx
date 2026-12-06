"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as m from "motion/react-m";
import { AnimatePresence } from "motion/react";
import { useLenis } from "lenis/react";
import { duration, ease, spring, stagger } from "@/lib/motion";
import { Pill } from "@/components/ui/Pill";
import { PinIcon } from "@/components/ui/icons";

export const NAV = [
  { href: "/cafes", label: "Nos cafés" },
  { href: "/boulangerie", label: "Boulangerie" },
  { href: "/cuisine", label: "Cuisine" },
  { href: "/maisons", label: "Nos maisons" },
  { href: "/histoire", label: "Histoire" },
];

export function Header() {
  const pathname = usePathname();
  const lenis = useLenis();
  const [open, setOpen] = useState(false);

  // Fermer le menu à chaque navigation (ajustement pendant le rendu)
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (open) lenis?.stop();
    else lenis?.start();
  }, [open, lenis]);

  return (
    <>
      <header className="sticky top-0 z-50 bg-white shadow-[var(--shadow-header)]">
        <nav className="mx-auto flex h-[72px] max-w-[1440px] items-stretch px-4 md:h-[99px] md:px-10" aria-label="Navigation principale">
          <Link href="/" className="flex shrink-0 items-center pr-6 md:pr-10" aria-label="Bunna House, accueil">
            <Image src="/images/logo.png" alt="" width={52} height={52} priority className="size-10 md:size-[52px]" />
          </Link>

          <ul className="hidden items-stretch gap-7 lg:flex">
            {NAV.map((item) => {
              const active = pathname.startsWith(item.href);
              return (
                <li key={item.href} className="relative flex items-center">
                  <Link
                    href={item.href}
                    className={`nav-caps transition-colors duration-200 ${active ? "text-house" : "text-ink/90 hover:text-gold-deep"}`}
                    aria-current={active ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                  {active && (
                    <m.span
                      layoutId="nav-active"
                      className="absolute inset-x-0 bottom-0 h-[6px] bg-gold"
                      transition={spring.soft}
                    />
                  )}
                </li>
              );
            })}
          </ul>

          <div className="ml-auto hidden items-center gap-6 lg:flex">
            <Link href="/maisons" className="flex items-center gap-2 text-sm font-semibold text-ink hover:text-gold-deep">
              <PinIcon className="size-6" />
              Trouver une maison
            </Link>
            <div className="flex items-center gap-3">
              <Pill href="/contact" variant="outline" size="sm" className="!border-ink !text-ink">
                Contact
              </Pill>
              <Pill href="/cafes" variant="solid" size="sm">
                Commander
              </Pill>
            </div>
          </div>

          <button
            type="button"
            className="relative z-[60] ml-auto flex size-12 items-center justify-center self-center lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          >
            <span className="relative block h-4 w-6">
              {[0, 1, 2].map((i) => (
                <m.span
                  key={i}
                  className="absolute left-0 h-[2px] w-full rounded bg-ink"
                  style={{ top: `${i * 7}px` }}
                  animate={
                    open
                      ? i === 1
                        ? { opacity: 0 }
                        : { y: i === 0 ? 7 : -7, rotate: i === 0 ? 45 : -45 }
                      : { y: 0, rotate: 0, opacity: 1 }
                  }
                  transition={{ duration: duration.micro, ease: ease.brew }}
                />
              ))}
            </span>
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <>
            <m.div
              className="fixed inset-0 z-40 bg-black/40 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: duration.micro }}
              onClick={() => setOpen(false)}
            />
            <m.div
              id="menu-mobile"
              className="fixed bottom-0 right-0 top-[72px] z-50 flex w-full max-w-sm flex-col overflow-y-auto bg-white px-6 pb-10 pt-6 shadow-[var(--shadow-float)] lg:hidden"
              initial={{ x: "100%" }}
              animate={{ x: "0%" }}
              exit={{ x: "100%" }}
              transition={{ duration: duration.base, ease: ease.brew }}
            >
              <m.ul
                initial="hidden"
                animate="visible"
                variants={{ visible: { transition: { staggerChildren: stagger.tight, delayChildren: 0.12 } } }}
              >
                {[{ href: "/", label: "Accueil" }, ...NAV, { href: "/contact", label: "Contact" }].map((item) => (
                  <m.li
                    key={item.href}
                    variants={{
                      hidden: { opacity: 0, x: 16 },
                      visible: { opacity: 1, x: 0, transition: { duration: duration.base, ease: ease.brew } },
                    }}
                  >
                    <Link
                      href={item.href}
                      className={`block py-3 text-[1.35rem] font-semibold ${
                        (item.href === "/" ? pathname === "/" : pathname.startsWith(item.href)) ? "text-gold-deep" : "text-ink"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </m.li>
                ))}
              </m.ul>
              <hr className="my-6 border-line" />
              <div className="flex gap-3">
                <Pill href="/contact" variant="outline" size="sm" className="!border-ink !text-ink">
                  Contact
                </Pill>
                <Pill href="/cafes" variant="solid" size="sm">
                  Commander
                </Pill>
              </div>
              <Link href="/maisons" className="mt-8 flex items-center gap-2 font-semibold text-ink">
                <PinIcon className="size-6" />
                Trouver une maison
              </Link>
            </m.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
