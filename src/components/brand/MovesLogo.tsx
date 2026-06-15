type MovesSignoProps = {
  className?: string;
  colorClassName?: string;
};

/** Signo da marca MOVES — usa a imagem oficial com máscara para herdar a cor do tema. */
export function MovesSigno({
  className = "h-5 w-8",
  colorClassName = "bg-lime",
}: MovesSignoProps) {
  return (
    <span
      className={`signo-mask inline-block shrink-0 ${colorClassName} ${className}`}
      aria-hidden="true"
    />
  );
}

type MovesLogoProps = {
  className?: string;
  markClassName?: string;
  textClassName?: string;
  showText?: boolean;
};

export function MovesLogo({
  className = "h-[34px] md:h-[38px] w-auto",
}: MovesLogoProps) {
  return (
    <img
      src="/assets/moves-logo.png"
      alt="MOVES"
      className={`object-contain ${className}`}
    />
  );
}

type SignoWatermarkProps = {
  className?: string;
  opacityClassName?: string;
  colorClassName?: string;
};

/** Padrão decorativo de fundo com o signo da marca. */
export function SignoWatermark({
  className = "",
  opacityClassName = "opacity-[0.12]",
  colorClassName = "bg-lime",
}: SignoWatermarkProps) {
  const positions = [
    "left-[8%] top-[12%] h-24 w-36",
    "left-[38%] top-[42%] h-20 w-28",
    "right-[6%] top-[18%] h-28 w-40",
    "right-[18%] bottom-[10%] h-24 w-36",
    "left-[22%] bottom-[8%] h-20 w-28",
  ];

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {positions.map((position, index) => (
        <MovesSigno
          key={position}
          className={`absolute ${position} ${opacityClassName} ${index % 2 === 0 ? "rotate-[-8deg]" : "rotate-[6deg]"}`}
          colorClassName={colorClassName}
        />
      ))}
    </div>
  );
}
