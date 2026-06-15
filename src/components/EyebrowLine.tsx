export function EyebrowLine({ className = "" }: { className?: string }) {
  return (
    <span className={`relative inline-flex h-px w-16 overflow-hidden ${className}`} aria-hidden="true">
      <span className="absolute inset-y-0 left-0 w-full bg-lime/30" />
      <span className="absolute inset-y-0 left-0 w-1/3 animate-dash bg-lime" />
    </span>
  );
}
