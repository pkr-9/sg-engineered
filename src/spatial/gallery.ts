import { Mesh, metal, tau, type Vec } from "./geometry";

const bronze = metal(0xd48b49), gold = metal(0xffcd83), highlight = metal(0xffdea6,.4);
const patina = metal(0x35ad98), enamel = metal(0x163738), charcoal = metal(0x302923);

export function links() {
  const m = new Mesh();
  for (const sign of [-1,1]) {
    const loop = (radius: number,z: number): Vec[] => {
      const r=.64+radius, w=1.17+radius, k=.34;
      return [[-w,-r+k],[-w+k,-r],[w-k,-r],[w,-r+k],[w,r-k],[w-k,r],[-w+k,r],[-w,r-k]]
        .map(([x,y]) => {
          const t = sign*.64;
          const X = x+sign*.91, Y = y*Math.cos(t)-z*Math.sin(t);
          return [.83*X-.55*Y,.55*X+.83*Y,z*Math.cos(t)+y*Math.sin(t)];
        });
    };
    m.bridge(loop(.13,.17),loop(-.13,.17),bronze);
    for (const side of [-1,1]) {
      m.bridge(loop(side*.13,.17),loop(side*.17,.12),gold);
      m.bridge(loop(side*.17,.12),loop(side*.17,-.15),bronze);
      m.bridge(loop(side*.09,.175),loop(side*.074,.175),highlight);
    }
    m.bridge(loop(.17,-.15),loop(-.17,-.15),gold);
    const h = sign > 0 ? 1.72 : .48;
    m.box(sign*.93,-1.59+h/2,sign*.26,.058,h,.058,gold);
  }
  return m;
}

export function ledger() {
  const m = new Mesh();
  for (let i=0;i<5;i++) {
    const x=(i-2)*.61, y=.88+i*.51;
    m.box(x,-1.55+y/2,-.25,.46,y,.65,patina);
    m.box(x,-1.55+y,-.25,.47,.06,.66,gold);
    m.box(x-.15,-1.55+y/2,.08,.025,y,.02,highlight);
  }
  // Coin struck in the vertical plane with a raised rupee mark.
  const ring = (r: number,z: number) => Array.from({length:52},(_,i):Vec =>
    [Math.cos(i*tau/52)*r-.3,Math.sin(i*tau/52)*r-.48,z]);
  m.bridge(ring(.92,.64),ring(.92,.33),bronze);
  m.bridge(ring(.92,.64),ring(.81,.69),gold);
  m.bridge(ring(.81,.69),ring(0,.69),enamel);
  m.bridge(ring(.76,.7),ring(.74,.7),bronze);
  for (const y of [.0,-.24]) m.box(-.3,y,.73,.75,.082,.08,gold);
  m.beam([-.32,0,.73],[-.17,-.2,.73],.095,gold);
  m.beam([-.17,-.2,.73],[-.3,-.49,.73],.095,gold);
  m.box(-.45,-.49,.73,.34,.09,.08,gold);
  m.beam([-.6,-.49,.73],[-.08,-1,.73],.1,gold);
  return m;
}

export function browsers() {
  const m = new Mesh();
  for (let i=0;i<3;i++) {
    const x=(i-1)*.36, y=.51-i*.35, z=(i-1)*.53;
    m.box(x,y,z,2.91,2.12,.16,[enamel,bronze,gold][i]);
    m.box(x,y-.15,z+.09,2.74,1.67,.04,metal(0xf3ebdc));
    for (let n=0;n<3;n++) m.box(x-1.2+n*.17,y+.85,z+.09,.09,.08,.04,charcoal);
    m.box(x-.64,y+.27,z+.14,1.13,.15,.04,enamel);
    m.box(x+.63,y-.12,z+.14,1.06,1.2,.04,bronze);
    for (let n=0;n<3;n++) m.box(x-.64,y-.12-n*.14,z+.14,1.13,.05,.04,charcoal);
    m.box(x-1,y-.64,z+.14,.42,.17,.04,patina);
  }
  m.box(0,-1.24,0,1.26,.6,.32,bronze);
  return m;
}


