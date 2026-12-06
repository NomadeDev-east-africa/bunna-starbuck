"use client";

import { ViewTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import * as m from "motion/react-m";
import { distance, duration, ease, spring, stagger, viewportOnce } from "@/lib/motion";
import { formatPrice, type Product } from "@/lib/catalog";
import { Sachet } from "@/components/shop/Sachet";

const appear = (index: number) => ({
  initial: { opacity: 0, y: distance.sm },
  whileInView: { opacity: 1, y: 0 },
  viewport: viewportOnce,
  transition: { duration: duration.base, ease: ease.brew, delay: (index % 4) * stagger.base },
});

/* Pastille ronde + libellé, comme une entrée de carte. Lien facultatif. */
export function CircleItem({
  image,
  name,
  detail,
  href,
  index = 0,
  layout = "row",
}: {
  image: string;
  name: string;
  detail?: string;
  href?: string;
  index?: number;
  layout?: "row" | "stack";
}) {
  const stack = layout === "stack";
  const body = (
    <>
      <span
        className={`relative shrink-0 overflow-hidden rounded-full bg-paper ${
          stack ? "size-[clamp(7rem,16vw,10.5rem)]" : "size-[72px] md:size-28"
        }`}
      >
        <Image
          src={image}
          alt=""
          fill
          sizes="(min-width: 768px) 168px, 112px"
          className="object-cover transition-transform duration-500 ease-[var(--ease-brew)] group-hover:scale-[1.06]"
        />
      </span>
      <span className={stack ? "mt-4 block" : "block"}>
        <span className="block text-base font-semibold leading-snug text-ink md:text-lg md:font-normal">{name}</span>
        {detail && <span className="mt-0.5 block text-sm text-ink-soft">{detail}</span>}
      </span>
    </>
  );
  const cls = `group flex ${stack ? "flex-col items-center text-center" : "items-center gap-4 md:gap-5"}`;

  return (
    <m.li {...appear(index)}>
      {href ? (
        <Link href={href} className={cls}>
          {body}
        </Link>
      ) : (
        <div className={cls}>{body}</div>
      )}
    </m.li>
  );
}

/* Café : le sachet posé dans une pastille jaune clair. Le sachet « morphe » vers la fiche café. */
export function CoffeeCircle({
  product,
  index = 0,
  layout = "row",
}: {
  product: Product;
  index?: number;
  layout?: "row" | "stack";
}) {
  const stack = layout === "stack";
  return (
    <m.li {...appear(index)}>
      <Link
        href={`/cafes/${product.slug}`}
        className={`group flex ${stack ? "flex-col items-center text-center" : "items-center gap-4 md:gap-5"}`}
        aria-label={`${product.name}, ${formatPrice(product)}`}
      >
        <m.span
          className={`relative flex shrink-0 items-center justify-center rounded-full bg-gold-light ${
            stack ? "size-[clamp(6rem,24vw,13rem)]" : "size-[72px] md:size-28"
          }`}
          whileHover={{ scale: 1.04 }}
          transition={spring.soft}
        >
          <span className={`block transition-transform duration-500 ease-[var(--ease-brew)] group-hover:-translate-y-1 ${stack ? "w-[42%]" : "w-[40%]"}`}>
            <ViewTransition name={`sachet-${product.slug}`} share="morph" default="none">
              <span className="block">
                <Sachet product={product} sizes="120px" />
              </span>
            </ViewTransition>
          </span>
        </m.span>
        <span className={stack ? "mt-3 block md:mt-4" : "block"}>
          <span className={`block leading-snug text-ink ${stack ? "text-[0.95rem] font-semibold md:text-lg" : "text-base font-semibold md:text-lg md:font-normal"}`}>
            {product.name}
          </span>
          <span className="mt-0.5 block text-sm text-ink-soft">
            {formatPrice(product)}
            {stack && product.origin && <span className="hidden md:inline"> · {product.origin.split(",")[0]}</span>}
          </span>
        </span>
      </Link>
    </m.li>
  );
}
