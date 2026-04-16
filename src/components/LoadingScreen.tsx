import { useEffect, useState } from "react";

type LoadingScreenProps = {
  durationMs?: number;
};

export function LoadingScreen({ durationMs = 2500 }: LoadingScreenProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, durationMs);

    return () => window.clearTimeout(timer);
  }, [durationMs]);

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-background">
      <div className="absolute inset-0 bg-background/20" />

      <img
        src="/assets/images/loading2.png"
        alt="Loading"
        className="h-full w-auto object-cover"
        draggable={false}
      />
    </div>
  );
}
