import * as T from "three";
import { cast, drum, group, hall, metal, Mill, podium } from "./kit";
import type { Builder } from "./types";

export const build: Builder = p => {
  const root = new T.Group();
  hall(root,p,3,"facility");
  const stops = [];
  const rotors:T.Group[] = [];
  for (let i=0;i<3;i++) {
    const z = -12*i, x = (i-1)*2.3;
    const bay = group(root,x,0,z);
    podium(bay,p);
    const rotor=group(bay,0,1.8,0);
    rotors.push(rotor);
    rotor.userData.action="#inspect";
    const m = new Mill();
    const finish = [p.glow,metal(0xe8b77b,.45),metal(0x95aaff,.5)][i];
    for (let j=0;j<3+i;j++) {
      const h = j*.46-.65;
      drum(m,1.42,h,.26,p.steel,0,0,6+i);
      drum(m,1.37,h+.26,.04,finish,0,0,6+i);
      drum(m,.84,h+.3,.19,p.dark,0,0,6+i);
    }
    cast(rotor,m);
    stops.push({name:"instrument-"+i,selector:"#bay"+i,eye:[x+1.65,3.6,z+6.8] as [number,number,number],aim:[x,1.7,z] as [number,number,number]});
  }
  return {root,stops,animate:({step})=>rotors.forEach((item,i)=>item.rotation.y=step*1.2+i*.4)};
};
