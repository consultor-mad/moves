import { useEffect, useState } from "react";
import { MovesLogo } from "../brand/MovesLogo";
import { NAV_LINKS } from "../../data/site";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-lime/10 bg-forest-900/85 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="container-x flex h-[72px] items-center justify-between">
        <a href="#inicio" aria-label="MOVES — início">
          <MovesLogo textClassName="text-cream" />
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="font-archivo text-[0.82rem] font-medium uppercase tracking-[0.12em] text-cream/70 transition hover:text-lime"
            >
              {label}
            </a>
          ))}
        </nav>

        <a href="#contato" className="btn btn-lime hidden lg:inline-flex">
          Comece hoje
        </a>

        <button
          type="button"
          className="p-2 text-cream lg:hidden"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          onClick={() => setOpen((value) => !value)}
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <div className="border-t border-lime/10 bg-forest-900/95 backdrop-blur-md lg:hidden">
          <nav className="container-x flex flex-col py-4">
            {NAV_LINKS.map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="block py-3 font-archivo text-sm uppercase tracking-[0.12em] text-cream/80"
                onClick={() => setOpen(false)}
              >
                {label}
              </a>
            ))}
            <div className="pt-2">
              <a href="#contato" className="btn btn-lime w-full justify-center" onClick={() => setOpen(false)}>
                Comece hoje
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
