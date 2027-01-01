import { Mesh, metal, tau, type Vec } from "./geometry";

const copper = metal(0xec855c), mauve = metal(0x924963), rim = metal(0xffca87,.24);

// Sweep a bevelled ribbon around a softened triangular path. Three half
// twists exchange the two faces where the strip closes at the top.
export function ribbon() {
  const mesh = new Mesh();
  const section = [[-.39,-.08],[-.36,-.11],[.36,-.11],[.39,-.08],
    [.39,.08],[.36,.11],[-.36,.11],[-.39,.08]];
  function path(t: number): Vec {
    return [1.7*Math.sin(t)-.31*Math.sin(2*t),1.7*Math.cos(t)+.31*Math.cos(2*t)-.26,.31*Math.sin(t*3)];
  }
  function slice(t: number) {
    const [x,y,z] = path(t);
    const [u,v] = path(t+.0001);
    const a = Math.atan2(u-x,y-v);
    const twist = 1.5*t+.28;
    return section.map(([w,h]): Vec => {
      const normal = w*Math.cos(twist)-h*Math.sin(twist);
      return [x+normal*Math.cos(a),y+normal*Math.sin(a),z+w*Math.sin(twist)+h*Math.cos(twist)];
    });
  }
  let start = slice(0);
  for (let i=1; i<=180; i++) {
    const end = slice(i*tau/180);
    start.forEach((p,j) => {
      const next = (j+1)%start.length;
      mesh.face(p,start[next],end[next],end[j],j%2===0 ? rim : j%4===1 ? copper : mauve);
    });
    start = end;
  }
  return mesh;
}


