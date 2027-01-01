export type Vec = [number, number, number];
export type Metal = [number, number, number, number]; // sRGB and self illumination

export const add = (a: Vec, b: Vec): Vec => [a[0]+b[0], a[1]+b[1], a[2]+b[2]];
const sub = (a: Vec, b: Vec): Vec => [a[0]-b[0], a[1]-b[1], a[2]-b[2]];
const cross = ([x,y,z]: Vec, [u,v,w]: Vec): Vec => [y*w-z*v, z*u-x*w, x*v-y*u];
const unit = (a: Vec, length = 1) => a.map(n => n * length / (Math.hypot(...a) || 1)) as Vec;
export const tau = Math.PI * 2;

export function metal(rgb: number, emission = 0): Metal {
  return [(rgb >> 16)/255, ((rgb >> 8)&255)/255, (rgb&255)/255, emission];
}

// Static interleaved triangle buffers. Each independently moving part is one draw.
export class Mesh {
  vertices: number[] = [];

  face(a: Vec, b: Vec, c: Vec, d: Vec, material: Metal) {
    // Lathe endpoints on the axis collapse one of the two triangles.
    const first = cross(sub(b,a), sub(c,a));
    const n = unit(Math.hypot(...first) > 1e-8 ? first : cross(sub(c,a), sub(d,a)));
    for (const point of [a,b,c,a,c,d]) this.vertices.push(...point, ...n, ...material);
  }

  bridge(first: Vec[], last: Vec[], m: Metal) {
    first.forEach((p,i) => {
      const j = (i+1) % first.length;
      this.face(p, first[j], last[j], last[i], m);
    });
  }

  // A milled rectangular beam between arbitrary 3D points.
  beam(a: Vec, b: Vec, width: number, m: Metal, thickness = width) {
    const delta = unit(sub(b,a));
    const u = unit(cross(delta, Math.abs(delta[2]) < .99 ? [0,0,1] : [0,1,0]), width/2);
    const v = unit(cross(u,delta), thickness/2);
    const end = (p: Vec) => [add(add(p,u),v), add(sub(p,u),v), sub(sub(p,u),v), sub(add(p,u),v)];
    const front = end(a), back = end(b);
    this.bridge(front,back,m);
    for (const [p,q,r,s] of [front,back]) this.face(p,q,r,s,m);
  }

  box(x: number,y: number,z: number,w: number,h: number,d: number,m: Metal) {
    this.beam([x-w/2,y,z],[x+w/2,y,z],h,m,d);
  }

  // Lathe a closed (radius, height) profile about the vertical axis.
  turn(profile: [number,number][], m: Metal, segments = 64, center: Vec = [0,0,0]) {
    const ring = ([r,h]: [number,number]) => Array.from({length:segments}, (_,i) =>
      add(center,[r*Math.cos(i*tau/segments),h,r*Math.sin(i*tau/segments)]));
    const rings = profile.map(ring);
    rings.forEach((points,i) => this.bridge(points,rings[(i+1)%rings.length],m));
  }

  bead(center: Vec, r: number, m: Metal) {
    const profile: [number,number][] = [];
    for (let i = -10; i <= 10; i++) profile.push([r*Math.cos(i*tau/40), r*Math.sin(i*tau/40)]);
    this.turn(profile,m,40,center);
  }
}
