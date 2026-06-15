import { MARQUEE_ITEMS } from "../data/site";
import { MovesSigno } from "./brand/MovesLogo";

export function Marquee() {
  const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div className="border-y border-lime/10 bg-forest-900/60 py-2">
      <div className="mask-fade-x flex overflow-hidden">
        <div className="animate-marquee flex shrink-0 items-center">
          {items.map((item, index) => (
            <span key={`${item}-${index}`} className="flex items-center">
              <span className="px-6 py-4 font-display text-2xl font-extrabold uppercase tracking-tight md:text-3xl">
                {item}
              </span>
              <MovesSigno className="mx-1 h-4 w-6 opacity-80" colorClassName="bg-lime" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
