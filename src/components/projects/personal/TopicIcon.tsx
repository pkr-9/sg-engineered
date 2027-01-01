import type { FinanceTopic } from "@/data/financetracker/topics";

const glyphs = {
  overview: (
    <>
      <path d="M7 22 26 7l19 15v20a3 3 0 0 1-3 3H31V31H21v14H10a3 3 0 0 1-3-3Z" />
      <path d="M6 18 26 2l20 16" stroke="white" strokeWidth="3" strokeLinecap="round" fill="none" opacity=".6" />
    </>
  ),
  scenarios: (
    <>
      <path d="M7 13Q17 9 26 16Q35 9 45 13V40Q34 37 26 43Q18 37 7 40Z" fillOpacity=".7" />
      <path d="M10 9Q18 7 24 13V37Q18 32 10 34ZM42 9Q34 7 28 13V37Q34 32 42 34Z" />
      <path d="M14 16L20 18M14 22L20 24M32 18L38 16M32 24L38 22" stroke="#2560cf" strokeWidth="2.2" strokeLinecap="round" />
    </>
  ),
  features: (
    <>
      <rect x="8" y="8" width="15" height="15" rx="4" />
      <rect x="29" y="8" width="15" height="15" rx="7.5" opacity=".7" />
      <rect x="8" y="29" width="15" height="15" rx="4" opacity=".7" />
      <rect x="29" y="29" width="15" height="15" rx="4" />
    </>
  ),
  engineering: (
    <>
      <rect x="5" y="8" width="42" height="36" rx="7" fill="#1d184b" stroke="white" strokeOpacity=".58" />
      <path d="M10 15h2m4 0h2m4 0h2" stroke="#d7bbff" strokeWidth="2.5" strokeLinecap="round" />
      <path d="m14 23 7 6-7 6m12 0h11" fill="none" stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  technology: (
    <>
      <path d="m5 34 21 11 21-11-5-3-16 8-16-8Z" opacity=".5" />
      <path d="m5 25 21 11 21-11-5-3-16 8-16-8Z" opacity=".75" />
      <path d="m5 16 21-10 21 10-21 11Z" />
    </>
  ),
  testing: (
    <>
      <rect x="10" y="10" width="32" height="36" rx="6" />
      <rect x="18" y="6" width="16" height="9" rx="4" fill="#823d24" />
      <path d="m18 29 5 5 11-12" fill="none" stroke="#217853" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  screenshots: (
    <>
      <rect x="6" y="10" width="33" height="29" rx="5" transform="rotate(-11 23 25)" opacity=".68" />
      <rect x="12" y="14" width="35" height="29" rx="5" />
      <circle cx="22" cy="23" r="4" fill="#ff9352" />
      <path d="M15 37 24 29 29 33 36 24 44 34V38Q44 40 42 40H17Q15 40 15 37" fill="#733aa9" />
    </>
  ),
} satisfies Record<FinanceTopic | "overview", JSX.Element>;

export function TopicIcon({ topic }: { topic: keyof typeof glyphs }) {
  return (
    <span className={`sgos-icon sgos-icon-${topic}`} aria-hidden="true">
      <svg viewBox="0 0 52 52" fill="white">{glyphs[topic]}</svg>
    </span>
  );
}
