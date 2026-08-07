import { useEffect, useRef, useState } from "react";
import { PlayIcon, VolumeOffIcon, VolumeOnIcon } from "./icons";
import { SignoWatermark } from "./brand/MovesLogo";

type MediaCardProps = {
  label: string;
  play?: boolean;
  tall?: boolean;
  className?: string;
  videoSrc?: string;
  imageSrc?: string;
  poster?: string;
};

export function MediaCard({
  label,
  play = false,
  tall = false,
  className = "",
  videoSrc,
  imageSrc,
  poster,
}: MediaCardProps) {
  const [failed, setFailed] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const hasExplicitHeight = className.includes("h-full") || className.includes("h-");
  const style = hasExplicitHeight ? {} : { aspectRatio: tall ? "3 / 4" : "16 / 10" };
  const hasMedia = Boolean(videoSrc || imageSrc) && !failed;
  const isVideo = hasMedia && Boolean(videoSrc);

  // Tenta iniciar com som; navegadores bloqueiam autoplay com áudio sem
  // interação prévia, então cai para mudo automaticamente se for recusado.
  useEffect(() => {
    const el = videoRef.current;
    if (!isVideo || !el) return;
    el.muted = false;
    const attempt = el.play();
    if (attempt && typeof attempt.then === "function") {
      attempt.catch(() => {
        el.muted = true;
        setMuted(true);
        el.play().catch(() => {});
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isVideo]);

  useEffect(() => {
    if (!isVideo || !videoRef.current) return;
    if (playing) {
      videoRef.current.play().catch(() => {});
    } else {
      videoRef.current.pause();
    }
  }, [playing, isVideo]);

  const toggleMute = (event: React.MouseEvent) => {
    event.stopPropagation();
    const el = videoRef.current;
    if (!el) return;
    const next = !el.muted;
    el.muted = next;
    setMuted(next);
  };

  return (
    <div
      className={`group relative w-full max-w-full overflow-hidden rounded-2xl border border-lime/15 grain ${className} ${isVideo ? "cursor-pointer" : ""}`}
      style={style}
      onClick={isVideo ? () => setPlaying((current) => !current) : undefined}
      role={isVideo ? "button" : undefined}
      aria-label={isVideo ? (playing ? "Pausar vídeo" : "Reproduzir vídeo") : undefined}
    >
      {isVideo ? (
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover"
          src={videoSrc}
          poster={poster}
          loop
          playsInline
          onError={() => setFailed(true)}
        />
      ) : hasMedia && imageSrc ? (
        <img
          className="absolute inset-0 h-full w-full object-cover"
          src={imageSrc}
          alt={label}
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-forest-600 via-forest-800 to-[#0E1A12]" />
      )}
      {!hasMedia && (
        <>
          <div className="absolute -right-6 -top-6 h-40 w-40 rounded-full bg-lime/10 blur-2xl" />
          <SignoWatermark className="opacity-60" opacityClassName="opacity-[0.18]" />
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute inset-x-0 h-24 animate-scan bg-gradient-to-b from-lime/0 via-lime/10 to-lime/0" />
          </div>
        </>
      )}
      <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#0E1A12] via-[#0E1A12]/40 to-transparent" />

      {isVideo ? (
        !playing && (
          <div className="absolute inset-0 grid place-items-center">
            <span className="relative grid h-16 w-16 place-items-center rounded-full bg-lime text-forest-800">
              <PlayIcon className="h-6 w-6 translate-x-0.5" />
            </span>
          </div>
        )
      ) : (
        play && (
          <div className="absolute inset-0 grid place-items-center">
            <span className="relative grid h-16 w-16 place-items-center rounded-full bg-lime text-forest-800 transition group-hover:scale-105">
              <span className="absolute inset-0 animate-pulse-ring rounded-full bg-lime" />
              <PlayIcon className="h-6 w-6 translate-x-0.5" />
            </span>
          </div>
        )
      )}

      <div className="absolute left-4 top-4 flex items-center gap-2">
        <span className="h-2 w-2 animate-pulse rounded-full bg-lime" />
        <span className="eyebrow text-[0.6rem] text-lime/90">REC</span>
      </div>

      <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
        <span className="font-archivo text-xs uppercase tracking-[0.2em] text-cream/55">{label}</span>
        {isVideo &&
          (muted ? (
            <button
              type="button"
              onClick={toggleMute}
              className="relative flex shrink-0 items-center gap-2 rounded-full bg-lime px-4 py-2.5 font-archivo text-xs font-bold uppercase tracking-[0.08em] text-forest-800 transition hover:-translate-y-0.5"
              aria-label="Ativar som"
            >
              <span className="absolute inset-0 -z-10 animate-pulse-ring rounded-full bg-lime" />
              <VolumeOffIcon className="h-4 w-4" />
              Ativar som
            </button>
          ) : (
            <button
              type="button"
              onClick={toggleMute}
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-forest-900/60 text-cream backdrop-blur transition hover:bg-forest-900/80"
              aria-label="Silenciar vídeo"
            >
              <VolumeOnIcon className="h-4 w-4" />
            </button>
          ))}
      </div>
    </div>
  );
}
