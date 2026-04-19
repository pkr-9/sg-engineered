import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

interface FloatingLogoProps {
  className?: string;
}
// for clearer logo visibility, implement a light gray gradient background behind the logo.
export function FloatingLogo({ className }: FloatingLogoProps) {
  return (
    <div className="pointer-events-auto fixed left-6 top-5 z-40 hidden xl:block">
      <Link
        to="/"
        className={cn("group flex items-center gap-3 select-none", className)}
        aria-label="SG Engineered Home"
      >
        <img
          src="/assets/images/logo.png"
          alt="SG Engineered Logo"
          className="h-16 w-auto object-cover 2xl:h-20"
          draggable={false}
        />
      </Link>
    </div>
  );
}
