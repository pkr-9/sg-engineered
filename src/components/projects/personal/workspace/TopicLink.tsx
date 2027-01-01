import type { ReactNode } from "react";
import { useLinkClickHandler, useLocation } from "react-router-dom";

type Props = { id: string; children: ReactNode; current?: boolean; className?: string };

// A relative fragment works before hydration and preserves the reading mode and directory URL.
export function TopicLink({ id, children, current, className }: Props) {
  const { search } = useLocation();
  const hash = "#" + id;
  const onClick = useLinkClickHandler<HTMLAnchorElement>({ search, hash });
  return (
    <a href={hash} onClick={onClick} aria-current={current ? "location" : undefined} className={className}>
      {children}
    </a>
  );
}
