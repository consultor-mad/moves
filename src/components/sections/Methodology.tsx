import { useState } from "react";
import { METHODOLOGY_STEPS, TRAINING_PILLARS } from "../../data/site";
import { ArrowIcon, MethodIcon } from "../icons";
import { EyebrowLine } from "../EyebrowLine";
import { SignoWatermark } from "../brand/MovesLogo";
import { Reveal } from "../Reveal";

export function Methodology() {
  const [activePillar, setActivePillar] = useState(0);

  return (
    <section id="metodologia" className="relative py-24 md:py-32">
      <div className="container-x">
        <div className="max-w-2xl">
          <Reveal>
            <div className="flex items-center gap-3 text-lime">
              <span className="eyebrow">Metodologia</span>
              <EyebrowLine />
            </div>
          </Reveal>

          <Reveal delay={80}>
            <h2 className="display mt-5 text-[clamp(2rem,5vw,3.5rem)]">
              Ciência do treino,
              <br />
              leitura de <span className="text-lime">cada atleta.</span>
            </h2>
          </Reveal>

          <Reveal delay={140}>
            <p className="mt-6 leading-relaxed text-cream/65">
              Nada de copia e cola. Cada cliente é tratado como único — a personalização é o nosso valor inegociável.
              Veja como transformamos avaliação em evolução real.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {METHODOLOGY_STEPS.map((step, index) => (
            <Reveal key={step.n} delay={90 * index}>
              <div className="card-dark grain relative h-full overflow-hidden p-7 transition duration-300 hover:-translate-y-1.5 hover:border-lime/40">
                <span className="font-display text-5xl font-extrabold text-lime/15">{step.n}</span>
                <span className="mt-4 grid h-11 w-11 place-items-center rounded-xl bg-lime/12 text-lime">
                  <MethodIcon type={step.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-xl font-bold uppercase tracking-tight">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-cream/60">{step.description}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-12 lg:items-stretch">
          <Reveal className="lg:col-span-5">
            <div className="grain relative flex h-full min-h-[320px] flex-col justify-between overflow-hidden rounded-2xl border border-lime/15 bg-gradient-to-br from-forest-700 via-forest-800 to-[#0E1A12] p-8">
              <SignoWatermark className="opacity-60" opacityClassName="opacity-[0.12]" />
              <span className="eyebrow text-lime/80">Metodologia MOVES</span>
              <p className="display text-[clamp(1.7rem,3vw,2.4rem)] leading-[1.05] text-cream">
                Seu treino não é <span className="text-lime">cópia de ninguém.</span>
              </p>
              <p className="max-w-sm text-sm leading-relaxed text-cream/60">
                Cada plano nasce da sua avaliação, do seu esporte e da sua rotina — e muda toda semana com você.
              </p>
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-7">
            <div className="rounded-2xl border border-lime/12 bg-forest-900/40 p-2">
              {TRAINING_PILLARS.map(([title, description], index) => {
                const active = activePillar === index;
                return (
                  <button
                    key={title}
                    type="button"
                    onClick={() => setActivePillar(index)}
                    className={`block w-full rounded-xl px-6 py-5 text-left transition ${
                      active ? "bg-lime/[0.08]" : "hover:bg-white/[0.02]"
                    }`}
                    aria-expanded={active}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <span
                        className={`font-display text-lg font-bold uppercase tracking-tight ${
                          active ? "text-lime" : "text-cream"
                        }`}
                      >
                        {title}
                      </span>
                      <span className={`text-lime transition-transform ${active ? "rotate-90" : ""}`}>
                        <ArrowIcon className="h-4 w-4" />
                      </span>
                    </div>
                    <div
                      className="grid transition-all duration-300"
                      style={{ gridTemplateRows: active ? "1fr" : "0fr" }}
                    >
                      <div className="overflow-hidden">
                        <p className="pt-3 text-sm leading-relaxed text-cream/65">{description}</p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
