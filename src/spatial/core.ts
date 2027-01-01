import { Mesh, metal, type Vec } from "./geometry";


const graphite = metal(0x0b2724);
const casing = metal(0x216452);
const copper = metal(0x47b698);
const edge = metal(0x35d69b,.73);
const led = metal(0xa8ffde,.8);

export function plate(index: number) {
  const mesh = new Mesh();
  function perimeter(w: number, d: number, y: number): Vec[] {
    const r = .12;
    return [[-w+r,y,-d],[w-r,y,-d],[w,y,-d+r],[w,y,d-r],
      [w-r,y,d],[-w+r,y,d],[-w,y,d-r],[-w,y,-d+r]];
  }
  const top = perimeter(1.64,1.29,.052);
  const rim = perimeter(1.69,1.34,.013);
  mesh.bridge(top,rim,copper);
  mesh.bridge(rim,perimeter(1.69,1.34,-.045),graphite);
  mesh.bridge(perimeter(1.69,1.34,-.045),perimeter(1.66,1.31,-.068),edge);
  mesh.bridge(top,perimeter(1.58,1.23,.052),casing);
  mesh.bridge(perimeter(1.58,1.23,.052),perimeter(1.56,1.21,.052),edge);
  mesh.bridge(perimeter(1.56,1.21,.052),perimeter(.01,.01,.052),graphite);
  mesh.box(0,0,0,3.06,.1,2.36,graphite);
  for (const x of [-1.46,1.46]) for (const z of [-1.12,1.12]) {
    mesh.turn([[.028,.055],[.06,.055],[.06,.078],[.028,.078]],copper,10,[x,0,z]);
  }
  // Etched traces and staggered contacts fan out from the package.
  for (let i=0;i<13;i++) {
    const x = (i-6)*.163;
    const bright = (i+index)%4 === 0;
    mesh.box(x,.063,.91,.017,.015,.28,bright ? edge : casing);
    mesh.box(x,.065,1.11,.085,.019,.093,bright ? led : copper);
    mesh.box(x,-.012,1.342,.077,.024,.009,bright ? edge : casing);
    mesh.box(x,.063,-.94,.024,.012,.37,casing);
  }
  for (const sign of [-1,1]) for (let j=0;j<7;j++) {
    mesh.box(1.28*sign,.064,(j-3)*.2,.29,.02,.044,j===index ? led : casing);
  }
  mesh.box(0,.09,0,2.22,.073,1.54,casing);
  mesh.box(0,.132,0,2.14,.03,1.46,graphite);
  if (index===0) {
    // A miniature interface with a title bar, navigation and a sparkline.
    mesh.box(0,.16,-.56,1.98,.024,.16,casing);
    for (let i=0;i<3;i++) mesh.box(-.88+i*.12,.18,-.56,.07,.02,.063,led);
    for (let i=0;i<5;i++) mesh.box(-.763,.165,-.28+i*.18,.35,.019,.06,i===2 ? edge : copper);
    const trace = [[-.42,.34],[-.18,.11],[.07,.23],[.35,-.16],[.62,.01],[.89,-.26]];
    trace.slice(1).forEach(([x,z],i) => mesh.beam([trace[i][0],.185,trace[i][1]],[x,.185,z],.045,led));
    mesh.box(.25,.16,.49,1.4,.01,.022,copper);
  } else {
    for (let i=0;i<=index;i++) {
      const step = 1.92/(index+1);
      const x = -.96+step*(i+.5);
      mesh.box(x,.21,0,step-.08,.135,1.19,casing);
      mesh.box(x,.28,0,step-.13,.024,1.11,graphite);
      mesh.box(x,.24,.60,step*.53,.045,.02,edge);
      mesh.box(x,.30,.31,step*.56,.02,.08,copper);
    }
  }
  return mesh;
}


