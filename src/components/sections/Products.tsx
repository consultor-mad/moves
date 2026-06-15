import { PRODUCTS } from "../../data/site";
import { ArrowIcon, CheckIcon } from "../icons";
import { SignoWatermark } from "../brand/MovesLogo";
import { EyebrowLine } from "../EyebrowLine";
import { Reveal } from "../Reveal";

export function Products() {
  return (
    <section id="produtos" className="relative py-24 md:py-32">
      <div className="container-x">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <Reveal>
              <div className="flex items-center gap-3 text-lime">
                <span className="eyebrow">Produtos</span>
                <EyebrowLine />
              </div>
            </Reveal>

            <Reveal delay={80}>
              <h2 className="display mt-5 text-[clamp(2rem,5vw,3.5rem)]">
                Uma escada para a
                <br />
                sua <span className="text-lime">evolução.</span>
              </h2>
            </Reveal>
          </div>

          <Reveal delay={140}>
            <div className="flex items-center gap-3 rounded-full border border-lime/20 bg-lime/[0.06] px-5 py-3">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-lime font-display text-sm font-extrabold text-forest-800">
                V
              </span>
              <span className="font-archivo text-xs uppercase tracking-[0.12em] text-cream/80">
                Vôlei · produto especialista
              </span>
            </div>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {PRODUCTS.map((product, index) => (
            <Reveal key={product.name} delay={100 * index}>
              <div
                className={`relative flex h-full flex-col overflow-hidden rounded-2xl p-8 transition duration-300 hover:-translate-y-2 ${
                  product.featured
                    ? "bg-lime text-forest-800 shadow-2xl shadow-lime/10"
                    : "card-dark grain text-cream hover:border-lime/40"
                }`}
              >
                {product.featured && (
                  <SignoWatermark
                    className="right-[-20%] top-[-10%] h-[140%] w-[70%]"
                    opacityClassName="opacity-[0.12] bg-forest-800"
                  />
                )}

                <div className="relative flex items-center justify-between">
                  <span className="font-display text-2xl font-extrabold uppercase tracking-tight">
                    MOVES {product.name}
                  </span>
                  <span
                    className={`rounded-full px-3 py-1 font-archivo text-[0.6rem] font-bold uppercase tracking-[0.14em] ${
                      product.featured ? "bg-forest-800 text-lime" : "bg-lime/12 text-lime"
                    }`}
                  >
                    {product.tagline}
                  </span>
                </div>

                <div className="relative mt-6 flex items-end gap-1.5">
                  <span className={`font-archivo text-lg font-semibold ${product.featured ? "text-forest-700" : "text-cream/55"}`}>
                    R$
                  </span>
                  <span className="font-display text-6xl font-extrabold leading-none">{product.price}</span>
                  <span className={`mb-1.5 font-archivo text-sm ${product.featured ? "text-forest-700" : "text-cream/55"}`}>
                    /mês
                  </span>
                </div>

                <p className={`relative mt-4 text-sm leading-relaxed ${product.featured ? "text-forest-700/85" : "text-cream/60"}`}>
                  {product.description}
                </p>

                <ul className="relative mt-6 flex flex-1 flex-col gap-3">
                  {product.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm">
                      <span
                        className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${
                          product.featured ? "bg-forest-800 text-lime" : "bg-lime/15 text-lime"
                        }`}
                      >
                        <CheckIcon className="h-3 w-3" />
                      </span>
                      <span className={product.featured ? "text-forest-800" : "text-cream/80"}>{feature}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contato"
                  className={`relative mt-8 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 font-archivo text-sm font-bold uppercase tracking-[0.06em] transition ${
                    product.featured
                      ? "bg-forest-800 text-cream hover:bg-forest-900"
                      : "border border-lime/30 text-lime hover:bg-lime hover:text-forest-800"
                  }`}
                >
                  Quero este plano <ArrowIcon className="h-4 w-4" />
                </a>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="mt-6 text-center font-archivo text-xs uppercase tracking-[0.1em] text-cream/35">
            Valores de referência · ajustáveis conforme o seu plano final
          </p>
        </Reveal>
      </div>
    </section>
  );
}
