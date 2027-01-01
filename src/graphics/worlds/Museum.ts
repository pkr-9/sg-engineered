import * as T from "three";
import { links, ledger, browsers } from "@/spatial/gallery";
import { cast, group, hall, Mill, podium } from "../kit";
import { label } from "../display";
import type { Builder, Stop } from "../types";

export const build:Builder=p=>{
  const root=new T.Group();
  hall(root,p,3,"museum");
  const stops:Stop[]=[{name:"Entrance",selector:".museum-heading",eye:[3,2.15,11.6],aim:[-.92,2.2,-2],fov:48}];
  const exhibits=["professional","personal","prototypes"].map((name,i)=>{
    const x=i===1?1.36:-1.36, z=-12*i;
    const bay=group(root,x,0,z);
    podium(bay,p);
    const canopy=new Mill();
    for(const r of [1.6,2.25]){
      canopy.turn([[r-.12,5.43],[r,5.43],[r,5.64],[r-.12,5.64],[r-.12,5.43]],p.steel);
      canopy.turn([[r-.11,5.415],[r-.01,5.415],[r-.01,5.43]],p.white);
    }
    for(const side of [-1,1]) canopy.box(side*1.61,6.5,0,.046,2.1,.046,p.trim);
    canopy.box(0,.36,2.12,.9,.32,.12,p.dark);
    cast(bay,canopy);
    label(bay,"0"+(i+1),.86,0,.36,2.185,"#ffdb98");
    stops.push({name,selector:"#"+name,eye:[-x*.77,3.32,z+7.47],aim:[x,2.25,z],fov:46});
    const art=cast(bay,[links,ledger,browsers][i](),.46,.27);
    art.position.y=2.24;
    art.userData.action="#"+name+" .gallery-stage";
    return {art,bay};
  });
  return {root,stops,center:({compact})=>compact?[.5,.302]:[.72,.51],
    animate:({step,x,y,hover})=>exhibits.forEach(({bay,art},i)=>{
      bay.rotation.y= i===1?-.32:.32;
      const inspect=hover===art.userData.action || document.activeElement?.matches(art.userData.action);
      art.rotation.y=(i===1?-.38:.24)+x*.42+Math.max(-1,Math.min(1,step-i-1))*.72;
      art.rotation.x=y*.11;
      art.material.emissive.setHex(p.accent).multiplyScalar(inspect?.23:.035);
    })};
};
