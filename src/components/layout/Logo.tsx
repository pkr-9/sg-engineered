import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
}

export function Logo({ className }: LogoProps) {
  return (
    <Link
      to="/"
      className={cn("group flex items-center gap-3 select-none", className)}
      aria-label="SG Engineered Home"
    >
      {/* Typography */}
      <div className="flex flex-col justify-center leading-none">
        <span className="text-xl font-bold tracking-tight text-foreground transition-colors group-hover:text-primary">
          SG
        </span>
        <span className="text-[0.6rem] font-bold uppercase tracking-[0.25em] text-muted-foreground/80 group-hover:text-primary/80 transition-colors">
          Engineered
        </span>
      </div>
    </Link>
  );
}
