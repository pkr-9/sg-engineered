import { PortfolioImage } from "@/components/PortfolioImage";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link to="/" className={cn("brand-lockup", className)} aria-label="SG Engineered home">
      <PortfolioImage src="/assets/images/logo.png" width="48" height="48" alt="" draggable={false} />
      <span><strong>SG</strong> Engineered</span>
    </Link>
  );
}
