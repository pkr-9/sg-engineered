import { useEffect, useRef } from "react";
import { track } from "@/spatial/input";
import { layers } from "@/data/architecture";
import { Board, Materials } from "./Hardware";


const center = 337;
const spacing = 73;
const offset = (i: number) => i - (layers.length - 1) / 2;
const y = (i: number) => center + offset(i) * spacing;
const clamp = (n: number) => Math.min(1, Math.max(0, n));

export default function Architecture() {
  const figure = useRef<HTMLElement>(null);

  useEffect(() => {
    const scene = figure.current!;
    const media = window.matchMedia("(min-width: 64rem) and (min-height: 40rem) and (prefers-reduced-motion: no-preference)");
    const parts = layers.map(({ id }) => ({
      copy: document.getElementById(`layer-${id}`)!,
      plate: scene.querySelector<SVGGElement>(`[data-board="${id}"]`)!,
      lead: scene.querySelector<SVGLineElement>(`[data-lead="${id}"]`)!,
      label: scene.querySelector<HTMLAnchorElement>(`[href="#layer-${id}"]`)!,
    }));
    let previous = "";
    return track(scene, ({ travel }) => {
      const focus = window.innerHeight * .54;
      const positions = parts.map(({ copy }) => {
        const { top, height } = copy.getBoundingClientRect();
        return top + height / 2 - focus;
      });
      const enabled = media.matches;
      // Pointer light changes should not rewrite the same eighteen SVG coordinates.
      const state = enabled ? positions.join(",") : String(travel);
      if (state === previous) return;
      previous = state;
      const open = enabled ? clamp(1 - positions[0] / (focus * 1.25)) : 0;
      const progress = enabled ? clamp(-positions[positions.length - 1] / (focus * .49)) : 0;
      const close = progress * progress * (3 - 2 * progress);
      const gap = spacing + open * 15 - close * 47;
      const nearest = positions.reduce((best, pos, i) => Math.abs(pos) < Math.abs(positions[best]) ? i : best, 0);
      const active = enabled && open > .68 && close < .6 ? nearest : -1;

      parts.map(({ plate, lead, label, copy }, index) => {
        const weight = enabled ? Math.max(0, 1 - Math.abs(positions[index]) / (focus * .65)) : 0;
        // Settle onto the base grid as the document carries the figure away.
        const lift = offset(index) * (gap - spacing) + close * 132;
        const labelY = y(index) + close * (106 - offset(index) * 16);
        plate.style.transform = `translate(${-33 * weight}px, ${lift}px)`;
        lead.setAttribute("y1", String(y(index) + 6 + lift));
        lead.setAttribute("y2", String(labelY));
        lead.setAttribute("x1", String(491 - 33 * weight));
        label.style.top = `${labelY / 7}%`;
        for (const element of [plate, label, copy]) {
          element.toggleAttribute("data-current", active === index);
        }
      });
      scene.toggleAttribute("data-assembled", close > .95);
    });
  }, []);

  return (
    <figure className="architecture" ref={figure} aria-labelledby="model-title">
      <div className="model">
        <svg viewBox="0 0 700 700" aria-hidden="true" focusable="false">
          <Materials />
          <ellipse cx="281" cy="544" rx="280" ry="154" fill="url(#halo)" opacity=".45" />
          <g className="model-grid" transform="translate(281 538) matrix(.86 .34 -.7 .4 0 0)" fill="none">
            {[180,210,242].map(size => <rect key={size} x={-size} y={-size+30} width={2*size} height={2*size-60} rx="12" />)}
            <path d="M-315 0h630M0 -310v620" strokeDasharray="5 9" />
          </g>
          <g className="guide-rails" strokeDasharray="4 8">
            {[89,230,330,472].map((x,i) => (
              <path key={x} d={`M${x} ${[110,40,74,114][i]}V${[552,485,658,572][i]}`} />
            ))}
          </g>
          {layers.map(({ id }, index) => (
            <g key={id} className="leader">
              <line data-lead={id} x1="491" y1={y(index)+6} x2="539" y2={y(index)} />
            </g>
          ))}
          {/* Draw back to front, keeping the upper surface above each lower one. */}
          {layers.map(({ id }, index) => (
            <g key={id} transform={`translate(281 ${y(index)})`}>
              <g data-board={id}>
                <ellipse cx="0" cy="45" rx="230" ry="88" fill="url(#halo)" opacity=".42" />
                <Board id={id} />
              </g>
            </g>
          )).reverse()}
        </svg>
        {layers.map(({ id, label }, i) => (
          <a key={id} href={`#layer-${id}`} className="model-label" style={{ top: `${y(i) / 7}%` }}>
            {label}
          </a>
        ))}
      </div>
      <figcaption id="model-title">Conceptual software architecture</figcaption>
    </figure>
  );
}
