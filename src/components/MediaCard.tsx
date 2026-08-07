import { useState } from "react";
import { PlayIcon } from "./icons";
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
  const hasExplicitHeight = className.includes("h-full") || className.includes("h-");
  const style = hasExplicitHeight ? {} : { aspectRatio: tall ? "3 / 4" : "16 / 10" };
  const hasMedia = Boolean(videoSrc || imageSrc) && !failed;

  return (
    <div
      className={`group relative w-full max-w-full overflow-hidden rounded-2xl border border-lime/15 grain ${className}`}
      style={style}
    >
      {hasMedia && videoSrc ? (
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src={videoSrc}
          poster={poster}
          autoPlay
          muted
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

      {play && !(hasMedia && videoSrc) && (
        <div className="absolute inset-0 grid place-items-center">
          <span className="relative grid h-16 w-16 place-items-center rounded-full bg-lime text-forest-800 transition group-hover:scale-105">
            <span className="absolute inset-0 animate-pulse-ring rounded-full bg-lime" />
            <PlayIcon className="h-6 w-6 translate-x-0.5" />
          </span>
        </div>
      )}

      <div className="absolute left-4 top-4 flex items-center gap-2">
        <span className="h-2 w-2 animate-pulse rounded-full bg-lime" />
        <span className="eyebrow text-[0.6rem] text-lime/90">REC</span>
      </div>

      <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
        <span className="font-archivo text-xs uppercase tracking-[0.2em] text-cream/55">{label}</span>
      </div>
    </div>
  );
}
