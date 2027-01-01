import { useState, type ComponentPropsWithoutRef, type ReactNode } from "react";

type Props = ComponentPropsWithoutRef<"img"> & { src: string; alt: string; fallback?: ReactNode };

export function PortfolioImage({ fallback, ...image }: Props) {
  const [failed, setFailed] = useState<string>();
  if (failed === image.src) {
    return fallback ?? (image.alt
      ? <span className="block rounded-xl border bg-card p-5 text-sm text-muted-foreground">{image.alt}</span>
      : null);
  }
  return (
    <img {...image} onError={() => setFailed(image.src)} ref={element => {
      // A direct visit can complete (and fail) before hydration attaches onError.
      if (element?.complete && !element.naturalWidth) setFailed(image.src);
    }} />
  );
}
