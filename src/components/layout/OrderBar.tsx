import Link from "next/link";
import { whatsappLink, WHATSAPP_DISPLAY } from "@/lib/site";
import { BagIcon, ChevronIcon } from "@/components/ui/icons";
import { WhatsAppIcon } from "./WhatsAppIcon";

/**
 * Barre de commande collée en bas de l'écran (pages de la carte et fiches café).
 * À gauche : la maison de retrait ; à droite : la commande WhatsApp.
 * TODO client : quand les 6 maisons seront en ligne, transformer le lien en sélecteur.
 */
export function OrderBar({ message = "Bonjour Bunna House, je souhaite passer une commande." }: { message?: string }) {
  return (
    <div className="sticky bottom-0 z-30 bg-house-deep text-white">
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between gap-6 px-4 md:h-[88px] md:px-10 lg:pl-[calc(2.5rem+220px)]">
        <Link href="/maisons" className="group min-w-0 border-b border-white/40 pb-1.5 transition-colors hover:border-white md:w-72">
          <span className="block text-xs text-white/70 md:text-sm">Commande et retrait</span>
          <span className="flex items-center justify-between gap-3 font-semibold">
            <span className="truncate">Bunna House Venise</span>
            <ChevronIcon className="size-4 shrink-0 transition-transform group-hover:translate-y-0.5" />
          </span>
        </Link>

        <a
          href={whatsappLink(message)}
          target="_blank"
          rel="noreferrer"
          className="flex shrink-0 items-center gap-3 rounded-full py-2 pl-2 text-sm transition-opacity hover:opacity-85"
          aria-label={`Commander sur WhatsApp au ${WHATSAPP_DISPLAY}`}
        >
          <span className="hidden text-right leading-tight sm:block">
            <span className="block text-white/70">Commande sur WhatsApp</span>
            <span className="font-semibold">{WHATSAPP_DISPLAY}</span>
          </span>
          <span className="relative">
            <BagIcon className="size-8" />
            <span className="absolute -right-1.5 -top-1 flex size-5 items-center justify-center rounded-full bg-whatsapp text-ink">
              <WhatsAppIcon className="size-3" />
            </span>
          </span>
        </a>
      </div>
    </div>
  );
}
