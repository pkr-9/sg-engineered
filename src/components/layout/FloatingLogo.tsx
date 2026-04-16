import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

interface FloatingLogoProps {
  className?: string;
}
// for clearer logo visibility, implement a light gray gradient background behind the logo.
export function FloatingLogo({ className }: FloatingLogoProps) {
  return (
    <div className="fixed top-4 left-6 z-50 pointer-events-auto">
      <Link
        to="/"
        className={cn("group flex items-center gap-3 select-none", className)}
        aria-label="SG Engineered Home"
      >
        <img
          src="/assets/images/logo.png"
          alt="SG Engineered Logo"
          className="h-20 w-auto object-cover"
          draggable={false}
        />
      </Link>
    </div>
  );
}
