import { edges, getNode, type MapNode } from "./model";

export function Connections({ selected }: { selected: MapNode }) {
  const engineering = selected.layer === "engineering";
  return (
    <svg className="tl-wires" width="840" height="420" viewBox="0 0 840 420" aria-hidden>
      {edges[selected.layer].map(({ from, to, label, vertical }) => {
        const a = getNode(from);
        const b = getNode(to);
        const dir = Math.sign(b.y - a.y);
        const sourcePort = engineering ? Math.sign(b.x - a.x) * 82 : 0;
        const targetPort = to === "human-assessments" && vertical ? Math.sign(a.x - b.x) * 54 : 0;
        const x1 = vertical ? a.x + sourcePort : a.x + a.width / 2;
        const y1 = vertical ? a.y + dir * a.height / 2 : a.y;
        const x2 = vertical ? b.x + targetPort : b.x - b.width / 2;
        const y2 = vertical ? b.y - dir * b.height / 2 : b.y;
        const midX = (x1 + x2) / 2;
        const midY = (y1 + y2) / 2;
        const path = vertical
          ? `M${x1} ${y1} C${x1} ${midY} ${x2} ${midY} ${x2} ${y2}`
          : `M${x1} ${y1} H${x2}`;
        const active = from === selected.id || to === selected.id;
        return (
          <g key={from + to} className={active ? "tl-wire is-connected" : "tl-wire"}>
            <path d={path} stroke="currentColor" fill="none" />
            <circle cx={x1} cy={y1} r="3" />
            {engineering
              ? <circle cx={x2} cy={y2} r="3" />
              : <path transform={`translate(${x2} ${y2}) rotate(${dir * 90})`} d="M0 0 -8 -4 -8 4Z" />}
            {label && (
              <text x={midX} y={midY + 4} textAnchor="middle" paintOrder="stroke" strokeWidth="7">
                {label}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}
