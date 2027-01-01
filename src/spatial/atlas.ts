import { board, edges, getNode, layers, type MapNode } from "@/components/projects/professional/canvas/model";
import { Mesh, metal } from "./geometry";
import type { Sculpture } from "./render";

const steel = metal(0x2a6089), blue = metal(0x77c9ff), line = metal(0x86edff,.65);
const base = metal(0x172f48);

function moduleMesh(node: MapNode) {
  const mesh = new Mesh();
  const hub = node.stage || node.kind === "architecture";
  const radius = hub ? 40 : 13;
  mesh.box(0,0,0,2*radius,5,1.7*radius,steel);
  mesh.box(0,3,0,2*radius,1,1.7*radius,line);
  mesh.box(0,5,0,2*radius-2,4,1.7*radius-2,base);
  const n = node.stage || (hub ? 3 : 1);
  for (let i=0;i<n;i++) {
    const w = radius*1.67/n, height = hub ? 14+9*i : 12;
    const x = w*(i-(n-1)/2);
    mesh.box(x,height/2+7,0,w-3,height,radius,steel);
    mesh.box(x,height+8,0,w-3,2,radius,blue);
    mesh.box(x,12,radius/2,w*.55,2,1,line);
  }
  return mesh;
}

export function atlas(layer: MapNode["layer"]): Sculpture {
  const nodes = layers[layer];
  // Routes are engraved under the existing annotated SVG. No inferred edges.
  const wires = edges[layer].map(edge => {
    const mesh = new Mesh();
    const a = getNode(edge.from), b = getNode(edge.to);
    const sx = layer === "engineering" ? Math.sign(b.x-a.x)*82 : 0;
    const tx = b.id === "human-assessments" && edge.vertical ? Math.sign(a.x-b.x)*54 : 0;
    const dir = Math.sign(b.y - a.y);
    const x1 = a.x + (edge.vertical ? sx : a.width/2) - board.width/2;
    const x2 = b.x + (edge.vertical ? tx : -b.width/2) - board.width/2;
    const y1 = board.height/2 - a.y - (edge.vertical ? dir*a.height/2 : 0);
    const y2 = board.height/2 - b.y + (edge.vertical ? dir*b.height/2 : 0);
    const point = (t: number): [number,number,number] => [
      x1+(x2-x1)*t*t*(3-2*t), y1+(y2-y1)*t*(1.5-1.5*t+t*t), -4,
    ];
    // Sample the cubic used for the SVG captions and arrowheads.
    for (let j=0;j<12;j++) mesh.beam(point(j/12),point((j+1)/12),4,steel);
    return mesh;
  });
  return {
    parts: [...nodes.map(moduleMesh),...wires],
    compose({x,y,travel},canvas,draw) {
      const selected = canvas.parentElement!.dataset.selected;
      const lens = { height: board.height, distance: 8000 };
      nodes.forEach((node,i) => {
        const main = node.stage || node.kind === "architecture";
        const focused = node.id === selected;
        draw(i,{
          ...lens,
          offset:[node.x-board.width/2-(main ? 0 : node.width/2-28),
            board.height/2-node.y+(main ? 0 : -7)+(focused ? 4 : 0),focused ? 20 : 0],
          angle:[.48-y*.12,-.56+x*.24+travel*.24+(focused ? .32 : 0),0],
          intensity: focused ? 1.52 : 1,
        });
      });
      edges[layer].forEach((edge,i) => draw(nodes.length+i,{
        ...lens, intensity: edge.from===selected || edge.to===selected ? 1.65 : .68,
      }));
    },
  };
}
