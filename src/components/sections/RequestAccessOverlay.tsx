import { LockKeyhole } from "lucide-react";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type RequestAccessOverlayProps = {
  className?: string;
};

export default function RequestAccessOverlay({
  className,
}: RequestAccessOverlayProps) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 z-30 flex items-center justify-center bg-gradient-to-br from-slate-950/85 via-slate-700/55 to-zinc-950/85 opacity-0 backdrop-blur-[2px] grayscale transition-all duration-300 group-hover:pointer-events-auto group-hover:opacity-100",
        className,
      )}
    >
      <div className="flex flex-col items-center gap-3 rounded-xl border border-white/15 bg-black/20 px-5 py-4 text-center shadow-2xl backdrop-blur-md">
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white">
          <LockKeyhole className="h-5 w-5" />
        </span>
        <Button
          size="sm"
          className="border border-white/30 bg-white/10 text-white backdrop-blur-md transition hover:bg-white hover:text-black"
          asChild
        >
          <Link to="/contact">Request Access</Link>
        </Button>
      </div>
    </div>
  );
}
