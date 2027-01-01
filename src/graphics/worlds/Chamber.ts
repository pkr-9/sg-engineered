import * as T from "three";
import { ribbon } from "@/spatial/loop";
import type { Vec } from "@/spatial/geometry";
import { cast, group, hall, Mill, metal, podium, tau } from "../kit";
import { portal } from "../display";
import type { Builder } from "../types";

// The three flights occupy different depths. Project their ends from (0,3,9)
// onto the same corners of an imaginary triangle on z=0.
function projected(x:number,y:number,z:number):Vec {
  return [x*(9-z)/9,3+(y-3)*(9-z)/9,z];
}

export const build:Builder=p=>{
  const root=new T.Group();
  hall(root,p,2,"chamber");
  const room=group(root);
  portal(room,p,3.42,5.96).position.z=-2.4;
  portal(room,p,3.42,5.96).position.z=-5.4;
  podium(room,p,.91);
  const flights=new Mill();
  const edges=[[0,5.7],[-2.45,1.42],[2.45,1.42],[0,5.7]];
  for(let n=0;n<3;n++){
    const [x,y]=edges[n], [u,v]=edges[n+1];
    const a=projected(x,y,1.19),b=projected(u,v,-1.9);
    flights.beam(a,b,.41,metal(n===1?0x994f67:0xc57353),.52);
    const along=(f:number)=>a.map((value,j)=>value+f*(b[j]-value)) as Vec;
    for(let i=0;i<=22;i++){
      const [px,py,pz]=along(i/22);
      const w=.54*(9-pz)/9;
      flights.box(px,py,pz,w,.19,w,metal(i%3?0xc27662:0xac5a53));
      flights.box(px,py+.1,pz,w+.01,.023,w+.01,p.glow);
    }
  }
  cast(room,flights,.52,.27);
  const loop=cast(room,ribbon(),.58,.23);
  loop.scale.setScalar(.55);
  loop.position.set(0,2.87,.24);
  const ornament=new Mill();
  ornament.bead([0,0,0],.26,p.glow);
  const orb=cast(room,ornament);
  orb.position.set(0,2.87,.24);
  const ring=new Mill();
  for(const r of [2.73,2.81,3.03]){
    ring.turn([[r,0],[r+.035,0],[r+.035,.05],[r,.05],[r,0]],p.trim,96);
  }
  for(let i=0;i<60;i++){
    const a=tau*i/60;
    ring.beam([2.85*Math.cos(a),0,2.85*Math.sin(a)],[2.98*Math.cos(a),0,2.98*Math.sin(a)],.02,p.glow);
  }
  const halo=cast(room,ring);
  halo.position.set(0,3,-2.3);
  halo.rotation.x=Math.PI/2;
  return {root,stops:[
    {name:"Staircase",selector:".contact-intro",eye:[-3.56,4.65,8.8],aim:[0,2.96,0],fov:49},
    {name:"Alignment",selector:".contact-panel",eye:[0,3,9],aim:[0,3,0],fov:49},
  ],
  center:({compact})=>compact?[.5,.297]:[.733,.54],
  animate:({step,x})=>{
    const typing=!!document.activeElement?.closest(".contact-panel");
    halo.rotation.y=step*1.8;
    loop.rotation.y=(1-step)*1.04+x*.07;
    loop.rotation.z=step*2.09;
    loop.material.emissive.setHex(p.accent).multiplyScalar(typing?.26:.06);
    orb.scale.setScalar(typing?1.34:1);
  }};
};
