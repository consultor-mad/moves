import { useState, type FormEvent } from "react";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from "../../data/site";
import { SignoWatermark } from "../brand/MovesLogo";
import { EyebrowLine } from "../EyebrowLine";
import { ArrowIcon, CheckIcon, InstagramIcon } from "../icons";

type FormState = {
  nome: string;
  email: string;
  whats: string;
  objetivo: string;
  msg: string;
};

const initialForm: FormState = {
  nome: "",
  email: "",
  whats: "",
  objetivo: "Vôlei",
  msg: "",
};

const fieldClass =
  "w-full rounded-xl border border-lime/15 bg-forest-900/50 px-4 py-3.5 text-sm text-cream placeholder:text-cream/35 outline-none transition focus:border-lime/60 focus:ring-2 focus:ring-lime/20";

export function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState<FormState>(initialForm);

  const update = (key: keyof FormState, value: string) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    setSent(true);
  };

  return (
    <section id="contato" className="relative py-24 md:py-32">
      <div className="container-x">
        <div className="overflow-hidden rounded-3xl border border-lime/15">
          <div className="grid lg:grid-cols-12">
            <div className="relative grain bg-gradient-to-br from-forest-700 to-forest-900 p-9 md:p-12 lg:col-span-5">
              <SignoWatermark className="right-[-25%] bottom-[-10%] h-[120%] w-[80%]" opacityClassName="opacity-[0.12] bg-lime" />

              <div className="relative">
                <div className="flex items-center gap-3 text-lime">
                  <span className="eyebrow">Contato</span>
                  <EyebrowLine />
                </div>

                <h2 className="display mt-5 text-[clamp(1.9rem,4vw,3rem)]">
                  Comece <span className="text-lime">hoje.</span>
                </h2>

                <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream/65">
                  Conte seu objetivo e a gente monta o caminho. Atendimento 100% online, em todo o Brasil — resposta
                  rápida pelo WhatsApp.
                </p>

                <div className="mt-9 flex flex-col gap-4">
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-3 font-archivo text-sm text-cream/85 transition hover:text-lime"
                  >
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-lime/12 text-lime">
                      <InstagramIcon className="h-4 w-4" />
                    </span>
                    {INSTAGRAM_HANDLE}
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-forest-900/60 p-9 md:p-12 lg:col-span-7">
              {sent ? (
                <div className="flex h-full flex-col items-center justify-center py-10 text-center">
                  <span className="grid h-16 w-16 place-items-center rounded-full bg-lime/15 text-lime">
                    <CheckIcon className="h-8 w-8" />
                  </span>
                  <h3 className="display mt-6 text-3xl">Recebido!</h3>
                  <p className="mt-3 max-w-sm text-sm text-cream/65">
                    Obrigado pelo contato. Em breve a equipe MOVES retorna com o próximo passo do seu plano.
                  </p>
                  <button
                    type="button"
                    className="btn btn-ghost mt-8"
                    onClick={() => {
                      setSent(false);
                      setForm(initialForm);
                    }}
                  >
                    Enviar outra mensagem
                  </button>
                </div>
              ) : (
                <form className="grid gap-5" onSubmit={onSubmit}>
                  <div className="grid gap-5 md:grid-cols-2">
                    <label className="grid gap-2">
                      <span className="font-archivo text-xs uppercase tracking-[0.12em] text-cream/55">Nome</span>
                      <input
                        className={fieldClass}
                        placeholder="Seu nome"
                        value={form.nome}
                        onChange={(event) => update("nome", event.target.value)}
                        required
                      />
                    </label>
                    <label className="grid gap-2">
                      <span className="font-archivo text-xs uppercase tracking-[0.12em] text-cream/55">WhatsApp</span>
                      <input
                        className={fieldClass}
                        placeholder="(00) 00000-0000"
                        value={form.whats}
                        onChange={(event) => update("whats", event.target.value)}
                        required
                      />
                    </label>
                  </div>

                  <label className="grid gap-2">
                    <span className="font-archivo text-xs uppercase tracking-[0.12em] text-cream/55">E-mail</span>
                    <input
                      type="email"
                      className={fieldClass}
                      placeholder="voce@email.com"
                      value={form.email}
                      onChange={(event) => update("email", event.target.value)}
                      required
                    />
                  </label>

                  <fieldset className="grid gap-3">
                    <legend className="font-archivo text-xs uppercase tracking-[0.12em] text-cream/55">Seu objetivo</legend>
                    <div className="flex flex-wrap gap-3">
                      {["Vôlei", "Desempenho esportivo", "Qualidade de vida"].map((option) => (
                        <label
                          key={option}
                          className={`cursor-pointer rounded-full border px-4 py-2 font-archivo text-xs uppercase tracking-[0.08em] transition ${
                            form.objetivo === option
                              ? "border-lime bg-lime/10 text-lime"
                              : "border-lime/15 text-cream/65 hover:border-lime/40"
                          }`}
                        >
                          <input
                            type="radio"
                            name="objetivo"
                            value={option}
                            checked={form.objetivo === option}
                            onChange={(event) => update("objetivo", event.target.value)}
                            className="sr-only"
                          />
                          {option}
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <label className="grid gap-2">
                    <span className="font-archivo text-xs uppercase tracking-[0.12em] text-cream/55">Mensagem</span>
                    <textarea
                      className={`${fieldClass} min-h-32 resize-none`}
                      placeholder="Conte um pouco sobre sua rotina e o que você busca..."
                      value={form.msg}
                      onChange={(event) => update("msg", event.target.value)}
                    />
                  </label>

                  <button type="submit" className="btn btn-lime mt-2 w-full justify-center md:w-auto">
                    Enviar mensagem <ArrowIcon className="h-4 w-4" />
                  </button>

                  <p className="text-xs leading-relaxed text-cream/35">
                    Formulário demonstrativo — conecte ao seu WhatsApp ou e-mail para receber os contatos.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
