import { TESTIMONIALS } from "../../data/site";
import { MovesSigno } from "../brand/MovesLogo";
import { EyebrowLine } from "../EyebrowLine";
import { Reveal } from "../Reveal";

export function Results() {
  return (
    <section className="relative z-0 py-24 md:py-28">
      <div className="absolute inset-0 -z-10 bg-forest-900" />

      <div className="container-x">
        <Reveal>
          <div className="flex items-center gap-3 text-lime">
            <span className="eyebrow">Resultados</span>
            <EyebrowLine />
          </div>
        </Reveal>

        <Reveal delay={80}>
          <h2 className="display mt-5 max-w-2xl text-[clamp(2rem,5vw,3.5rem)]">
            O antes e depois de <span className="text-lime">quem se move.</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item, index) => (
            <Reveal key={item.name} delay={100 * index}>
              <figure className="card-dark grain flex h-full flex-col p-7">
                <MovesSigno className="h-5 w-8" colorClassName="bg-lime" />
                <blockquote className="mt-5 flex-1 text-[0.98rem] leading-relaxed text-cream/85">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 border-t border-lime/10 pt-5">
                  <p className="font-display text-base font-bold uppercase tracking-tight">{item.name}</p>
                  <p className="font-archivo text-xs uppercase tracking-[0.1em] text-cream/45">{item.detail}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="mt-8 text-center text-sm text-cream/40">
            * Depoimentos ilustrativos — substitua pelos relatos reais dos seus alunos.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
