import { HERO_HIGHLIGHTS } from "../../data/site";
import { ArrowIcon, CheckIcon } from "../icons";
import { SignoWatermark } from "../brand/MovesLogo";
import { EyebrowLine } from "../EyebrowLine";
import { MediaCard } from "../MediaCard";
import { Reveal } from "../Reveal";

export function Hero() {
  return (
    <section id="inicio" className="relative z-0 overflow-hidden pt-[72px]">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-forest-900 via-forest-800 to-forest-900" />
        <SignoWatermark className="absolute right-[-10%] top-0 h-[120%] w-[70%] opacity-70" opacityClassName="opacity-[0.14]" />
        <div className="absolute left-[-20%] top-1/3 h-96 w-96 rounded-full bg-lime/5 blur-3xl" />
      </div>

      <div className="container-x grid items-center gap-12 py-16 md:py-24 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Reveal>
            <div className="flex items-center gap-3 text-lime">
              <span className="eyebrow">Apenas Movimente-se</span>
              <EyebrowLine />
            </div>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="display mt-6 text-[clamp(2.7rem,8vw,6rem)]">
              Treine forte.
              <br />
              <span className="text-lime">Jogue melhor.</span>
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-cream/70 md:text-lg">
              Consultoria de preparação física para atletas. Metodologia híbrida e{" "}
              <span className="text-cream">100% personalizada</span> — alta performance em cada movimento, com mais
              desempenho e menos dores pós-jogo.
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a href="#contato" className="btn btn-lime">
                Quero treinar com a MOVES <ArrowIcon className="h-4 w-4" />
              </a>
              <a href="#metodologia" className="btn btn-ghost">
                Conheça a metodologia
              </a>
            </div>
          </Reveal>

          <Reveal delay={320}>
            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4">
              {HERO_HIGHLIGHTS.map((item) => (
                <div key={item} className="flex items-center gap-2.5">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-lime/15 text-lime">
                    <CheckIcon className="h-3.5 w-3.5" />
                  </span>
                  <span className="font-archivo text-sm uppercase tracking-[0.08em] text-cream/75">{item}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-5">
          <Reveal delay={200} className="relative">
            <MediaCard
              label="Reel · treino híbrido"
              play
              tall
              className="animate-floaty"
              videoSrc="/assets/video/hero-reel.mp4"
            />
            <div className="absolute -bottom-6 -left-6 hidden rounded-2xl bg-lime px-5 py-4 text-forest-800 shadow-xl sm:block">
              <p className="font-display text-2xl font-extrabold leading-none">VÔLEI</p>
              <p className="mt-1 font-archivo text-[0.62rem] uppercase tracking-[0.18em]">Produto especialista</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
