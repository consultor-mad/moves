import { INSTAGRAM_HANDLE, INSTAGRAM_URL, NAV_LINKS } from "../../data/site";
import { InstagramIcon } from "../icons";
import { MovesLogo } from "../brand/MovesLogo";
import { SignoWatermark } from "../brand/MovesLogo";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-lime/10 bg-forest-900 py-16">
      <SignoWatermark className="left-1/2 top-0 h-full w-[60%] -translate-x-1/2 opacity-50" opacityClassName="opacity-[0.08]" />

      <div className="container-x relative">
        <div className="flex flex-col items-center text-center">
          <MovesLogo textClassName="text-cream" />
          <p className="eyebrow mt-5 text-lime/80">Apenas Movimente-se</p>
          <div className="mt-8 h-px w-full max-w-xs bg-lime/15" />

          <ul className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-3">
            {NAV_LINKS.map(([label, href]) => (
              <li key={href}>
                <a
                  href={href}
                  className="font-archivo text-xs uppercase tracking-[0.12em] text-cream/55 transition hover:text-lime"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center gap-2 text-cream/70 transition hover:text-lime"
          >
            <InstagramIcon className="h-5 w-5" />
            <span className="font-archivo text-sm">{INSTAGRAM_HANDLE}</span>
          </a>

          <p className="mt-10 font-archivo text-[0.68rem] uppercase tracking-[0.14em] text-cream/30">
            © 2026 MOVES · Preparação física de alta performance
          </p>
        </div>
      </div>
    </footer>
  );
}
