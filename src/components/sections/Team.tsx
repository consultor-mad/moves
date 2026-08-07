import { useState } from "react";
import { BRAND_VALUES, TEAM } from "../../data/site";
import { InstagramIcon } from "../icons";
import { SignoWatermark } from "../brand/MovesLogo";
import { Reveal } from "../Reveal";

function TeamPhoto({ name, photo }: { name: string; photo?: string }) {
  const [failed, setFailed] = useState(false);
  const showPhoto = photo && !failed;

  return (
    <div className="relative grain" style={{ aspectRatio: "3 / 4" }}>
      {showPhoto ? (
        <img
          src={photo}
          alt={name}
          className="absolute inset-0 h-full w-full object-cover"
          onError={() => setFailed(true)}
        />
      ) : (
        <>
          <div className="absolute inset-0 bg-gradient-to-br from-forest-600 to-forest-900" />
          <SignoWatermark opacityClassName="opacity-[0.22] bg-lime" />
          <div className="absolute inset-0 grid place-items-center">
            <span className="font-display text-5xl font-extrabold text-lime/80">
              {name
                .split(" ")
                .map((part) => part[0])
                .join("")}
            </span>
          </div>
          <span className="absolute bottom-3 left-3 font-archivo text-[0.6rem] uppercase tracking-[0.18em] text-cream/70">
            Foto · {name.split(" ")[0]}
          </span>
        </>
      )}
    </div>
  );
}

export function Team() {
  return (
    <section id="quem-somos" className="relative z-0 overflow-hidden py-24 md:py-32">
      <div className="absolute inset-0 -z-10 bg-cream" />
      <SignoWatermark
        className="left-[-8%] top-[-10%] h-[120%] w-[45%]"
        opacityClassName="opacity-[0.06]"
        colorClassName="bg-forest-800"
      />

      <div className="container-x text-forest-800">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <div className="flex items-center gap-3 text-forest-600">
                <span className="eyebrow">Quem somos</span>
                <span className="h-px w-16 bg-forest-600/40" />
              </div>
            </Reveal>

            <Reveal delay={80}>
              <h2 className="display mt-5 text-[clamp(2rem,5vw,3.5rem)] text-forest-800">
                Performance sem
                <br />
                fronteiras de <span className="text-forest-600">CEP.</span>
              </h2>
            </Reveal>
          </div>

          <Reveal delay={140} className="lg:col-span-5">
            <p className="leading-relaxed text-forest-700/80">
              A MOVES nasceu para levar preparação física de alto nível a qualquer lugar do Brasil. Unimos desempenho
              esportivo e qualidade de vida em um acompanhamento que entende o seu dia a dia — porque resultado de
              verdade se constrói no detalhe.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {TEAM.map((member, index) => (
            <Reveal key={member.name} delay={110 * index}>
              <div className="group flex flex-col gap-6 rounded-2xl border border-forest-800/10 bg-white p-6 transition hover:shadow-xl sm:flex-row">
                <div className="relative w-full shrink-0 overflow-hidden rounded-xl sm:w-44">
                  <TeamPhoto name={member.name} photo={member.photo} />
                </div>

                <div className="flex flex-col">
                  <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-forest-800">
                    {member.name}
                  </h3>
                  <p className="mt-1 font-archivo text-xs uppercase tracking-[0.12em] text-forest-600">{member.role}</p>
                  <p className="mt-4 text-sm leading-relaxed text-forest-700/75">{member.bio}</p>
                  <span className="mt-4 inline-flex items-center gap-2 font-archivo text-sm font-semibold text-forest-600">
                    <InstagramIcon className="h-4 w-4" /> {member.handle}
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <div className="mt-12 flex flex-wrap items-center gap-3">
            <span className="eyebrow mr-2 text-forest-600">O que a marca entrega</span>
            {BRAND_VALUES.map((value) => (
              <span
                key={value}
                className="rounded-full border border-forest-800/15 bg-forest-800/[0.03] px-4 py-2 font-archivo text-xs font-semibold uppercase tracking-[0.1em] text-forest-700"
              >
                {value}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
