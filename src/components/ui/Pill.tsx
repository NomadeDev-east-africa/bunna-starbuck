import Link from "next/link";

/**
 * Bouton « pilule », l'élément d'action unique du site.
 * - outline : contour fin, sur fond clair (couleur maison) ou foncé (blanc)
 * - solid   : plein noir torréfié
 * - gold    : plein jaune Bunna (action principale : commander)
 * - white   : plein blanc, sur les blocs de couleur foncés
 */
type Variant = "outline" | "outline-light" | "solid" | "gold" | "white";

const VARIANTS: Record<Variant, string> = {
  outline: "border-house/80 text-house hover:bg-house/[0.06]",
  "outline-light": "border-white text-white hover:bg-white/10",
  solid: "border-ink bg-ink text-white hover:bg-ink/85",
  gold: "border-gold bg-gold text-ink hover:border-gold-deep hover:bg-gold-deep",
  white: "border-white bg-white text-house hover:bg-white/90",
};

const SIZES = {
  sm: "px-4 py-[7px] text-sm",
  md: "px-5 py-2 text-base",
  lg: "px-6 py-3 text-base",
};

export function pillClass(variant: Variant = "outline", size: keyof typeof SIZES = "md") {
  return `inline-flex items-center justify-center gap-2 rounded-full border font-semibold leading-tight tracking-[-0.01em] transition-[background-color,border-color,transform] duration-200 active:scale-[0.97] ${VARIANTS[variant]} ${SIZES[size]}`;
}

export function Pill({
  href,
  children,
  variant = "outline",
  size = "md",
  external = false,
  className = "",
  ...rest
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  size?: keyof typeof SIZES;
  external?: boolean;
  className?: string;
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  const cls = `${pillClass(variant, size)} ${className}`;
  if (external) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={cls} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {children}
    </Link>
  );
}
